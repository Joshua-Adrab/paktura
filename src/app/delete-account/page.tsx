import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/seo-config";

export const metadata: Metadata = {
  title: "Delete Account & Data — Google Play Data Safety Portal",
  description:
    "Step-by-step instructions to permanently delete your Paktura cloud account, cloud backups, and local encrypted data in-app or via web request.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/delete-account`,
  },
};

export default function DeleteAccountPage() {
  return (
    <div className="bg-architectural-grid py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <span className="rounded-full bg-rose-100 px-3.5 py-1.5 text-xs font-extrabold text-rose-700">
          GOOGLE PLAY DATA SAFETY &middot; ACCOUNT DELETION
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-paktura-navy sm:text-4xl">
          Delete Your Paktura Account &amp; Data
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-paktura-textSecondary">
          You can permanently delete your Paktura account and all associated cloud
          and local data at any time using either Method 1 (instant in-app
          deletion) or Method 2 (web email request if you already uninstalled the
          app).
        </p>

        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-paktura-border bg-white p-7 shadow-soft">
            <h2 className="text-lg font-extrabold text-paktura-navy">
              Method 1: Instant In-App Deletion (Recommended)
            </h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-paktura-textSecondary">
              <li>
                Open the <strong>Paktura</strong> app on your device and go to the{" "}
                <strong>Settings</strong> tab.
              </li>
              <li>
                Scroll down to <strong>App &amp; Support</strong> and tap{" "}
                <strong>Delete Account &amp; Data</strong>.
              </li>
              <li>
                Type <code>DELETE</code> in the confirmation prompt and tap{" "}
                <strong>Delete Forever</strong>.
              </li>
            </ol>
            <p className="mt-4 rounded-xl bg-paktura-surfaceMuted p-3.5 text-xs text-paktura-navy">
              <strong>What gets deleted immediately:</strong> Your cloud user
              account, cloud backup snapshots, cloud analytics summary, all local
              SQLCipher invoices/receipts/quotations/clients/catalog items, saved
              logos &amp; signatures, and hardware keystore credentials.
            </p>
          </div>

          <div className="rounded-2xl border border-paktura-border bg-white p-7 shadow-soft">
            <h2 className="text-lg font-extrabold text-paktura-navy">
              Method 2: Request Cloud Account Deletion on the Web
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-paktura-textSecondary">
              If you have already uninstalled Paktura from your device and want us
              to purge your cloud account and cloud backups, click the button below
              to send a deletion request from your registered email address. All web
              deletion requests are completed within <strong>48 hours</strong> with
              zero retention period.
            </p>
            <a
              href={`mailto:${SITE_CONFIG.privacyEmail}?subject=Delete%20My%20Paktura%20Account%20and%20Cloud%20Data&body=Please%20permanently%20delete%20my%20Paktura%20cloud%20account%20and%20all%20associated%20cloud%20backups.%0A%0ARegistered%20Email%3A%20`}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-rose-600 px-6 py-3.5 text-xs font-extrabold text-white shadow-md transition hover:bg-rose-700"
            >
              <span>Submit Web Account Deletion Request &rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
