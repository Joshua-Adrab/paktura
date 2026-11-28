import { SITE_CONFIG } from "@/data/seo-config";
import { SEO_ARTICLES } from "@/data/articles";

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const itemsXml = SEO_ARTICLES.map((article) => {
    const url = `${SITE_CONFIG.domain}/blog/${article.slug}`;
    const pubDate = new Date(article.updatedAt).toUTCString();
    const fullDescription = [
      article.excerpt,
      ...article.keyTakeaways,
      ...article.sections.map((s) => `${s.heading}: ${s.paragraphs.join(" ")}`),
    ].join(" — ");

    return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(article.category)}</category>
      <description>${escapeXml(fullDescription)}</description>
    </item>`;
  }).join("\n");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_CONFIG.title)}</title>
    <link>${SITE_CONFIG.domain}</link>
    <description>${escapeXml(SITE_CONFIG.description)}</description>
    <language>en-PH</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_CONFIG.domain}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(rssXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
