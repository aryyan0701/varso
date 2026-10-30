import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "varso-navy": "#1E2947",
        "varso-navy-deep": "#161F36",
        "varso-navy-muted": "rgba(30, 41, 71, 0.75)",
        "varso-navy-subtle": "rgba(30, 41, 71, 0.45)",
        "varso-navy-faint": "rgba(30, 41, 71, 0.12)",
        "varso-navy-ghost": "rgba(30, 41, 71, 0.05)",

        "varso-ivory": "#FAF6E6",
        "varso-ivory-surface": "#F5F0DC",
        "varso-ivory-elevated": "#FCF9EE",
        "varso-ceramic": "#F3ECE0",

        "varso-blush": "#FCE5D9",
        "varso-blush-subtle": "rgba(252, 229, 217, 0.55)",

        "varso-walnut": "#281D17",
        "varso-amber": "#D19752",
        "varso-amber-glow": "rgba(209, 151, 82, 0.25)",
        "varso-brass": "#BF9F6E",
        "varso-brass-light": "#CFB385",
        "varso-foliage": "#233226",
      },
      fontFamily: {
        heading: ["var(--font-google-sans)", "system-ui", "-apple-system", "sans-serif"],
        serif: ["var(--font-google-sans)", "system-ui", "-apple-system", "sans-serif"],
        grotesk: ["var(--font-google-sans)", "system-ui", "-apple-system", "sans-serif"],
        sans: ["var(--font-google-sans)", "system-ui", "-apple-system", "sans-serif"],
        "google-sans": ["var(--font-google-sans)", "system-ui", "-apple-system", "sans-serif"],
        body: ["var(--font-roboto)", "system-ui", "-apple-system", "sans-serif"],
        roboto: ["var(--font-roboto)", "system-ui", "-apple-system", "sans-serif"],
      },
      letterSpacing: {
        tight: "-0.02em",
        normal: "0em",
        wide: "0.05em",
        wider: "0.12em",
        widest: "0.18em",
        spaced: "0.24em",
      },
      borderRadius: {
        xs: "2px",
        sm: "4px",
        md: "6px",
      },
      maxWidth: {
        "container-max": "1920px",
        "container-narrow": "1040px",
        "container-editorial": "720px",
      },
      boxShadow: {
        subtle: "0 4px 20px rgba(30, 41, 71, 0.04)",
        elevated: "0 12px 36px rgba(30, 41, 71, 0.07)",
        drawer: "-8px 0 32px rgba(22, 31, 54, 0.12)",
      },
      zIndex: {
        sticky: "100",
        header: "500",
        overlay: "900",
        drawer: "1000",
      },
    },
  },
  plugins: [],
};

export default config;
