import type { Metadata } from "next";
import { HTML_LANG, LOCALES, OG_LOCALE, SITE_URL, localePath, type Locale } from "@/lib/i18n";
import { products, type Product } from "@/data/products";

export const SITE_NAME = "Power-G Bio Rich";

/** Site-wide copy for search engines and link previews, per language. */
export const siteSeo: Record<Locale, { title: string; description: string; keywords: string[] }> = {
  uz: {
    title: "Power-G Bio Rich — qora zanjabil asosidagi tabiiy mahsulotlar",
    description:
      "Power-G Bio Rich: Malayziyada ishlab chiqarilgan, halol, GMP va HACCP sertifikatli tabiiy mahsulotlar. Qora zanjabil asosidagi detoks, bolalar uchun, tiklovchi va yoshartiruvchi mahsulotlar.",
    keywords: ["Power-G Bio Rich", "qora zanjabil", "tabiiy mahsulotlar", "detoks", "kollagen", "Malayziya", "halol", "GMP", "sog'lom hayot", "Toshkent"],
  },
  ru: {
    title: "Power-G Bio Rich — натуральные продукты на основе чёрного имбиря",
    description:
      "Power-G Bio Rich: натуральные продукты, произведённые в Малайзии, с сертификатами халяль, GMP и HACCP. Детокс, продукты для детей, восстановление и омоложение на основе чёрного имбиря.",
    keywords: ["Power-G Bio Rich", "чёрный имбирь", "натуральные продукты", "детокс", "коллаген", "Малайзия", "халяль", "GMP", "здоровый образ жизни", "Ташкент"],
  },
  en: {
    title: "Power-G Bio Rich — natural products built on black ginger",
    description:
      "Power-G Bio Rich: natural wellness products made in Malaysia, halal, GMP and HACCP certified. Detox, kids, restore and rejuvenate ranges built on black ginger extract.",
    keywords: ["Power-G Bio Rich", "black ginger", "natural products", "detox", "collagen", "Malaysia", "halal", "GMP", "wellness", "Uzbekistan"],
  },
};

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

/** canonical + hreflang for one page, given its locale-free path ("/", "/ginger", "/products/3"). */
export function alternatesFor(locale: Locale, path: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[HTML_LANG[l]] = localePath(l, path);
  languages["x-default"] = localePath("uz", path);
  return { canonical: localePath(locale, path), languages };
}

/** Metadata for one page: title, description, canonical/hreflang, Open Graph and Twitter cards. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image = "/images/brand/hero-skyline.webp",
  absoluteTitle = false,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: localePath(locale, path),
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      images: [{ url: image, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** JSON-LD for the company (home page). */
export function organizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: absoluteUrl(localePath(locale)),
        logo: absoluteUrl("/images/logo.png"),
        description: siteSeo[locale].description,
        founder: [{ "@type": "Person", name: "Bekjanov Oybek" }, { "@type": "Person", name: "Bekjanova Fotimaxon" }],
        address: { "@type": "PostalAddress", addressLocality: "Tashkent", addressCountry: "UZ" },
        contactPoint: [{ "@type": "ContactPoint", telephone: "+998909446912", contactType: "customer service", availableLanguage: ["uz", "ru", "en"] }],
        sameAs: ["https://t.me/aybekbekjanov"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: absoluteUrl(localePath(locale)),
        inLanguage: HTML_LANG[locale],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "ItemList",
        name: siteSeo[locale].title,
        itemListElement: products.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absoluteUrl(localePath(locale, `/products/${p.id}`)),
          name: p.name[locale],
        })),
      },
    ],
  };
}

/** JSON-LD for one product page. */
export function productJsonLd(product: Product, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name[locale],
    description: product.shortDesc[locale],
    image: product.images.map((src) => absoluteUrl(src)),
    url: absoluteUrl(localePath(locale, `/products/${product.id}`)),
    brand: { "@type": "Brand", name: SITE_NAME },
    manufacturer: { "@id": `${SITE_URL}/#organization` },
    countryOfOrigin: "MY",
    inLanguage: HTML_LANG[locale],
  };
}

/** Renders a JSON-LD block; `<` is escaped so text can never close the script tag. */
export function jsonLdScript(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
