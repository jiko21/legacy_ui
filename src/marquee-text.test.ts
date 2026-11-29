import { describe, expect, test } from "vitest";
import { marqueeClass, marqueeVars } from "./marquee-text";

describe("marqueeVars", () => {
  test("オプションなしなら何も設定しない", () => {
    expect(marqueeVars()).toEqual({});
  });

  test("秒数を CSS 変数にする", () => {
    expect(marqueeVars({ duration: 12 })).toEqual({ "--lui-marquee-duration": "12s" });
  });
});

test("クラス名", () => {
  expect(marqueeClass).toBe("lui-marquee");
});
