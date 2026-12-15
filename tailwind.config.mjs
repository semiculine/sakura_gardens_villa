/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF8F5",
        charcoal: "#262626",
        sage: "#5C7457",
        sakura: "#D98A8C",
        "sakura-deep": "#C96F72",
        "sage-dark": "#40553D",
        "sage-pale": "#E8EDE5",
        "rose-pale": "#F8E9E8",
        sand: "#EFE9E0",
      },
      fontFamily: {
        heading: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["DM Sans", "Arial", "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 55px rgba(38, 38, 38, 0.08)",
      },
    },
  },
  plugins: [],
};
