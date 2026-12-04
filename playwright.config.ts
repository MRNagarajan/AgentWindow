import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  use: {
    ...devices["Desktop Chrome"],
    channel: "chrome",
    headless: false,
    baseURL: "https://sauce-demo.myshopify.com",
  },
});
