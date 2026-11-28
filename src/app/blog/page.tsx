import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/seo-config";
import { SEO_ARTICLES } from "@/data/articles";

export const metadata: Metadata = {
  title:
    "Philippines Invoicing, Official Receipt (OR) & Digital Resibo Guides (10 Pillar Articles)",
  description:
    "Read 10 comprehensive, long-form guides (15,000+ total words) for Filipino freelancers, online sellers, Virtual Assistants, and SMEs on offline invoicing, 300 DPI Messenger PNG receipts, 58mm/80mm thermal POS printing, and multi-currency billing.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/blog`,
  },
};

export default function BlogIndexPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Paktura Philippines Billing & Resibo Knowledge Hub",
    url: `${SITE_CONFIG.domain}/blog`,
    description:
      "10 comprehensive long-form pillar guides on invoicing, official receipts (OR), digital resibo, and quotations in the Philippines.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: SEO_ARTICLES.map((a, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_CONFIG.domain}/blog/${a.slug}`,
        name: a.title,
      })),
    },
  };

  return (
    <div className="bg-architectural-grid py-16 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <span className="rounded-full bg-paktura-tint px-3.5 py-1.5 text-xs font-extrabold text-paktura-royal">
            PAKTURA KNOWLEDGE HUB &middot; 10 IN-DEPTH PILLAR GUIDES (15,000+
            WORDS)
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-paktura-navy sm:text-5xl">
            Philippines Invoicing, Official Receipt &amp; Digital Resibo Guides
          </h1>
          <p className="mt-4 text-base leading-relaxed text-paktura-textSecondary">
            Complete reference tutorials, comparison tables, Philippine Peso
            tax calculation examples, and step-by-step workflows for Filipino
            freelancers, Virtual Assistants, Facebook/TikTok online sellers,
            contractors, and SMEs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {SEO_ARTICLES.map((article, idx) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between rounded-2xl border border-paktura-border bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:border-paktura-electric"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-paktura-textTertiary">
                  <span className="rounded-md bg-paktura-surfaceMuted px-3 py-1 text-paktura-royal">
                    {article.category}
                  </span>
                  <span>
                    Guide #{idx + 1} &middot;{" "}
                    {article.wordCount.toLocaleString()}+ words &middot;{" "}
                    {article.readTime}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-extrabold leading-snug text-paktura-navy">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="hover:text-paktura-electric"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-paktura-textSecondary">
                  {article.excerpt}
                </p>

                {/* Deep Chapter Links for Fast Googlebot Discovery */}
                <div className="mt-4 rounded-xl bg-paktura-canvas p-3.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-paktura-royal">
                    Included Sections, Matrix &amp; Tutorial:
                  </div>
                  <ul className="mt-2 space-y-1 text-xs font-medium text-paktura-navy">
                    {article.sections.map((sec) => (
                      <li key={sec.id}>
                        <Link
                          href={`/blog/${article.slug}#${sec.id}`}
                          className="hover:text-paktura-electric hover:underline"
                        >
                          &bull; {sec.heading}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href={`/blog/${article.slug}#comparison-table`}
                        className="font-bold text-paktura-royal hover:underline"
                      >
                        &bull; Table: {article.comparisonTable.caption}
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {article.targetKeywords.slice(0, 4).map((kw) => (
                    <span
                      key={kw}
                      className="rounded bg-paktura-canvas px-2 py-0.5 text-[11px] font-semibold text-paktura-textTertiary"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-paktura-border/60 pt-4">
                <span className="text-xs text-paktura-textTertiary">
                  {article.howToSteps.length}-Step Tutorial +{" "}
                  {article.faqs.length} FAQs &middot; Updated{" "}
                  {article.updatedAt}
                </span>
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-paktura-electric hover:underline"
                >
                  <span>Read Complete Guide</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
