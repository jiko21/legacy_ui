import { expect, test } from "vitest";
import { primaryBackgroundClass, primaryColorNames } from "./primary-background";

test("色名からクラス名を作る", () => {
  expect(primaryBackgroundClass("red")).toBe("lui-bg-red");
});

test("原色は6色", () => {
  expect(primaryColorNames).toEqual(["red", "blue", "yellow", "lime", "magenta", "cyan"]);
});
