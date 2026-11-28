import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/seo-config";
import { SEO_ARTICLES } from "@/data/articles";

export const metadata: Metadata = {
  title: "Complete HTML Sitemap & Philippines Invoicing Knowledge Directory",
  description:
    "Full index of all Paktura Philippines pages, Google Play compliance policies, and 10 in-depth guides on offline invoicing, official receipts (OR), digital resibo, and quotations.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/html-sitemap`,
  },
};

export default function HtmlSitemapPage() {
  return (
    <div className="bg-architectural-grid py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <span className="rounded-full bg-paktura-tint px-3.5 py-1.5 text-xs font-extrabold text-paktura-royal">
          SITE DIRECTORY &middot; FAST CRAWL INDEX
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-paktura-navy sm:text-5xl">
          Paktura Philippines Complete Site Directory
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-paktura-textSecondary">
          Browse every page, feature guide, and chapter across{" "}
          <strong>{SITE_CONFIG.domain}</strong>. For machine-readable feeds, view{" "}
          <a
            href="/sitemap.xml"
            className="font-bold text-paktura-electric underline"
          >
            /sitemap.xml
          </a>{" "}
          and{" "}
          <a
            href="/feed.xml"
            className="font-bold text-paktura-electric underline"
          >
            /feed.xml (RSS)
          </a>
          .
        </p>

        {/* Core Pages */}
        <section className="mt-10 rounded-2xl border border-paktura-border bg-white p-7 shadow-soft">
          <h2 className="text-xl font-extrabold text-paktura-navy">
            1. Core Product &amp; Google Play Compliance Pages
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 text-sm font-semibold text-paktura-navy sm:grid-cols-2">
            <li>
              <Link href="/" className="hover:text-paktura-electric">
                &rarr; Home — Paktura Offline Invoice, Official Receipt &amp;
                Resibo Maker App PH
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-paktura-electric">
                &rarr; Knowledge Hub — All 10 Philippines Invoicing &amp; Resibo
                Guides
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-paktura-electric">
                &rarr; Contact Us &amp; Customer Support ({SITE_CONFIG.supportEmail})
              </Link>
            </li>
            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-paktura-electric"
              >
                &rarr; Privacy Policy (Google Play &amp; RA 10173 Data Privacy
                Act Compliant)
              </Link>
            </li>
            <li>
              <Link
                href="/delete-account"
                className="hover:text-paktura-electric"
              >
                &rarr; Account &amp; Data Deletion Portal (Google Play Data
                Safety)
              </Link>
            </li>
            <li>
              <a
                href={SITE_CONFIG.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-paktura-electric"
              >
                &rarr; Google Play Store Listing ({SITE_CONFIG.packageId})
              </a>
            </li>
          </ul>
        </section>

        {/* All 10 Pillar Guides & Chapters */}
        <section className="mt-10 space-y-6">
          <h2 className="text-2xl font-extrabold text-paktura-navy">
            2. All 10 Long-Form Invoicing, Official Receipt &amp; Resibo Guides
            (With Section Anchors)
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SEO_ARTICLES.map((article, index) => (
              <div
                key={article.slug}
                className="rounded-2xl border border-paktura-border bg-white p-6 shadow-soft"
              >
                <div className="flex items-center justify-between text-xs font-bold text-paktura-royal">
                  <span>
                    Guide #{index + 1} &middot; {article.category}
                  </span>
                  <span>
                    {article.wordCount.toLocaleString()}+ words &middot;{" "}
                    {article.readTime}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-extrabold text-paktura-navy">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="hover:text-paktura-electric"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-paktura-textSecondary">
                  {article.excerpt}
                </p>
                <div className="mt-4 border-t border-paktura-border/60 pt-3">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-paktura-textTertiary">
                    Chapters &amp; Deep-Dive Sections:
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs font-medium text-paktura-navy">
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
                        href={`/blog/${article.slug}#how-to-steps`}
                        className="hover:text-paktura-electric hover:underline"
                      >
                        &bull; {article.howToTitle}
                      </Link>
                    </li>
                    <li>
                      <Link
                        href={`/blog/${article.slug}#comparison-table`}
                        className="hover:text-paktura-electric hover:underline"
                      >
                        &bull; {article.comparisonTable.caption}
                      </Link>
                    </li>
                    <li>
                      <Link
                        href={`/blog/${article.slug}#article-faq`}
                        className="hover:text-paktura-electric hover:underline"
                      >
                        &bull; Frequently Asked Questions ({article.faqs.length}{" "}
                        Q&amp;As)
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
