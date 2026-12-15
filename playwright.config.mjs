import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./playwright",
  outputDir: "./artifacts/playwright",
  preserveOutput: "always",
  use: { browserName: "chromium", viewport: { width: 640, height: 440 } },
});
