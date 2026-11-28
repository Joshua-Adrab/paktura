import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/seo-config";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-paktura-border/70 bg-paktura-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        {/* Left Brand Logo matching proposed UI */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-paktura-navy"
        >
          <Image
            src="/images/app-logo.png"
            alt="Paktura Logo — Offline Invoice & Resibo App Philippines"
            width={34}
            height={34}
            sizes="34px"
            quality={75}
            className="rounded-lg shadow-sm"
          />
          <span>paktura</span>
        </Link>

        {/* Center Navigation Links matching proposed UI */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 text-sm font-medium text-paktura-textSecondary md:flex"
        >
          <Link
            href="/#features"
            className="transition-colors hover:text-paktura-electric"
          >
            Features
          </Link>
          <Link
            href="/#how-it-works"
            className="transition-colors hover:text-paktura-electric"
          >
            How It Works
          </Link>
          <Link
            href="/#testimonials"
            className="transition-colors hover:text-paktura-electric"
          >
            Testimonials
          </Link>
          <Link
            href="/blog"
            className="transition-colors hover:text-paktura-electric"
          >
            Guides &amp; Articles
          </Link>
          <Link
            href="/#faq"
            className="transition-colors hover:text-paktura-electric"
          >
            FAQ
          </Link>
          <Link
            href="/contact"
            className="transition-colors hover:text-paktura-electric"
          >
            Contact
          </Link>
        </nav>

        {/* Right Download Now -> Link matching proposed UI */}
        <div className="flex items-center gap-4">
          <a
            href={SITE_CONFIG.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-bold text-paktura-navy transition-colors hover:text-paktura-electric"
          >
            <span>Download Now</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
