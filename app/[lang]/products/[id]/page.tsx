import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import ProductDetail from "@/components/ProductDetail";
import { isLocale } from "@/lib/i18n";
import { jsonLdScript, pageMetadata, productJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

const find = (id: string) => products.find((p) => String(p.id) === id);

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[id]">): Promise<Metadata> {
  const { lang, id } = await params;
  const product = find(id);
  if (!isLocale(lang) || !product) return {};
  return pageMetadata({
    locale: lang,
    path: `/products/${product.id}`,
    title: product.name[lang].replace(/^Power-G\s*/i, ""), // the layout template appends "— Power-G Bio Rich"
    description: product.shortDesc[lang],
    image: product.images[0],
  });
}

export default async function ProductPage({ params }: PageProps<"/[lang]/products/[id]">) {
  const { lang, id } = await params;
  const product = find(id);
  if (!isLocale(lang) || !product) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(productJsonLd(product, lang))} />
      <ProductDetail id={product.id} />
    </>
  );
}
