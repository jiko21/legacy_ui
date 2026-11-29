import { expect, test } from "vitest";
import { page } from "vitest/browser";

const examples = import.meta.glob("../example/*.html", {
  query: "?raw",
  import: "default",
  eager: true,
});

for (const path of Object.keys(examples)) {
  const name = path.split("/").pop()?.replace(/\.html$/, "") ?? path;

  test(`${name} example`, async () => {
    const frame = document.createElement("iframe");
    frame.title = `${name} example`;
    frame.dataset.testid = "example";
    frame.width = "1280";
    frame.height = "720";
    frame.style.border = "0";
    const loaded = new Promise<void>((resolve, reject) => {
      frame.addEventListener("load", () => resolve(), { once: true });
      frame.addEventListener("error", () => reject(new Error(`Failed to load ${path}`)), {
        once: true,
      });
    });
    frame.src = `/example/${name}.html`;
    document.body.append(frame);

    await loaded;
    await frame.contentDocument?.fonts.ready;

    if (name === "marquee-text") {
      const moving = frame.contentDocument?.querySelector<HTMLElement>(".lui-marquee > *");
      if (!moving) throw new Error("Marquee content was not found");
      const duration = Number.parseFloat(getComputedStyle(moving).animationDuration);
      moving.style.animationDelay = `${-duration * 0.6}s`;
      moving.style.animationPlayState = "paused";
    }

    await expect(page.getByTestId("example")).toMatchScreenshot(name, {
      screenshotOptions: { animations: name === "marquee-text" ? "allow" : "disabled" },
    });
    frame.remove();
  });
}
