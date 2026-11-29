import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { HTML_LANG, LOCALES, localePath } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";

const PATHS: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/ginger", priority: 0.7, changeFrequency: "monthly" },
  ...["detox", "kids", "restore", "youth"].map((k) => ({ path: `/categories/${k}`, priority: 0.8, changeFrequency: "monthly" as const })),
  ...products.map((p) => ({ path: `/products/${p.id}`, priority: 0.9, changeFrequency: "monthly" as const })),
];

/** Every page in every language, each entry listing its translations (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PATHS.flatMap(({ path, priority, changeFrequency }) => {
    const languages = Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], absoluteUrl(localePath(l, path))]));
    return LOCALES.map((l) => ({
      url: absoluteUrl(localePath(l, path)),
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  });
}
