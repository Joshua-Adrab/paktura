import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/seo-config";

export const metadata: Metadata = {
  title: "Privacy Policy — Google Play & Philippine Data Privacy Act Compliant",
  description:
    "Official Privacy Policy for Paktura (ph.paktura.invoice.receipt.resibo). Learn how we protect your local SQLCipher AES-256 encrypted vault, optional cloud sync, AI order parser, and Google Play Data Safety compliance.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <span className="rounded-full bg-paktura-tint px-3.5 py-1.5 text-xs font-extrabold text-paktura-royal">
          GOOGLE PLAY STORE &amp; RA 10173 COMPLIANT
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-paktura-navy sm:text-5xl">
          Paktura Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-paktura-textSecondary">
          <strong>Effective Date:</strong> November 28, 2026 &middot;{" "}
          <strong>App Package ID:</strong>{" "}
          <code className="rounded bg-paktura-surfaceMuted px-1.5 py-0.5 text-paktura-navy">
            {SITE_CONFIG.packageId}
          </code>
        </p>

        <div className="mt-10 space-y-8">
          <section className="rounded-2xl border border-paktura-border bg-white p-7 shadow-soft">
            <h2 className="text-xl font-extrabold text-paktura-navy">
              1. Offline-First &amp; Local SQLCipher AES-256 Encryption
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-paktura-textSecondary">
              Paktura (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the App&rdquo;) is designed with an{" "}
              <strong>offline-first architecture</strong>. By default, when you use
              Paktura in Guest / Offline Mode, 100% of your business profile,
              invoices, official receipts (OR), price quotations, client directory,
              catalog items, logos, and drawn signatures are stored exclusively on
              your device inside a{" "}
              <strong>256-bit AES SQLCipher encrypted database</strong>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paktura-textSecondary">
              Your database encryption key is generated using a cryptographically
              secure random number generator on your device and stored inside the
              hardware-backed Android Keystore or iOS Keychain. We never have access
              to your local database encryption key.
            </p>
          </section>

          <section className="rounded-2xl border border-paktura-border bg-white p-7 shadow-soft">
            <h2 className="text-xl font-extrabold text-paktura-navy">
              2. Information We Collect &amp; Optional Cloud Sync
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-paktura-textSecondary">
              <li>
                <strong>Guest / Offline Mode:</strong> Zero personal or business
                data is transmitted to our servers.
              </li>
              <li>
                <strong>Optional Cloud Account &amp; Cross-Device Sync:</strong> If
                you voluntarily create an account or sign in with your email and
                password, Paktura transmits a compressed, SHA-256 checksum-verified
                backup snapshot of your records (invoices, receipts, quotations,
                clients, catalog, logo/signature images, and revenue analytics) over
                TLS/HTTPS to our cloud database infrastructure (powered by Supabase
                with Row-Level Security enforcing strict per-user isolation{" "}
                <code>auth.uid() = user_id</code>).
              </li>
              <li>
                <strong>Portable .bak Backups:</strong> When you export an offline{" "}
                <code>.bak</code> file, it is encrypted locally using PBKDF2-HMAC-SHA256
                (120,000 iterations) and AES-256-GCM with the passphrase you choose.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-paktura-border bg-white p-7 shadow-soft">
            <h2 className="text-xl font-extrabold text-paktura-navy">
              3. Paktura Pro AI Assistant Disclosure
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-paktura-textSecondary">
              AI features (<em>AI Paste Order</em> and{" "}
              <em>AI Payment Follow-Up Writer</em>, exclusively available on Paktura
              Pro) are triggered <strong>only when you explicitly tap an AI button</strong>{" "}
              and submit text. The text snippet you submit is sent over HTTPS through
              our authenticated Edge Function to OpenAI (<code>gpt-4o-mini</code>)
              solely to return structured invoice fields or a draft reminder message.
              Submitted API payloads are not used to train foundation models.
            </p>
          </section>

          <section className="rounded-2xl border border-paktura-border bg-white p-7 shadow-soft">
            <h2 className="text-xl font-extrabold text-paktura-navy">
              4. Device Permissions &amp; Google Play Data Safety
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-paktura-textSecondary">
              Paktura requests only the minimum permissions necessary for core
              functionality:
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-paktura-textSecondary">
              <li>
                <strong>Biometrics (USE_BIOMETRIC / Face ID):</strong> Used strictly
                on-device via the OS biometric prompt when you enable Biometric /
                PIN App Lock in Settings. Biometric templates never leave your
                device&apos;s Secure Enclave / TEE.
              </li>
              <li>
                <strong>Notifications &amp; Boot Receiver (POST_NOTIFICATIONS / RECEIVE_BOOT_COMPLETED):</strong>{" "}
                Used to schedule local on-device payment due alerts (3 days before,
                1 day before, and 9:00 AM on due dates). Push alert copy is
                privacy-safe and never displays client names or peso amounts on your
                lock screen.
              </li>
              <li>
                <strong>Photo Library / File Picker:</strong> Used only when you
                explicitly pick a business logo image or select an encrypted{" "}
                <code>.bak</code> backup file to restore.
              </li>
              <li>
                <strong>Advertising ID (com.google.android.gms.permission.AD_ID):</strong>{" "}
                Used by Google Mobile Ads (AdMob) on the <strong>Free Plan only</strong>{" "}
                to serve App Open and Interstitial ads with Google UMP consent
                support. <strong>Paktura Pro users experience zero ads</strong>, and
                the AdMob SDK is completely suppressed when a Pro subscription is
                active.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-paktura-border bg-white p-7 shadow-soft">
            <h2 className="text-xl font-extrabold text-paktura-navy">
              5. Subscriptions, Payments &amp; Third-Party Processors
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-paktura-textSecondary">
              Paktura Pro subscriptions (&#8369;99/month) are billed and processed
              directly by <strong>Google Play Billing</strong> or{" "}
              <strong>Apple App Store In-App Purchase</strong> and validated via{" "}
              <strong>RevenueCat</strong>. Paktura never collects or stores your
              credit card, debit card, or personal e-wallet credentials used for
              app store purchases.
            </p>
          </section>

          <section className="rounded-2xl border border-paktura-border bg-white p-7 shadow-soft">
            <h2 className="text-xl font-extrabold text-paktura-navy">
              6. Account &amp; Data Deletion (In-App &amp; Web Request)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-paktura-textSecondary">
              In compliance with Google Play&apos;s User Data &amp; Account Deletion
              policy and the Philippine Data Privacy Act of 2012 (RA 10173), you can
              permanently delete your account and all associated data at any time:
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-paktura-textSecondary">
              <li>
                <strong>Instant In-App Deletion:</strong> Open Paktura &rarr;{" "}
                <strong>Settings &rarr; App &amp; Support &rarr; Delete Account &amp; Data</strong>,
                type <code>DELETE</code>, and confirm. This immediately erases your
                cloud account, cloud backups, analytics rows, and all local
                SQLCipher database records and media files.
              </li>
              <li>
                <strong>Web Deletion Request (if you uninstalled the app):</strong>{" "}
                Visit our dedicated{" "}
                <Link
                  href="/delete-account"
                  className="font-bold text-paktura-electric underline"
                >
                  Account &amp; Data Deletion Request page
                </Link>{" "}
                or email{" "}
                <a
                  href={`mailto:${SITE_CONFIG.privacyEmail}?subject=Delete%20My%20Paktura%20Account`}
                  className="font-bold text-paktura-electric underline"
                >
                  {SITE_CONFIG.privacyEmail}
                </a>{" "}
                from your registered email address.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-paktura-border bg-white p-7 shadow-soft">
            <h2 className="text-xl font-extrabold text-paktura-navy">
              7. Contact Our Data Privacy Team
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-paktura-textSecondary">
              If you have any questions about this Privacy Policy or our security
              practices, contact us at{" "}
              <a
                href={`mailto:${SITE_CONFIG.privacyEmail}`}
                className="font-bold text-paktura-electric underline"
              >
                {SITE_CONFIG.privacyEmail}
              </a>{" "}
              or{" "}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="font-bold text-paktura-electric underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
