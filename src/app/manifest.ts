import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/seo-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Paktura: Offline Invoice, Official Receipt (OR) & Resibo Maker App PH",
    short_name: "Paktura PH",
    description: SITE_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F7F8FC",
    theme_color: "#1B2452",
    lang: "en-PH",
    categories: ["business", "finance", "productivity"],
    icons: [
      {
        src: "/images/app-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/images/app-logo-mark.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
    related_applications: [
      {
        platform: "play",
        url: SITE_CONFIG.playStoreUrl,
        id: SITE_CONFIG.packageId,
      },
    ],
    prefer_related_applications: true,
  };
}
