import { products } from "@/data/products";
import { content, categoryProducts, type CategoryKey } from "@/data/content";
import { gingerPage } from "@/data/ginger";
import { LOCALES, localePath } from "@/lib/i18n";
import { SITE_NAME, absoluteUrl, siteSeo } from "@/lib/seo";

export const dynamic = "force-static";

/** /llms.txt — a plain-text map of the site for AI assistants (llmstxt.org format). */
export function GET() {
  const keys = Object.keys(categoryProducts) as CategoryKey[];
  const lines: string[] = [
    `# ${SITE_NAME}`,
    "",
    `> ${siteSeo.en.description}`,
    "",
    `Languages: Uzbek ${absoluteUrl("/uz")}, Russian ${absoluteUrl("/ru")}, English ${absoluteUrl("/en")}.`,
    "Contact: phone +998 90 944 69 12, Telegram https://t.me/aybekbekjanov, Tashkent, Uzbekistan.",
    "",
    "## Products",
    ...products.map((p) => `- [${p.name.en}](${absoluteUrl(localePath("en", `/products/${p.id}`))}): ${p.shortDesc.en}`),
    "",
    "## Directions",
    ...keys.map(
      (k) =>
        `- [${content.en.categoryNames[k]}](${absoluteUrl(localePath("en", `/categories/${k}`))}): ${content.en.categories.items[k].text}. Products: ${categoryProducts[k]
          .map((id) => products.find((p) => p.id === id)?.name.en)
          .join(", ")}`,
    ),
    "",
    "## Core ingredient",
    `- [${gingerPage.en.title}](${absoluteUrl(localePath("en", "/ginger"))}): ${gingerPage.en.lead}`,
    "",
    "## Other languages",
    ...LOCALES.filter((l) => l !== "en").map((l) => `- ${l}: ${absoluteUrl(localePath(l))}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
