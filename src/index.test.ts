import { expect, test } from "vitest";
import { version } from "./index";

test("version is exported", () => {
  expect(version).toBe("0.0.0");
});
