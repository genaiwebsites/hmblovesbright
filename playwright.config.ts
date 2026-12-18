import { defineConfig } from "@playwright/test";

// Runs against the production build: `npm run build` first.
export default defineConfig({
  testDir: "./tests",
  timeout: 45000,
  workers: 3,
  fullyParallel: true,
  webServer: {
    command: "npx astro preview --port 4329",
    url: "http://localhost:4329",
    reuseExistingServer: false,
    stdout: "ignore",
    stderr: "pipe",
  },
  use: {
    browserName: "chromium",
    baseURL: "http://localhost:4329",
  },
});
