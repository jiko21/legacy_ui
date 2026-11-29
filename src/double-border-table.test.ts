import { describe, expect, test } from "vitest";
import { doubleBorderTableClass, doubleBorderTableVars } from "./double-border-table";

describe("doubleBorderTableVars", () => {
  test("オプションなしなら何も設定しない(CSS の既定を使う)", () => {
    expect(doubleBorderTableVars()).toEqual({});
  });

  test("指定した項目だけ CSS 変数にする", () => {
    expect(
      doubleBorderTableVars({
        borderColor: "navy",
        borderWidth: 3,
        innerBorderColor: "#99a",
        innerBorderWidth: 1,
        spacing: 4,
      }),
    ).toEqual({
      "--lui-table-border-color": "navy",
      "--lui-table-border-width": "3px",
      "--lui-table-inner-color": "#99a",
      "--lui-table-inner-width": "1px",
      "--lui-table-spacing": "4px",
    });
  });
});

test("クラス名", () => {
  expect(doubleBorderTableClass).toBe("lui-double-table");
});
