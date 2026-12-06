import { expect, test } from "vitest";
import packageJson from "../package.json";
import { version } from "./index";

test("version is exported", () => {
  expect(version).toBe(packageJson.version);
});
