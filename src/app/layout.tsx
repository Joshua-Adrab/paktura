import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/seo-config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

export const viewport: Viewport = {
  themeColor: "#1B2452",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: SITE_CONFIG.title,
    template: "%s | Paktura Philippines",
  },
  description: SITE_CONFIG.description,
  keywords: SITE_CONFIG.keywords,
  applicationName: "Paktura",
  authors: [{ name: "Paktura Philippines", url: SITE_CONFIG.domain }],
  creator: "Paktura Philippines",
  publisher: "Paktura Philippines",
  category: "business",
  alternates: {
    canonical: SITE_CONFIG.domain,
    languages: {
      "en-PH": SITE_CONFIG.domain,
      "fil-PH": SITE_CONFIG.domain,
      "en-US": SITE_CONFIG.domain,
    },
    types: {
      "application/rss+xml": `${SITE_CONFIG.domain}/feed.xml`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    alternateLocale: ["fil_PH", "en_US"],
    url: SITE_CONFIG.domain,
    siteName: "Paktura — Invoice & Resibo Maker App PH",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/paktura-dashboard.jpg",
        width: 1080,
        height: 2340,
        alt: "Paktura Offline Invoice, Official Receipt & Resibo App Philippines",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: ["/images/paktura-dashboard.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: SITE_CONFIG.googleSiteVerification,
  },
  other: {
    "geo.region": "PH",
    "geo.placename": "Metro Manila, Philippines",
    "google-play-app": `app-id=${SITE_CONFIG.packageId}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.domain,
    logo: `${SITE_CONFIG.domain}/images/app-logo.png`,
    email: SITE_CONFIG.supportEmail,
    areaServed: {
      "@type": "Country",
      name: "Philippines",
    },
    sameAs: [
      SITE_CONFIG.playStoreUrl,
      SITE_CONFIG.socials.facebook,
      SITE_CONFIG.socials.instagram,
      SITE_CONFIG.socials.tiktok,
      SITE_CONFIG.socials.x,
    ],
  };

  return (
    <html lang="en-PH" className={jakarta.variable}>
      <head>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${SITE_CONFIG.gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
          `}
        </Script>
        <Script
          id="gtm-script"
          src={`https://www.googletagmanager.com/gtm.js?id=${SITE_CONFIG.gtmId}`}
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
