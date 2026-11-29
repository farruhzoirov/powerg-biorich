import type { Metadata, Viewport } from "next";
import { Manrope, Unbounded } from "next/font/google";
import "../globals.css";
import { notFound } from "next/navigation";
import { HTML_LANG, LOCALES, SITE_URL, isLocale } from "@/lib/i18n";
import { SITE_NAME, pageMetadata, siteSeo } from "@/lib/seo";
import { LangProvider } from "@/context/LangContext";
import { ThemeProvider } from "@/context/ThemeContext";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

// Headings font. Unbounded is far wider than Arial, so the auto-generated fallback wraps headings into
// fewer lines and everything below jumps when the real font arrives (CLS). We use our own fallback face
// ("Unbounded Tuned Fallback" in globals.css) whose size-adjust was measured to wrap like Unbounded.
// "block" keeps that fallback invisible for the short wait, so the heading never visibly changes font.
const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-unbounded",
  display: "block",
  adjustFontFallback: false,
  fallback: ["Unbounded Tuned Fallback", "system-ui", "sans-serif"],
});

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const seo = siteSeo[lang];
  return {
    ...pageMetadata({ locale: lang, path: "/", title: seo.title, description: seo.description }),
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: { default: seo.title, template: `%s — ${SITE_NAME}` },
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "health",
    formatDetection: { telephone: true, email: false, address: false },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    icons: { icon: "/images/favicon.png", apple: "/images/favicon.png" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6fbf8" },
    { media: "(prefers-color-scheme: dark)", color: "#061221" },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={HTML_LANG[lang]} className={`${manrope.variable} ${unbounded.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("powerg-theme");if(t==="dark"){document.documentElement.classList.add("dark")}else if(t==="light"){document.documentElement.classList.remove("dark")}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <LangProvider locale={lang}>{children}</LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
