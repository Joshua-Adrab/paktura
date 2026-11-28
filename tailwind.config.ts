import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paktura: {
          electric: "#3B46F2",
          royal: "#2635D9",
          navy: "#1B2452",
          navyMid: "#23306E",
          charcoal: "#111111",
          canvas: "#F7F8FC",
          surfaceMuted: "#EEF1FA",
          tint: "#E8ECFD",
          border: "#DDE2F4",
          textSecondary: "#4E5876",
          textTertiary: "#737D9B",
          emerald: "#059669",
          emeraldBg: "#D1FAE5",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -5px rgba(27, 36, 82, 0.07)",
        glow: "0 12px 28px -4px rgba(59, 70, 242, 0.38)",
        phone: "0 30px 70px -12px rgba(17, 17, 17, 0.34)",
      },
    },
  },
  plugins: [],
};

export default config;
