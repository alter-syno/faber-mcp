import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./src/Tests",
  testMatch: "**/*.spec.ts",
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || "https://fabermcp.vercel.app",
    headless: true,
  },
});
