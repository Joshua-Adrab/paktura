import { SITE_CONFIG } from "@/data/seo-config";

interface StoreButtonProps {
  theme?: "light" | "dark";
  compact?: boolean;
}

export function GooglePlayButton({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={SITE_CONFIG.playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get Paktura on Google Play"
      className={`group inline-flex items-center gap-3.5 rounded-2xl border border-white/15 bg-gradient-to-b from-[#1E2440] to-[#101322] text-white shadow-[0_14px_30px_-8px_rgba(27,36,82,0.45)] ring-1 ring-paktura-navy/10 transition-all duration-200 hover:-translate-y-0.5 hover:border-paktura-electric/70 hover:shadow-[0_20px_38px_-10px_rgba(59,70,242,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paktura-electric focus-visible:ring-offset-2 ${
        compact ? "px-4 py-2.5" : "px-5 py-3.5"
      }`}
    >
      <svg
        className={compact ? "h-6 w-6 shrink-0" : "h-7 w-7 shrink-0"}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          fill="#4285F4"
          d="M3.61 1.814A1.996 1.996 0 0 0 3 3.254v17.492c0 .56.23 1.07.61 1.44l.078.074L13.5 12.45v-.9L3.688 1.74l-.078.074z"
        />
        <path
          fill="#34A853"
          d="M16.77 15.72l-3.27-3.27v-.9l3.27-3.27.074.042 3.875 2.202c1.106.628 1.106 1.656 0 2.285l-3.875 2.202-.074.041z"
        />
        <path
          fill="#FBBC04"
          d="M16.844 15.678L13.5 12.334 3.61 22.186c.365.387.968.435 1.648.049l11.586-6.557z"
        />
        <path
          fill="#EA4335"
          d="M16.844 8.322L5.258 1.765c-.68-.386-1.283-.338-1.648.049L13.5 11.666l3.344-3.344z"
        />
      </svg>

      <div className="text-left">
        <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-300">
          Get it on
        </div>
        <div
          className={`font-extrabold leading-tight tracking-tight text-white ${
            compact ? "text-sm" : "text-[15px]"
          }`}
        >
          Google Play
        </div>
      </div>

      <span
        aria-hidden="true"
        className="ml-1 flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-paktura-electric"
      >
        &rarr;
      </span>
    </a>
  );
}

export function AppStoreComingSoonButton({
  theme = "light",
  compact = false,
}: StoreButtonProps) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      disabled
      aria-label="Download on the App Store for iOS — Coming Soon"
      className={`inline-flex cursor-not-allowed select-none items-center gap-3 rounded-2xl border border-dashed text-left transition ${
        compact ? "px-4 py-2.5" : "px-5 py-3.5"
      } ${
        isDark
          ? "border-white/20 bg-white/5 text-white/75"
          : "border-paktura-navy/25 bg-white/85 text-paktura-navy/80 shadow-sm"
      }`}
    >
      <svg
        className={`${compact ? "h-6 w-6" : "h-7 w-7"} shrink-0 fill-current ${
          isDark ? "text-white/60" : "text-paktura-navy/65"
        }`}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
      </svg>

      <div>
        <div className="flex items-center gap-2">
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.12em] ${
              isDark ? "text-slate-400" : "text-paktura-textTertiary"
            }`}
          >
            iOS
          </span>
          <span
            className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${
              isDark
                ? "bg-white/10 text-indigo-200"
                : "bg-paktura-tint text-paktura-royal"
            }`}
          >
            Coming Soon
          </span>
        </div>
        <div
          className={`font-extrabold leading-tight tracking-tight ${
            compact ? "text-sm" : "text-[15px]"
          } ${isDark ? "text-white/80" : "text-paktura-navy/85"}`}
        >
          App Store
        </div>
      </div>
    </button>
  );
}
