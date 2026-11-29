import { describe, expect, test } from "vitest";
import { doubleBorderTableStyle } from "./double-border-table";

describe("doubleBorderTableStyle", () => {
  test("既定値は 3px の黒い double", () => {
    expect(doubleBorderTableStyle()).toEqual({
      border: "3px double #000",
      "border-collapse": "collapse",
    });
  });

  test("色と太さを指定できる", () => {
    expect(doubleBorderTableStyle({ borderColor: "red", borderWidth: 6 }).border).toBe(
      "6px double red",
    );
  });

  test("太さが 3px 未満なら 3px に切り上げる", () => {
    expect(doubleBorderTableStyle({ borderWidth: 1 }).border).toBe("3px double #000");
  });
});
