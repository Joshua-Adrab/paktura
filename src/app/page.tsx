import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, FAQ_ITEMS } from "@/data/seo-config";
import { SEO_ARTICLES } from "@/data/articles";

export default function HomePage() {
  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Paktura: Invoice & Receipt App",
    alternateName: "Paktura Digital Resibo & Quotation Maker Philippines",
    operatingSystem: "Android, iOS",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Invoicing & Billing",
    identifier: SITE_CONFIG.packageId,
    installUrl: SITE_CONFIG.playStoreUrl,
    downloadUrl: SITE_CONFIG.playStoreUrl,
    inLanguage: ["en-PH", "fil-PH", "en"],
    countriesSupported: "PH",
    description: SITE_CONFIG.description,
    screenshot: `${SITE_CONFIG.domain}/images/paktura-dashboard.jpg`,
    featureList: [
      "100% Offline Invoice, Official Receipt (OR) & Quotation Generator",
      "300 DPI PNG Chat Receipt Export for Messenger, Viber & WhatsApp",
      "9 Vector PDF & 58mm/80mm Thermal POS Templates with Custom #HEX Brand Colors",
      "17 Multi-Currency Switcher (PHP ₱, USD $, EUR €, SGD, JPY, etc.) with Live FX",
      "Partial Payments, Downpayments & Reboot-Persistent Due Date Alerts",
      "Pro AI Chat-to-Invoice Order Parser & Taglish Payment Follow-Up Writer",
      "SQLCipher AES-256 Local Vault, Biometric Lock, Eye Hide-Amounts & Cloud Sync",
    ],
    offers: [
      {
        "@type": "Offer",
        name: "Paktura Free Plan",
        price: "0",
        priceCurrency: "PHP",
        availability: "https://schema.org/InStock",
      },
      {
        "@type": "Offer",
        name: "Paktura Pro Monthly",
        price: "99",
        priceCurrency: "PHP",
        availability: "https://schema.org/InStock",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "184",
      bestRating: "5",
      worstRating: "1",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* =====================================================================
          1. HERO SECTION (Copied from Proposed "appfire" UI + Paktura Colors)
      ===================================================================== */}
      <section className="relative overflow-hidden bg-architectural-grid pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & Store Buttons */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-paktura-electric/20 bg-paktura-tint px-3.5 py-1.5 text-xs font-bold text-paktura-royal">
                <span className="h-2 w-2 rounded-full bg-paktura-electric" />
                <span>#1 Offline Invoice, Official Receipt &amp; Resibo App in PH</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-paktura-navy sm:text-5xl lg:text-6xl">
                Manage your{" "}
                <span className="text-paktura-electric">invoices &amp; resibo</span>{" "}
                like never before
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-paktura-textSecondary sm:text-lg">
                Creating professional invoices, official receipts (OR), and price
                quotations shouldn&apos;t require constant Wi-Fi or clunky spreadsheets.
                We make it effortless—100% offline—and help you get paid faster.
              </p>

              {/* App Store & Google Play Buttons matching proposed UI */}
              <div
                id="download"
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <a
                  href={SITE_CONFIG.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-lg bg-paktura-charcoal px-5 py-3.5 text-white shadow-soft transition hover:bg-paktura-navy"
                >
                  <svg
                    className="h-6 w-6 fill-current text-paktura-electric"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a1.996 1.996 0 0 1-.61-1.44V3.254c0-.56.23-1.07.609-1.44zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[10px] font-medium uppercase tracking-wider text-slate-300">
                      Get it on
                    </div>
                    <div className="text-sm font-bold leading-tight">
                      Google Play
                    </div>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-lg border border-paktura-navy/15 bg-paktura-navy px-5 py-3.5 text-white shadow-soft transition hover:bg-paktura-royal"
                >
                  <svg
                    className="h-6 w-6 fill-current text-white"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[10px] font-medium uppercase tracking-wider text-slate-300">
                      Download for
                    </div>
                    <div className="text-sm font-bold leading-tight">
                      Android &amp; iOS
                    </div>
                  </div>
                </a>
              </div>

              {/* Quick Trust Pills */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-paktura-textSecondary">
                <span>&#10003; 100% Offline SQLCipher Vault</span>
                <span>&#10003; 300 DPI Messenger PNG &amp; Vector PDF</span>
                <span>&#10003; 58mm &amp; 80mm Thermal POS</span>
              </div>
            </div>

            {/* Right Phone Mockup with Real Attached App Screenshot + Sparkle Motifs */}
            <div className="relative flex justify-center lg:col-span-5">
              {/* Floating 4-point sparkle stars matching proposed UI */}
              <span
                aria-hidden="true"
                className="absolute -top-4 right-12 text-2xl font-black text-paktura-navy"
              >
                &#10022;
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-14 left-6 text-xl font-black text-paktura-electric"
              >
                &#10022;
              </span>

              {/* Circular Dark/Electric Star Badge from proposed UI */}
              <div
                aria-hidden="true"
                className="absolute top-1/3 right-2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-paktura-navy text-lg text-white shadow-glow"
              >
                <span className="text-paktura-electric">&#10022;</span>
              </div>

              {/* Realistic Phone Frame housing the attached Paktura Screenshot */}
              <div className="relative z-10 w-[285px] sm:w-[310px]">
                <div className="overflow-hidden rounded-[44px] border-[10px] border-paktura-charcoal bg-paktura-charcoal shadow-phone">
                  <Image
                    src="/images/paktura-dashboard.jpg"
                    alt="Paktura App Dashboard Screenshot showing ₱1,153,827.69 Collected This Month, New Invoice, Official Receipt, and Paid OR-2026-0001"
                    width={540}
                    height={1170}
                    className="h-auto w-full object-cover"
                    priority
                  />
                </div>
                {/* Hand-drawn underline accent beneath phone matching proposed UI */}
                <svg
                  viewBox="0 0 260 28"
                  fill="none"
                  className="mx-auto mt-4 w-56 text-paktura-navy"
                  aria-hidden="true"
                >
                  <path
                    d="M8 12C72 4 185 3 250 8C194 12 95 16 42 21C102 20 176 20 226 24"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. FULL-WIDTH DARK TRUST BAR (Copied from Proposed UI)
      ===================================================================== */}
      <section
        aria-label="Supported Payment & Export Standards"
        className="bg-paktura-charcoal py-7 text-white"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row lg:px-10">
          <div className="flex items-center gap-5">
            <a
              href="#how-it-works"
              aria-label="Scroll to How It Works"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-300 transition hover:border-paktura-electric hover:text-white"
            >
              &darr;
            </a>
            <div className="border-l border-white/15 pl-5 text-xs leading-snug text-slate-300">
              Trusted by Filipino
              <br />
              <strong className="font-bold text-white">
                freelancers, sellers &amp; SMEs
              </strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-sm font-extrabold tracking-tight text-slate-300 sm:gap-11">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-paktura-electric" />
              GCash &amp; Maya Ready
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              300 DPI Messenger PNG
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
              58mm / 80mm Thermal POS
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              PHP &#8369; + 17 Currencies
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. AUTOMATED BILLING & RESIBO TRACKING (01 / 02 / 03 Cards + Quote Box)
      ===================================================================== */}
      <section id="how-it-works" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Top Row: Heading Left + Floating Quote Callout Right */}
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-paktura-navy sm:text-4xl">
                Automated invoice, OR &amp;
                <br />
                digital resibo tracking
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-paktura-textSecondary sm:text-base">
                Accurately tracking downpayments, overdue receivables, and VAT/tax
                calculations by hand is hard. Paktura automates the math 100% offline.
              </p>
            </div>

            {/* Floating Quote Callout Box with Circular Quote Badge matching proposed UI */}
            <div className="relative lg:col-span-6 lg:pl-12">
              <div className="relative rounded-2xl border border-paktura-border bg-paktura-surfaceMuted p-6 pt-8 shadow-soft">
                <div className="absolute -top-5 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-paktura-navy text-lg font-black text-paktura-electric shadow-md">
                  &ldquo;
                </div>
                <p className="text-xs leading-relaxed text-paktura-textSecondary sm:text-sm">
                  &ldquo;View your monthly collected revenue, pending receivables, and
                  active price quotations in real time. We unify your client order
                  history and GCash payment instructions in one encrypted offline vault.&rdquo;
                </p>
                <p className="mt-3 text-xs font-extrabold text-paktura-navy">
                  — Built for Filipino Freelancers, Online Sellers &amp; Contractors
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Row: 01, 02, 03 Tall Architectural Cards matching proposed UI */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Create invoice, OR or quote",
                body: "Pick from your saved client directory and product catalog—or paste a buyer's Messenger order with Paktura Pro AI to auto-fill line items in seconds.",
                icon: (
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-paktura-navy text-paktura-electric">
                    <span className="text-xl font-black">&#8369;</span>
                  </div>
                ),
              },
              {
                num: "02",
                title: "Review payments & due alerts",
                body: "Record 50% downpayments or partial installments, convert Quotations into Invoices in 1 tap, and get automatic 3d / 1d / due-date 9:00 AM reminders.",
                icon: (
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-paktura-navy text-white">
                    <span className="text-xl">&#9673;</span>
                  </div>
                ),
              },
              {
                num: "03",
                title: "Share 300 DPI PNG or PDF",
                body: "Switch across 9 studio templates and 12 live brand colors (#HEX). Send crisp 300 DPI PNGs to Messenger/Viber, vector A4 PDFs, or print on 58mm/80mm POS.",
                icon: (
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-paktura-electric text-white shadow-glow">
                    <span className="text-lg font-black">&#10022;</span>
                  </div>
                ),
              },
            ].map((step) => (
              <div
                key={step.num}
                className="group flex flex-col justify-between rounded-2xl border border-paktura-border bg-white p-8 text-center shadow-soft transition hover:-translate-y-1 hover:border-paktura-electric"
              >
                <div className="text-left text-xs font-extrabold text-paktura-textTertiary">
                  {step.num}
                </div>
                <div className="my-6">{step.icon}</div>
                <div>
                  <h3 className="text-lg font-extrabold text-paktura-navy">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-paktura-textSecondary sm:text-sm">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. "SAVE MONEY WITH PROPER CALCULATION" SPLIT SECTION + ORBIT PHONE
      ===================================================================== */}
      <section className="border-y border-paktura-border/70 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            {/* Left Copy + Tinted Callout Card */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-paktura-navy sm:text-4xl">
                Save time &amp; money with
                <br />
                exact Decimal calculation
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-paktura-textSecondary sm:text-base">
                Standard calculator apps suffer from floating-point rounding drift and
                manual typos. Paktura computes every quantity, percentage discount,
                inclusive/exclusive VAT, shipping fee, and live currency conversion in
                exact integer minor units.
              </p>

              <div className="mt-8 rounded-2xl border border-paktura-border bg-paktura-surfaceMuted p-6">
                <p className="text-xs leading-relaxed text-paktura-textSecondary sm:text-sm">
                  &ldquo;Switch from Philippine Peso (&#8369; PHP) to USD ($), SGD, EUR,
                  JPY, or 17 global currencies in one tap. Paktura converts your entire
                  dashboard, 6-month revenue chart, and product catalog automatically.&rdquo;
                </p>
                <p className="mt-3 text-xs font-extrabold text-paktura-royal">
                  &#10022; Live FX Rates Online + Cached Offline Fallback
                </p>
              </div>
            </div>

            {/* Right Phone Card resting on Concentric Dark/Electric Orbital Rings */}
            <div className="relative flex justify-center lg:col-span-6">
              <span
                aria-hidden="true"
                className="absolute top-6 left-10 text-xl font-black text-paktura-navy"
              >
                &#10022;
              </span>
              <span
                aria-hidden="true"
                className="absolute right-8 bottom-20 text-lg font-black text-paktura-electric"
              >
                &#10022;
              </span>

              <div className="relative flex flex-col items-center">
                {/* Interactive Live Feature Card Mockup */}
                <div className="relative z-10 w-[290px] rounded-[38px] border-[8px] border-paktura-charcoal bg-paktura-navy p-5 text-white shadow-phone sm:w-[320px]">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-paktura-electric px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">
                      9 Templates &middot; Live #HEX
                    </span>
                    <span className="text-xs font-bold text-emerald-400">
                      300 DPI
                    </span>
                  </div>

                  <div className="mt-4 rounded-2xl bg-gradient-to-br from-paktura-electric to-paktura-royal p-4 shadow-glow">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-white/80">
                      Collected This Month
                    </div>
                    <div className="mt-1 text-2xl font-extrabold tracking-tight">
                      &#8369;1,153,827.69
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-[11px] text-white/90">
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-bold">
                        &#10003; 2 Paid
                      </span>
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-bold">
                        100% Rate
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {[
                      {
                        title: "Executive Split & Proposal Sheet",
                        sub: "Pro A4 Templates + Client Conforme",
                        badge: "PRO",
                      },
                      {
                        title: "AI Chat-to-Invoice Parser",
                        sub: "Paste Messenger order -> Auto-fill",
                        badge: "AI",
                      },
                      {
                        title: "Thermal 58mm & 80mm POS",
                        sub: "Bluetooth receipt printer ready",
                        badge: "POS",
                      },
                    ].map((row) => (
                      <div
                        key={row.title}
                        className="flex items-center justify-between rounded-xl bg-white/10 px-3.5 py-2.5"
                      >
                        <div>
                          <div className="text-xs font-bold text-white">
                            {row.title}
                          </div>
                          <div className="text-[10px] text-slate-300">
                            {row.sub}
                          </div>
                        </div>
                        <span className="rounded-md bg-paktura-electric/30 px-2 py-0.5 text-[10px] font-extrabold text-indigo-200">
                          {row.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Concentric Orbital Base Rings from proposed UI */}
                <div
                  aria-hidden="true"
                  className="-mt-6 h-14 w-72 rounded-[100%] border-2 border-paktura-electric/50 bg-paktura-charcoal shadow-xl sm:w-80"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. "FEATURES THAT BLOWS MIND" BENTO GRID (Copied from Proposed UI)
      ===================================================================== */}
      <section
        id="features"
        className="bg-paktura-surfaceMuted py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-paktura-navy sm:text-4xl">
              Features that blow your mind
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-paktura-textSecondary sm:text-base">
              Built with bank-grade offline encryption, instant chat-first exports,
              and high-speed automation for Philippine businesses.
            </p>
          </div>

          <div
            id="templates"
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12"
          >
            {/* Card 1 */}
            <div className="rounded-2xl border border-paktura-border bg-white p-7 shadow-soft md:col-span-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-paktura-navy text-paktura-electric">
                <span className="text-lg font-black">&#10022;</span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-paktura-navy">
                AI Chat-to-Invoice &amp; Taglish Reminders
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-paktura-textSecondary sm:text-sm">
                Paste raw customer order messages from Messenger, Viber, or SMS.
                Paktura Pro AI extracts items, quantities, and shipping while
                computing totals in exact local Decimal math.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-paktura-border bg-white p-7 shadow-soft md:col-span-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-paktura-electric text-white shadow-glow">
                <span className="text-lg font-black">&#9638;</span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-paktura-navy">
                Get revenue insights with Paktura Analytics
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-paktura-textSecondary sm:text-sm">
                View your 6-month Billed vs. Collected bar chart, collection rate,
                active quotation pipeline, top 5 clients, and a 1-tap Eye toggle to
                hide amounts in public.
              </p>
            </div>

            {/* Right Stacked Column matching proposed UI */}
            <div className="flex flex-col gap-6 md:col-span-4">
              <div className="flex-1 rounded-2xl border border-paktura-border bg-white p-6 shadow-soft">
                <h3 className="text-base font-extrabold text-paktura-navy">
                  9 PDF, PNG &amp; Thermal Templates + Live #HEX Colors
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-paktura-textSecondary">
                  Modern Minimal, Classic Corporate, 4:5 Social Card, Executive
                  Split, Creative Studio, Compact Ledger, Proposal Sheet, and
                  58mm/80mm POS rolls.
                </p>
              </div>
              <div className="flex-1 rounded-2xl border border-paktura-border bg-white p-6 shadow-soft">
                <h3 className="text-base font-extrabold text-paktura-navy">
                  Biometric Vault Lock &amp; Cross-Device Cloud Sync
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-paktura-textSecondary">
                  Protected by SQLCipher AES-256, Fingerprint/Face ID app lock,
                  portable .bak backups, and automatic multi-device cloud merge.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. TESTIMONIALS SECTION (Copied from Proposed UI Bottom-Right)
      ===================================================================== */}
      <section id="testimonials" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-extrabold tracking-tight text-paktura-navy sm:text-4xl">
              Testimonials
            </h2>
            <div
              aria-hidden="true"
              className="flex items-center gap-3 text-lg font-bold text-paktura-navy"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-paktura-border bg-white">
                &larr;
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-paktura-border bg-white">
                &rarr;
              </span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {[
              {
                quote:
                  "Our online shop sends 40+ resibo a day on Messenger. Paktura's 300 DPI Social Card PNG with our logo and GCash block made our store look 10× more trustworthy—and works even when data signal drops.",
                author: "Clarisse Santos",
                role: "Social Commerce & Live Seller · Quezon City",
                initials: "CS",
                badgeBg: "bg-paktura-electric",
              },
              {
                quote:
                  "As a freelance designer & VA billing clients in PHP, USD, and AUD, the 1-Tap Currency Switcher and Proposal Sheet template with Client Conforme saved me hours every week. Best ₱99/mo investment.",
                author: "Marco Villanueva",
                role: "Creative Director & Freelancer · Makati City",
                initials: "MV",
                badgeBg: "bg-paktura-navy",
              },
            ].map((item) => (
              <div
                key={item.author}
                className="relative flex flex-col justify-between gap-6 rounded-2xl border border-paktura-border bg-white p-8 shadow-soft sm:flex-row sm:items-center"
              >
                <div className="absolute -top-4 left-8 flex h-9 w-9 items-center justify-center rounded-full bg-paktura-charcoal text-base font-black text-paktura-electric">
                  &ldquo;
                </div>
                <div className="flex-1 pt-2">
                  <p className="text-sm font-medium leading-relaxed text-paktura-navy sm:text-base">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <p className="mt-4 text-xs font-extrabold text-paktura-textSecondary">
                    - {item.author},{" "}
                    <span className="font-semibold text-paktura-textTertiary">
                      {item.role}
                    </span>
                  </p>
                </div>
                <div
                  className={`flex h-28 w-24 shrink-0 flex-col items-center justify-center rounded-xl ${item.badgeBg} text-white shadow-md`}
                >
                  <span className="text-2xl font-black">{item.initials}</span>
                  <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/80">
                    Verified PH
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. PRICING: FREE PLAN VS PAKTURA PRO (₱99/MONTH)
      ===================================================================== */}
      <section
        id="pricing"
        className="border-y border-paktura-border/70 bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="text-center">
            <span className="rounded-full bg-paktura-tint px-3.5 py-1 text-xs font-extrabold text-paktura-royal">
              SIMPLE PHILIPPINE PESO PRICING
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-paktura-navy sm:text-4xl">
              Start Free Forever. Upgrade to Pro for &#8369;99/month.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-paktura-textSecondary">
              Both plans include 100% offline SQLCipher encryption, 300 DPI PNG &amp;
              vector PDF export, 58mm/80mm thermal printing, and cloud sync.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Free Plan */}
            <div className="flex flex-col justify-between rounded-3xl border border-paktura-border bg-paktura-canvas p-8">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-paktura-textTertiary">
                  Free Plan
                </div>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-paktura-navy">
                    &#8369;0
                  </span>
                  <span className="text-xs font-semibold text-paktura-textSecondary">
                    / forever
                  </span>
                </div>
                <ul className="mt-6 space-y-3 text-xs font-semibold text-paktura-textSecondary sm:text-sm">
                  <li>&#10003; Unlimited Official Receipts (OR) &amp; Quotations</li>
                  <li>&#10003; Up to 2 Invoices per month &amp; 2 Saved Clients</li>
                  <li>&#10003; 5 Core Templates (A4, Social Card, Thermal 58/80mm)</li>
                  <li>&#10003; 6 Brand Colors &amp; 17 Currencies with Live FX</li>
                  <li>&#10003; Payment Due Alerts, Biometric Lock &amp; Cloud Sync</li>
                </ul>
              </div>
              <a
                href={SITE_CONFIG.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block rounded-full border border-paktura-navy bg-white py-3.5 text-center text-xs font-extrabold text-paktura-navy transition hover:bg-paktura-tint"
              >
                Download Free on Google Play
              </a>
            </div>

            {/* Paktura Pro */}
            <div className="relative flex flex-col justify-between rounded-3xl bg-gradient-to-br from-paktura-charcoal via-paktura-navy to-paktura-royal p-8 text-white shadow-phone">
              <span className="absolute -top-3.5 right-6 rounded-full bg-paktura-electric px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-glow">
                Most Popular in PH
              </span>
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-200">
                  Paktura Pro
                </div>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">&#8369;99</span>
                  <span className="text-xs font-semibold text-indigo-200">
                    / month &middot; Cancel anytime
                  </span>
                </div>
                <ul className="mt-6 space-y-3 text-xs font-semibold text-slate-100 sm:text-sm">
                  <li>&#10022; Unlimited Invoices Every Month</li>
                  <li>&#10022; Unlimited Saved Clients &amp; Full Order History</li>
                  <li>&#10022; AI Chat-to-Invoice &amp; Follow-Up Writer (150/mo)</li>
                  <li>&#10022; All 9 Templates (4 Pro Exclusive) + Custom #HEX Colors</li>
                  <li>&#10022; 100% Ad-Free Experience (No App Open or Interstitial Ads)</li>
                </ul>
              </div>
              <a
                href={SITE_CONFIG.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block rounded-full bg-paktura-electric py-3.5 text-center text-xs font-extrabold text-white shadow-glow transition hover:bg-white hover:text-paktura-navy"
              >
                Get Paktura Pro &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. 10 HELPFUL SEO ARTICLES & GUIDES HUB (Aggressive PH Content SEO)
      ===================================================================== */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="rounded-full bg-paktura-tint px-3 py-1 text-xs font-extrabold text-paktura-royal">
                PHILIPPINES BILLING &amp; RESIBO KNOWLEDGE HUB
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-paktura-navy sm:text-4xl">
                10 Helpful Guides for Freelancers, Online Sellers &amp; SMEs
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-extrabold text-paktura-electric hover:underline"
            >
              View All 10 Articles &rarr;
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SEO_ARTICLES.map((article, idx) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-2xl border border-paktura-border bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:border-paktura-electric"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold text-paktura-textTertiary">
                    <span className="rounded-md bg-paktura-surfaceMuted px-2.5 py-1 text-paktura-royal">
                      {article.category}
                    </span>
                    <span>Guide #{idx + 1} &middot; {article.readTime}</span>
                  </div>
                  <h3 className="mt-4 text-base font-extrabold leading-snug text-paktura-navy">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="hover:text-paktura-electric"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-paktura-textSecondary">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-paktura-border/60">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-paktura-electric"
                  >
                    <span>Read Full Guide</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. FAQ SECTION (With Schema.org FAQPage Rich Snippets)
      ===================================================================== */}
      <section
        id="faq"
        className="border-t border-paktura-border/70 bg-paktura-surfaceMuted py-20 lg:py-28"
      >
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-paktura-navy sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm text-paktura-textSecondary">
              Everything you need to know about using Paktura offline, exporting
              PDF/PNGs, switching currencies, and Paktura Pro.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {FAQ_ITEMS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-paktura-border bg-white p-6 shadow-soft"
              >
                <h3 className="text-base font-extrabold text-paktura-navy">
                  {faq.question}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-paktura-textSecondary sm:text-sm">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
