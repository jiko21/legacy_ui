import { defineConfig } from "@playwright/test";

const port = 5173;

export default defineConfig({
  testDir: "./vrt",
  // ベースラインは Linux(CI と同じ Playwright コンテナ)でのみ生成する。OS ごとのフォント差を避けるため
  snapshotPathTemplate: "{testDir}/__screenshots__/{arg}{ext}",
  reporter: "list",
  use: {
    baseURL: `http://localhost:${port}`,
    viewport: { width: 800, height: 600 },
  },
  expect: {
    toHaveScreenshot: { animations: "disabled" },
  },
  webServer: {
    command: `pnpm exec vite --port ${port} --strictPort`,
    url: `http://localhost:${port}/example/rainbow-text.html`,
    reuseExistingServer: !process.env.CI,
  },
});
