/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      screens: {
        nav: "900px",
      },
      colors: {
        cream: "rgb(var(--washi) / <alpha-value>)",
        "cream-secondary": "rgb(var(--washi-cream) / <alpha-value>)",
        charcoal: "rgb(var(--sumi) / <alpha-value>)",
        sumi: "rgb(var(--sumi) / <alpha-value>)",
        "ai-iro": "rgb(var(--ai-iro) / <alpha-value>)",
        "tatami-gold": "rgb(var(--tatami-gold) / <alpha-value>)",
        sakura: "rgb(var(--sakura) / <alpha-value>)",
        "sakura-deep": "rgb(var(--vermilion) / <alpha-value>)",
        "sakura-hover": "rgb(var(--vermilion-hover) / <alpha-value>)",
        "sage-dark": "rgb(var(--ai-iro) / <alpha-value>)",
        "sage-pale": "rgb(var(--washi-cream) / <alpha-value>)",
        "rose-pale": "rgb(var(--washi-cream) / <alpha-value>)",
        sand: "rgb(var(--washi-cream) / <alpha-value>)",
        sage: "rgb(var(--ai-iro) / <alpha-value>)",
      },
      fontFamily: {
        heading: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["DM Sans", "Arial", "sans-serif"],
        japanese: ["Hiragino Mincho ProN", "Yu Mincho", "Noto Serif JP", "serif"],
        "japanese-sans": ["Hiragino Kaku Gothic ProN", "Yu Gothic", "Noto Sans JP", "sans-serif"],
      },
      boxShadow: {
        card: "0 14px 34px rgba(24, 38, 54, 0.16), 0 4px 10px rgba(24, 38, 54, 0.08)",
      },
    },
  },
  plugins: [],
};
