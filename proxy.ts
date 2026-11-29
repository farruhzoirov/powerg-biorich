import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from "@/lib/i18n";

/** The visitor's saved choice (set by the UZ/RU/EN switch); otherwise Uzbek. Browser language is ignored on purpose. */
function pickLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  return isLocale(saved) ? saved : DEFAULT_LOCALE;
}

/** Every page lives under /uz, /ru or /en; anything without a locale is redirected to one. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (isLocale(first)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, the API, metadata files and anything with a file extension (images, favicon, llms.txt...).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};

