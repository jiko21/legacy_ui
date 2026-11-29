import { describe, expect, test } from "vitest";
import { applyTiledBackground, tiledBackgroundStyle } from "./tiled-background";

describe("tiledBackgroundStyle", () => {
  test("既定は repeat", () => {
    expect(tiledBackgroundStyle("a.png")).toEqual({
      "background-image": 'url("a.png")',
      "background-repeat": "repeat",
    });
  });

  test("オプションを反映する", () => {
    expect(
      tiledBackgroundStyle("a.png", { repeat: "space", size: "16px 16px", attachment: "fixed" }),
    ).toEqual({
      "background-image": 'url("a.png")',
      "background-repeat": "space",
      "background-size": "16px 16px",
      "background-attachment": "fixed",
    });
  });

  test("URL をエスケープする", () => {
    expect(tiledBackgroundStyle('a"b\\c\nd).png')["background-image"]).toBe(
      'url("a\\"b\\\\c\\a d).png")',
    );
  });
});

describe("applyTiledBackground", () => {
  test("style.setProperty を呼ぶ", () => {
    const calls: [string, string][] = [];
    const el = { style: { setProperty: (p: string, v: string) => calls.push([p, v]) } };
    applyTiledBackground(el as unknown as HTMLElement, "a.png", { repeat: "round" });
    expect(calls).toEqual([
      ["background-image", 'url("a.png")'],
      ["background-repeat", "round"],
    ]);
  });
});
