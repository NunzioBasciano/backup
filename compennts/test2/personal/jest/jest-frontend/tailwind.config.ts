import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        login: "url('/images/login-bg.png')",
      },
      colors: {
        black: "#212529",
        blue: "#2C5179",
        "blue-600": "#18304A",
        "blue-700": "#06121F",
        "grey-blue": "#DEE2E6",
        "grey-light": "#F5F5F5",
        "grey-soft": "#A6A7AC",
        "grey-dark": "#898789",
        "grey-100": "#E3E4E6",
        "grey-200": "#BABDC0",
        "grey-300": "#93969C",
        "grey-400": "#6F7276",
        "grey-500": "#4D4F52",
        "grey-600": "#2D2F31",
        "grey-700": "#101112",
        "dark-blue": "#1E2125",
        yellow: "#FFDA4A",
        green: "#51CF66",
        violet: "#90A0DE",
        "violet-blue": "#5A71CD",
        red: "#F03E3E",
      },
      fontSize: {
        "3xs": "0.5rem",
        "2xs": "0.625rem",
        "2.5xl": "1.75rem",
      },
      lineHeight: {
        "3xs": "0.5rem",
        "2xs": "0.625rem",
      },
      spacing: {
        sidebar: "14rem",
        "header-height": "4.375rem",
        "header-whit-top-padding": "6.875rem",
        "screen-no-header": "calc(100vh - 4.375rem)",
        "screen-no-sidebar": "calc(100vw - 14rem - 15px)", //224 sidebar 15 scrollbar
        "tab-listing": "9.1875rem",
        "4.5": "1.125rem",
      },
      padding: {
        "tab-listing": "9.1875rem",
      },
      maxWidth: {
        xs: "21.5625rem",
      },
      minHeight: {
        "screen-no-header": "calc(100vh - 4.375rem)",
      },
      boxShadow: {
        tooltip: "0px 0px 4px 0px #CED4DA",
        lg: "0px 0px 12px 0px #CED4DA",
      },
      keyframes: {
        slideDown: {
          "0%": { height: "0" },
          "100%": { height: "var(--radix-accordion-content-height)" },
        },
        slideUp: {
          "0%": { height: "var(--radix-accordion-content-height)" },
          "100%": { height: "0" },
        },
        overlayShow: {
          from: { opacity: "0" },
          to: { opacity: "0.25" },
        },
        overlayHide: {
          from: { opacity: "0.25" },
          to: { opacity: "0" },
        },
        contentShow: {
          from: { opacity: "0", transform: "translate(-50%, -48%) scale(0.8)" },
          to: { opacity: "1", transform: "translate(-50%, -50%) scale(1)" },
        },
        contentHide: {
          from: { opacity: "1", transform: "translate(-50%, -50%) scale(1)" },
          to: { opacity: "0", transform: "translate(-50%, -48%) scale(0.8)" },
        },
        sideShow: {
          from: { opacity: "0", transform: "translateX(50%)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        sideHide: {
          from: { opacity: "1", transform: "translateX(0)" },
          to: { opacity: "0", transform: "translateX(50%)" },
        },
        progress: {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(200%)" },
        },
      },
      animation: {
        slideDown: "slideDown .3s ease-in",
        slideUp: "slideUp .3s ease-in-out",
        overlayShow: "overlayShow .2s cubic-bezier(0.16, 1, 0.3, 1)",
        overlayHide: "overlayHide .2s cubic-bezier(0.16, 1, 0.3, 1)",
        contentShow: "contentShow .2s cubic-bezier(0.16, 1, 0.3, 1)",
        contentHide: "contentHide .2s cubic-bezier(0.16, 1, 0.3, 1)",
        sideShow: "sideShow .3s cubic-bezier(0.16, 1, 0.3, 1) both",
        sideHide: "sideHide .3s cubic-bezier(0.16, 1, 0.3, 1) both",
        progress: "progress 1s ease-in-out infinite",
      },
      screens: {
        "2xl": "1620px",
        "3xl": "2080px",
      },
    },
    fontFamily: {
      sans: ["Inter", "sans-serif"],
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
