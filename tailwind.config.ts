import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        deep: "#0a0c10",
        card: "#12151c",
        "card-hover": "#181c26",
        accent: "#eab360",
        "accent-dim": "rgba(234,179,96,0.15)",
        "txt-primary": "#f0ece4",
        "txt-secondary": "#8a8990",
        "txt-muted": "#5a5960",
      },
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        serif: ['"Fraunces"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
