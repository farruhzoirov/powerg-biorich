import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/i18n";

/** Open to all crawlers, including AI assistants (GPTBot, ClaudeBot, PerplexityBot...); only the API is off-limits. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
