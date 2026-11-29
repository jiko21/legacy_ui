import { describe, expect, test } from "vitest";
import { archClass, archTextVars } from "./arch-text";

describe("archTextVars", () => {
  test("オプションなしなら何も設定しない", () => {
    expect(archTextVars()).toEqual({});
  });

  test("半径と角度を CSS 変数にする", () => {
    expect(archTextVars({ radius: 200, step: 14 })).toEqual({
      "--lui-arch-radius": "200px",
      "--lui-arch-step": "14deg",
    });
  });
});

test("クラス名", () => {
  expect(archClass).toBe("lui-arch");
});
