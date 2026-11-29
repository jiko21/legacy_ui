import { expect, test } from "vitest";
import { page } from "vitest/browser";

const examples = import.meta.glob<string>("../example/*.html", {
  query: "?raw",
  import: "default",
  eager: true,
});

for (const [path, html] of Object.entries(examples)) {
  const name = path.split("/").pop()?.replace(/\.html$/, "") ?? path;

  test(`${name} example`, async () => {
    const frame = document.createElement("iframe");
    frame.title = `${name} example`;
    frame.dataset.testid = "example";
    frame.width = "1280";
    frame.height = "720";
    frame.style.border = "0";
    frame.srcdoc = html.replace("<head>", '<head><base href="/example/" />');
    document.body.append(frame);

    await new Promise<void>((resolve, reject) => {
      frame.addEventListener("load", () => resolve(), { once: true });
      frame.addEventListener("error", () => reject(new Error(`Failed to load ${path}`)), {
        once: true,
      });
    });
    await frame.contentDocument?.fonts.ready;

    await expect(page.getByTestId("example")).toMatchScreenshot(name, {
      screenshotOptions: { animations: "disabled" },
    });
    frame.remove();
  });
}
