import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryDetail from "@/components/CategoryDetail";
import { categoryImages, content, type CategoryKey } from "@/data/content";
import { directions } from "@/data/directions";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const KEYS: CategoryKey[] = ["detox", "kids", "restore", "youth"];
const isKey = (k: string): k is CategoryKey => (KEYS as string[]).includes(k);

export const dynamicParams = false;

export function generateStaticParams() {
  return KEYS.map((key) => ({ key }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/categories/[key]">): Promise<Metadata> {
  const { lang, key } = await params;
  if (!isLocale(lang) || !isKey(key)) return {};
  const info = directions[lang].items[key];
  return pageMetadata({
    locale: lang,
    path: `/categories/${key}`,
    title: `${content[lang].categoryNames[key]} — ${info.headline}`,
    description: info.intro.slice(0, 300),
    image: categoryImages[key],
  });
}

export default async function CategoryPage({ params }: PageProps<"/[lang]/categories/[key]">) {
  const { key } = await params;
  if (!isKey(key)) notFound();
  return <CategoryDetail categoryKey={key} />;
}
