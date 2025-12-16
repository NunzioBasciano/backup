import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        ibm: ["IBM Plex Mono", "monospace"],
      },
      colors: {
        white: "#fff",
        gray: "#f7f8fb",
        gray50: "#f7f8fb",
        gray100: "#E2E5EB",
        gray400: "#8F8F8F",
        gray500: "#4D4F52",
        gray600: "#525252",
        gray800: "#262626",
        purple: "#A68FFF",
        black: "#101112",
        red500: "#C32518",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
