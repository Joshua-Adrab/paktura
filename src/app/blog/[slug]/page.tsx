import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/data/seo-config";
import { SEO_ARTICLES, getArticleBySlug } from "@/data/articles";

export async function generateStaticParams() {
  return SEO_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const url = `${SITE_CONFIG.domain}/blog/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.targetKeywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.category,
      tags: article.targetKeywords,
      authors: ["Paktura Philippines Editorial Team"],
      images: [
        {
          url: "/images/paktura-dashboard.jpg",
          width: 1080,
          height: 2340,
          alt: article.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const relatedArticles = [
    ...article.relatedSlugs
      .map((s) => getArticleBySlug(s))
      .filter((a): a is NonNullable<typeof a> => Boolean(a)),
    ...SEO_ARTICLES.filter(
      (a) => a.slug !== article.slug && !article.relatedSlugs.includes(a.slug)
    ),
  ].slice(0, 4);

  const articleUrl = `${SITE_CONFIG.domain}/blog/${article.slug}`;

  // Unified @graph JSON-LD: Article + BreadcrumbList + HowTo + FAQPage
  const unifiedJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${articleUrl}#article`,
        headline: article.title,
        description: article.excerpt,
        articleSection: article.category,
        wordCount: article.wordCount,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        inLanguage: "en-PH",
        keywords: article.targetKeywords.join(", "),
        author: {
          "@type": "Organization",
          name: SITE_CONFIG.legalName,
          url: SITE_CONFIG.domain,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.legalName,
          url: SITE_CONFIG.domain,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_CONFIG.domain}/images/app-logo.png`,
          },
        },
        image: `${SITE_CONFIG.domain}/images/paktura-dashboard.jpg`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": articleUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${articleUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_CONFIG.domain,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Guides & Articles",
            item: `${SITE_CONFIG.domain}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
      {
        "@type": "HowTo",
        "@id": `${articleUrl}#howto`,
        name: article.howToTitle,
        description: article.excerpt,
        inLanguage: "en-PH",
        step: article.howToSteps.map((step, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: step.name,
          text: step.text,
          url: `${articleUrl}#how-to-step-${idx + 1}`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${articleUrl}#faq`,
        mainEntity: article.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="py-12 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(unifiedJsonLd) }}
      />

      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-semibold text-paktura-textTertiary"
        >
          <Link href="/" className="hover:text-paktura-electric">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-paktura-electric">
            Guides &amp; Articles
          </Link>
          <span>/</span>
          <span className="line-clamp-1 text-paktura-navy">{article.title}</span>
        </nav>

        {/* Article Header */}
        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <span className="rounded-full bg-paktura-tint px-3 py-1 text-paktura-royal">
              {article.category}
            </span>
            <span className="text-paktura-textTertiary">
              {article.readTime} &middot; {article.wordCount.toLocaleString()}+
              words &middot; Updated {article.updatedAt}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-paktura-navy sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-paktura-textSecondary sm:text-lg">
            {article.excerpt}
          </p>

          {/* E-E-A-T Author & Verification Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-paktura-border bg-white px-5 py-3.5 text-xs shadow-soft">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-paktura-electric font-extrabold text-white">
                P
              </div>
              <div>
                <div className="font-extrabold text-paktura-navy">
                  Written by Paktura Philippines Product &amp; Billing Team
                </div>
                <div className="text-paktura-textTertiary">
                  Reviewed for Philippine SMEs, Freelancers &amp; Online Sellers
                  &middot; App v1.0 ({SITE_CONFIG.packageId})
                </div>
              </div>
            </div>
            <a
              href={SITE_CONFIG.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-paktura-tint px-3.5 py-1.5 font-extrabold text-paktura-royal hover:bg-paktura-electric hover:text-white"
            >
              Get App on Google Play &rarr;
            </a>
          </div>
        </header>

        {/* Jump-to-Section Table of Contents (Enables Google SERP Jump Links) */}
        <nav
          aria-label="Table of Contents"
          className="mt-8 rounded-2xl border border-paktura-border bg-white p-6 shadow-soft"
        >
          <div className="text-xs font-extrabold uppercase tracking-wider text-paktura-royal">
            Table of Contents &middot; Quick Jump Links
          </div>
          <ol className="mt-3 grid grid-cols-1 gap-2 text-xs font-bold text-paktura-navy sm:grid-cols-2 sm:text-sm">
            {article.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="hover:text-paktura-electric hover:underline"
                >
                  {section.heading}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#comparison-table"
                className="hover:text-paktura-electric hover:underline"
              >
                &rarr; Comparison &amp; Reference Matrix
              </a>
            </li>
            <li>
              <a
                href="#how-to-steps"
                className="hover:text-paktura-electric hover:underline"
              >
                &rarr; Step-by-Step Tutorial ({article.howToSteps.length} Steps)
              </a>
            </li>
            <li>
              <a
                href="#article-faq"
                className="hover:text-paktura-electric hover:underline"
              >
                &rarr; Frequently Asked Questions ({article.faqs.length} Q&amp;As)
              </a>
            </li>
          </ol>
        </nav>

        {/* Key Takeaways Box */}
        <div className="mt-8 rounded-2xl border border-paktura-electric/25 bg-paktura-surfaceMuted p-6 shadow-soft">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-paktura-royal">
            &#10022; Key Takeaways &amp; Executive Summary
          </h2>
          <ul className="mt-3 space-y-2.5 text-xs font-semibold leading-relaxed text-paktura-navy sm:text-sm">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-0.5 text-paktura-electric">&#10003;</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Main Deep-Dive Article Sections */}
        <article className="mt-10 space-y-10">
          {article.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 rounded-2xl border border-paktura-border bg-white p-7 shadow-soft"
            >
              <h2 className="text-xl font-extrabold text-paktura-navy sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-paktura-textSecondary sm:text-base">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-5 space-y-3 text-sm font-medium leading-relaxed text-paktura-navy">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-paktura-electric" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.codeExample && (
                <div className="mt-6 overflow-hidden rounded-xl border border-paktura-navy/15 bg-paktura-charcoal text-slate-100">
                  <div className="border-b border-white/10 bg-white/5 px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-indigo-300">
                    {section.codeExample.label}
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                    <code>{section.codeExample.content}</code>
                  </pre>
                </div>
              )}
              {section.proTip && (
                <div className="mt-5 rounded-xl bg-paktura-tint p-4 text-xs font-semibold leading-relaxed text-paktura-navy sm:text-sm">
                  <strong className="text-paktura-royal">
                    Paktura Pro Tip:{" "}
                  </strong>
                  {section.proTip}
                </div>
              )}
            </section>
          ))}

          {/* Structured Comparison Table (Targets Google Featured Snippets) */}
          <section
            id="comparison-table"
            className="scroll-mt-24 overflow-hidden rounded-2xl border border-paktura-border bg-white p-7 shadow-soft"
          >
            <span className="rounded-md bg-paktura-surfaceMuted px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-paktura-royal">
              Reference Matrix
            </span>
            <h2 className="mt-2 text-xl font-extrabold text-paktura-navy sm:text-2xl">
              {article.comparisonTable.caption}
            </h2>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b-2 border-paktura-border bg-paktura-surfaceMuted text-paktura-navy">
                    {article.comparisonTable.headers.map((header) => (
                      <th
                        key={header}
                        className="px-4 py-3 font-extrabold tracking-tight"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-paktura-border/70">
                  {article.comparisonTable.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="transition hover:bg-paktura-canvas/80"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3.5 leading-relaxed ${
                            cIdx === 0
                              ? "font-extrabold text-paktura-navy"
                              : "text-paktura-textSecondary"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Step-by-Step HowTo Section (Backed by HowTo JSON-LD) */}
          <section
            id="how-to-steps"
            className="scroll-mt-24 rounded-2xl border border-paktura-electric/30 bg-white p-7 shadow-soft"
          >
            <span className="rounded-md bg-paktura-tint px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-paktura-royal">
              Step-by-Step Workflow
            </span>
            <h2 className="mt-2 text-xl font-extrabold text-paktura-navy sm:text-2xl">
              {article.howToTitle}
            </h2>
            <div className="mt-6 space-y-4">
              {article.howToSteps.map((step, idx) => (
                <div
                  key={step.name}
                  id={`how-to-step-${idx + 1}`}
                  className="flex items-start gap-4 rounded-xl border border-paktura-border bg-paktura-canvas p-5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paktura-electric text-xs font-extrabold text-white">
                    0{idx + 1}
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-paktura-navy sm:text-base">
                      {step.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-paktura-textSecondary sm:text-sm">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Article-Specific FAQ Section (Backed by FAQPage JSON-LD) */}
          <section
            id="article-faq"
            className="scroll-mt-24 rounded-2xl border border-paktura-border bg-white p-7 shadow-soft"
          >
            <span className="rounded-md bg-paktura-surfaceMuted px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-paktura-royal">
              Frequently Asked Questions
            </span>
            <h2 className="mt-2 text-xl font-extrabold text-paktura-navy sm:text-2xl">
              Common Questions About {article.category}
            </h2>
            <div className="mt-6 space-y-4">
              {article.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl border border-paktura-border bg-paktura-canvas p-5"
                >
                  <h3 className="text-sm font-extrabold text-paktura-navy sm:text-base">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-paktura-textSecondary sm:text-sm">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>

        {/* Keyword Tags Footer */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-paktura-navy">
            Related Search Topics:
          </span>
          {article.targetKeywords.map((kw) => (
            <span
              key={kw}
              className="rounded-full border border-paktura-border bg-white px-3 py-1 text-xs font-semibold text-paktura-textSecondary"
            >
              #{kw}
            </span>
          ))}
        </div>

        {/* Download CTA Banner */}
        <div className="mt-12 rounded-3xl bg-gradient-to-br from-paktura-charcoal via-paktura-navy to-paktura-royal p-8 text-white shadow-phone sm:p-10">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Create your first invoice, official receipt, or quotation in 30
            seconds
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-indigo-100">
            Download Paktura free on Google Play ({SITE_CONFIG.packageId}).
            Works 100% offline with 300 DPI Messenger PNGs, 9 vector PDF &amp;
            58mm/80mm thermal templates, and 17 currencies.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href={SITE_CONFIG.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-paktura-electric px-6 py-3.5 text-xs font-extrabold text-white shadow-glow transition hover:bg-white hover:text-paktura-navy"
            >
              <span>Download Paktura on Google Play</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-extrabold text-white transition hover:bg-white/10"
            >
              <span>Browse All 10 In-Depth Guides</span>
            </Link>
            <Link
              href="/html-sitemap"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-extrabold text-white transition hover:bg-white/10"
            >
              <span>Full Topic Directory</span>
            </Link>
          </div>
        </div>

        {/* Related Articles */}
        <section className="mt-14">
          <h2 className="text-xl font-extrabold text-paktura-navy">
            Continue Reading: Related Philippines Invoicing Guides
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="flex flex-col justify-between rounded-xl border border-paktura-border bg-white p-5 shadow-soft transition hover:border-paktura-electric"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold text-paktura-royal">
                    <span>{rel.category}</span>
                    <span>
                      {rel.wordCount.toLocaleString()}+ words &middot;{" "}
                      {rel.readTime}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-extrabold text-paktura-navy">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-paktura-textSecondary">
                    {rel.excerpt}
                  </p>
                </div>
                <span className="mt-3 text-xs font-extrabold text-paktura-electric">
                  Read Full Guide &rarr;
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
