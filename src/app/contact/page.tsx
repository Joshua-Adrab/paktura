import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/seo-config";

export const metadata: Metadata = {
  title: "Contact Us & Customer Support",
  description:
    "Contact Paktura Philippines for customer support, Paktura Pro subscription help, business inquiries, or account and data deletion requests.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="bg-architectural-grid py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="rounded-full bg-paktura-tint px-3.5 py-1.5 text-xs font-extrabold text-paktura-royal">
            CUSTOMER SUPPORT &middot; PHILIPPINES
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-paktura-navy sm:text-5xl">
            Contact Paktura Support
          </h1>
          <p className="mt-4 text-base leading-relaxed text-paktura-textSecondary">
            Need help with offline backups, Paktura Pro subscriptions, thermal
            printer setup, or data privacy? Our team responds within 24 hours.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-5 md:col-span-5">
            <div className="rounded-2xl border border-paktura-border bg-white p-6 shadow-soft">
              <div className="text-xs font-extrabold uppercase tracking-wider text-paktura-royal">
                General &amp; App Support
              </div>
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}?subject=Paktura%20App%20Support`}
                className="mt-2 block text-lg font-extrabold text-paktura-navy hover:text-paktura-electric"
              >
                {SITE_CONFIG.supportEmail}
              </a>
              <p className="mt-1 text-xs text-paktura-textSecondary">
                For invoicing questions, Pro billing, bug reports &amp; feature
                requests.
              </p>
            </div>

            <div className="rounded-2xl border border-paktura-border bg-white p-6 shadow-soft">
              <div className="text-xs font-extrabold uppercase tracking-wider text-paktura-royal">
                Privacy &amp; Data Protection Officer
              </div>
              <a
                href={`mailto:${SITE_CONFIG.privacyEmail}?subject=Paktura%20Privacy%20Inquiry`}
                className="mt-2 block text-lg font-extrabold text-paktura-navy hover:text-paktura-electric"
              >
                {SITE_CONFIG.privacyEmail}
              </a>
              <p className="mt-1 text-xs text-paktura-textSecondary">
                For Philippine Data Privacy Act (RA 10173), GDPR, and{" "}
                <Link
                  href="/delete-account"
                  className="font-bold text-paktura-electric underline"
                >
                  Account &amp; Data Deletion requests
                </Link>
                .
              </p>
            </div>

            <div className="rounded-2xl border border-paktura-border bg-white p-6 shadow-soft">
              <div className="text-xs font-extrabold uppercase tracking-wider text-paktura-royal">
                Official Social Channels
              </div>
              <p className="mt-1 text-xs text-paktura-textSecondary">
                Follow <strong>@pakturaph</strong> for tutorials and updates:
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
                <a
                  href={SITE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-paktura-surfaceMuted px-3 py-1.5 text-paktura-navy hover:bg-paktura-tint"
                >
                  Facebook
                </a>
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-paktura-surfaceMuted px-3 py-1.5 text-paktura-navy hover:bg-paktura-tint"
                >
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-paktura-surfaceMuted px-3 py-1.5 text-paktura-navy hover:bg-paktura-tint"
                >
                  TikTok
                </a>
                <a
                  href={SITE_CONFIG.socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-paktura-surfaceMuted px-3 py-1.5 text-paktura-navy hover:bg-paktura-tint"
                >
                  X (Twitter)
                </a>
              </div>
            </div>
          </div>

          {/* Direct Message Card */}
          <div className="rounded-2xl border border-paktura-border bg-white p-8 shadow-soft md:col-span-7">
            <h2 className="text-xl font-extrabold text-paktura-navy">
              Send Us a Message
            </h2>
            <p className="mt-1 text-xs text-paktura-textSecondary">
              Fill out the fields below to open a pre-addressed support email in
              your mail app.
            </p>
            <form
              action={`mailto:${SITE_CONFIG.supportEmail}`}
              method="get"
              encType="text/plain"
              className="mt-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-bold text-paktura-navy"
                >
                  Topic / Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  defaultValue="Paktura App Support Inquiry"
                  className="mt-1.5 w-full rounded-xl border border-paktura-border bg-paktura-canvas px-4 py-3 text-sm text-paktura-navy focus:border-paktura-electric focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="body"
                  className="block text-xs font-bold text-paktura-navy"
                >
                  How can we help you?
                </label>
                <textarea
                  id="body"
                  name="body"
                  rows={5}
                  required
                  placeholder="Include your registered email (if applicable) and device model..."
                  className="mt-1.5 w-full rounded-xl border border-paktura-border bg-paktura-canvas px-4 py-3 text-sm text-paktura-navy focus:border-paktura-electric focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-paktura-electric py-3.5 text-xs font-extrabold text-white shadow-glow transition hover:bg-paktura-royal"
              >
                Send Support Email &rarr;
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
