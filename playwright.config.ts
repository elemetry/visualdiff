import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "test",
  timeout: 60_000,
  outputDir: "test-results",
  use: {
    baseURL: "http://127.0.0.1:5173",
    viewport: { width: 640, height: 360 },
    deviceScaleFactor: 1,
  },
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:5173",
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
