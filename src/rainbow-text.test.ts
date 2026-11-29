import { describe, expect, test } from "vitest";
import { rainbowTextClass, rainbowTextVars } from "./rainbow-text";

describe("rainbowTextVars", () => {
  test("オプションなしなら何も設定しない(CSS の既定を使う)", () => {
    expect(rainbowTextVars()).toEqual({});
  });

  test("角度と色を CSS 変数にする", () => {
    expect(rainbowTextVars({ angle: 180, colors: ["red", "blue"] })).toEqual({
      "--lui-rainbow-angle": "180deg",
      "--lui-rainbow-colors": "red, blue",
    });
  });

  test("色が1つなら複製して有効なグラデーションにする", () => {
    expect(rainbowTextVars({ colors: ["red"] })["--lui-rainbow-colors"]).toBe("red, red");
  });

  test("色が空配列なら CSS の既定にする", () => {
    expect(rainbowTextVars({ colors: [] })).toEqual({});
  });
});

test("クラス名", () => {
  expect(rainbowTextClass).toBe("lui-rainbow-text");
});
