import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://www.hmblovesbright.in");

// https://astro.build/config
export default defineConfig({
  site,
  output: "static",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});

