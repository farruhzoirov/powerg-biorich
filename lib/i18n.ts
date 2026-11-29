import type { Locale } from "@/data/translations";

export type { Locale };

export const LOCALES: Locale[] = ["uz", "ru", "en"];
export const DEFAULT_LOCALE: Locale = "uz";
/** Cookie that remembers the visitor's language choice (read by proxy.ts on "/"). */
export const LOCALE_COOKIE = "pg_lang";

/** BCP-47 tags for <html lang>, hreflang and Open Graph. */
export const HTML_LANG: Record<Locale, string> = { uz: "uz", ru: "ru", en: "en" };
export const OG_LOCALE: Record<Locale, string> = { uz: "uz_UZ", ru: "ru_RU", en: "en_US" };

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://powerg-biorich.vercel.app").replace(/\/$/, "");

export function isLocale(v: string | undefined | null): v is Locale {
  return !!v && (LOCALES as string[]).includes(v);
}

/**
 * Prefix an app path with the locale: ("ru", "/products/1") -> "/ru/products/1",
 * ("ru", "/") -> "/ru", ("ru", "/#contact") -> "/ru#contact".
 */
export function localePath(locale: Locale, path = "/"): string {
  if (path === "/" || path === "") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Swap the locale segment of a pathname, keeping the rest: "/uz/products/2" -> "/en/products/2". */
export function switchLocalePath(pathname: string, to: Locale): string {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/").replace(/\/$/, "") || `/${to}`;
}
