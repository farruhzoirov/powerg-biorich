"use client";

import { createContext, useCallback, useContext, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { translations } from "@/data/translations";
import { LOCALE_COOKIE, localePath, switchLocalePath, type Locale } from "@/lib/i18n";

type T = (typeof translations)[Locale];

interface LangContextType {
  /** The locale from the URL (/uz, /ru, /en) — the URL is the single source of truth. */
  locale: Locale;
  /** Go to the same page in another language and remember the choice. */
  setLocale: (l: Locale) => void;
  /** Locale-prefixed href for an app path: lp("/products/3") -> "/ru/products/3". */
  lp: (path?: string) => string;
  t: T;
}

const LangContext = createContext<LangContextType | null>(null);

export function LangProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const setLocale = useCallback(
    (l: Locale) => {
      if (l === locale) return;
      document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
      router.push(switchLocalePath(pathname, l) + window.location.hash, { scroll: false });
    },
    [locale, pathname, router],
  );

  const lp = useCallback((path = "/") => localePath(locale, path), [locale]);

  return (
    <LangContext.Provider value={{ locale, setLocale, lp, t: translations[locale] as T }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
