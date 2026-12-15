import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://sakuragardensvilla.com",
  base: process.env.PAGES_BASE ?? "/",
});
