import { describe, expect, test } from "vitest";
import { tiledBackgroundClass, tiledBackgroundVars } from "./tiled-background";

describe("tiledBackgroundVars", () => {
  test("画像だけなら --lui-tile-image だけ設定する", () => {
    expect(tiledBackgroundVars("star.svg")).toEqual({ "--lui-tile-image": 'url("star.svg")' });
  });

  test("オプションを CSS 変数にする", () => {
    expect(
      tiledBackgroundVars("a.png", { repeat: "repeat-x", size: "32px 32px", attachment: "fixed" }),
    ).toEqual({
      "--lui-tile-image": 'url("a.png")',
      "--lui-tile-repeat": "repeat-x",
      "--lui-tile-size": "32px 32px",
      "--lui-tile-attachment": "fixed",
    });
  });

  test("URL の引用符・バックスラッシュ・改行をエスケープする", () => {
    expect(tiledBackgroundVars('a"b\\c\nd.png')["--lui-tile-image"]).toBe('url("a\\"b\\\\c\\a d.png")');
  });
});

test("クラス名", () => {
  expect(tiledBackgroundClass).toBe("lui-tiled-bg");
});
