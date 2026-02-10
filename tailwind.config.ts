import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        fcc: {
          primary: "#074789",
          "primary-dark": "#053a6d",
          muted: "#64748b",
          light: "#f8fafc",
          "hero-subtitle": "var(--color-fcc-hero-subtitle)",
        },
      },
fontFamily: {
      sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      geist: ["Geist", "var(--font-sans)", "system-ui", "sans-serif"],
    },
      borderRadius: {
        "hero-image": "var(--radius-hero-image)",
      },
    },
  },
  plugins: [],
} satisfies Config;
