import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/seo-config";
import { SEO_ARTICLES } from "@/data/articles";
import {
  GooglePlayButton,
  AppStoreComingSoonButton,
} from "@/components/StoreButtons";

export function Footer() {
  return (
    <footer className="content-auto border-t border-paktura-navy/15 bg-paktura-charcoal text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & Download */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              prefetch={false}
              className="flex items-center gap-3 text-xl font-extrabold tracking-tight text-white"
            >
              <Image
                src="/images/app-logo.png"
                alt="Paktura Logo"
                width={36}
                height={36}
                sizes="36px"
                quality={75}
                className="rounded-xl"
              />
              <span>Paktura</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              The #1 offline invoice maker, official receipt (OR) generator,
              digital resibo app, and price quotation tool built for Filipino
              freelancers, online sellers, and small businesses.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <GooglePlayButton compact />
              <AppStoreComingSoonButton theme="dark" compact />
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Package ID:{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-slate-200">
                {SITE_CONFIG.packageId}
              </code>
            </p>
          </div>

          {/* Col 2: Product & Compliance Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              App &amp; Google Play Compliance
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/#features" prefetch={false} className="hover:text-white">
                  Offline Invoice &amp; Resibo Features
                </Link>
              </li>
              <li>
                <Link href="/#templates" prefetch={false} className="hover:text-white">
                  9 PDF, 300 DPI PNG &amp; Thermal Templates
                </Link>
              </li>
              <li>
                <Link href="/#pricing" prefetch={false} className="hover:text-white">
                  Free Plan vs. Paktura Pro (&#8369;99/mo)
                </Link>
              </li>
              <li>
                <Link href="/blog" prefetch={false} className="hover:text-white">
                  All 10 Philippines Billing Guides
                </Link>
              </li>
              <li>
                <Link href="/contact" prefetch={false} className="hover:text-white">
                  Contact Us &amp; Support
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" prefetch={false} className="hover:text-white">
                  Privacy Policy (Google Play Compliant)
                </Link>
              </li>
              <li>
                <Link href="/delete-account" prefetch={false} className="hover:text-white">
                  Delete Account &amp; Data Request
                </Link>
              </li>
              <li>
                <Link href="/html-sitemap" prefetch={false} className="hover:text-white">
                  Full HTML Site Directory &amp; Index
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Internal SEO Links to All 10 Helpful Articles */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Popular Philippines Invoicing &amp; Resibo Guides
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-xs text-slate-300 sm:grid-cols-2">
              {SEO_ARTICLES.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/blog/${article.slug}`}
                    prefetch={false}
                    className="line-clamp-2 leading-snug transition hover:text-paktura-electric"
                  >
                    &rarr; {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights
            reserved. Built for Filipino freelancers, online sellers &amp; SMEs.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={SITE_CONFIG.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Facebook
            </a>
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Instagram
            </a>
            <a
              href={SITE_CONFIG.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              TikTok
            </a>
            <a
              href={SITE_CONFIG.socials.x}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              X (Twitter)
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
