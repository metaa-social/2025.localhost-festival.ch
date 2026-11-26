// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://2025.localhost-festival.ch",
  image: {
    remotePatterns: [
      { hostname: "*.metaa.ch" },
      { hostname: "localhost" },
      { protocol: "http" },
    ],
  },
  devToolbar: {
    enabled: false,
  },
  i18n: {
    locales: ["en", "fr"],
    defaultLocale: "en",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
