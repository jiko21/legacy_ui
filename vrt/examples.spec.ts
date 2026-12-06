import { readdirSync } from "node:fs";
import { expect, test } from "@playwright/test";

// example/*.html を1ページ1枚のスクリーンショットで比較する
const pages = readdirSync("example")
  .filter((file) => file.endsWith(".html"))
  .map((file) => file.replace(/\.html$/, ""));

for (const name of pages) {
  test(name, async ({ page }) => {
    await page.goto(`/example/${name}.html`);
    await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true });
  });
}
