import type { Metadata } from "next";
import GingerDetail from "@/components/GingerDetail";
import { gingerPage } from "@/data/ginger";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/ginger">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const g = gingerPage[lang];
  return pageMetadata({
    locale: lang,
    path: "/ginger",
    title: g.title,
    description: `${g.lead} ${g.historyText}`.slice(0, 300),
    image: "/images/brand/ginger-1.webp",
  });
}

export default function GingerPage() {
  return <GingerDetail />;
}
