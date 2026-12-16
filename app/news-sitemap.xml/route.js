import articles from "../../data/articles";
import { SITE_NAME, SITE_URL } from "../../lib/site";
import { articlePath, escapeXml, isNewsSitemapEligible, newestFirst, publicationDate } from "../../lib/article-dates.mjs";

export const dynamic = "force-dynamic";

export function GET() {
  const now = Date.now();
  const items = articles.filter((article) => isNewsSitemapEligible(article, now))
    .sort(newestFirst).slice(0, 1000).map((article) => `  <url>
    <loc>${escapeXml(SITE_URL + articlePath(article))}</loc>
    <news:news>
      <news:publication><news:name>${escapeXml(SITE_NAME)}</news:name><news:language>en</news:language></news:publication>
      <news:publication_date>${escapeXml(publicationDate(article, now))}</news:publication_date>
      <news:title>${escapeXml(article.title)}</news:title>
    </news:news>
  </url>`).join("\n");

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${items}
</urlset>\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-store" },
  });
}
