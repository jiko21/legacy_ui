import { describe, expect, test } from "vitest";
import {
  applyPrimaryBackground,
  primaryBackgroundStyle,
  primaryColors,
} from "./primary-background";

describe("primaryColors", () => {
  test("ビビッドな原色が定義されている", () => {
    expect(primaryColors.red).toBe("#ff0000");
    expect(Object.keys(primaryColors)).toEqual(
      expect.arrayContaining(["red", "blue", "yellow", "lime", "magenta", "cyan"]),
    );
  });
});

describe("primaryBackgroundStyle", () => {
  test("既定は blue", () => {
    expect(primaryBackgroundStyle()).toEqual({ backgroundColor: primaryColors.blue });
  });

  test("色名を指定できる", () => {
    expect(primaryBackgroundStyle("yellow")).toEqual({
      backgroundColor: "#ffff00",
    });
  });
});

describe("applyPrimaryBackground", () => {
  test("要素の style に背景色を設定する", () => {
    const el = { style: { backgroundColor: "" } } as unknown as HTMLElement;
    applyPrimaryBackground(el, "red");
    expect(el.style.backgroundColor).toBe("#ff0000");
  });
});
