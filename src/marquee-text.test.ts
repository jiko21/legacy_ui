import { expect, test } from "vitest";
import {
  DEFAULT_MARQUEE_NAME,
  marqueeKeyframes,
  marqueeReducedMotionCss,
  marqueeStyle,
} from "./marquee-text";

test("keyframes は translateX で右から左へ動く", () => {
  const css = marqueeKeyframes();
  expect(css).toContain(`@keyframes ${DEFAULT_MARQUEE_NAME}`);
  expect(css).toContain("translateX(0)");
  expect(css).toContain("translateX(-100%)");
});

test("keyframes 名を指定できる", () => {
  expect(marqueeKeyframes("foo")).toContain("@keyframes foo");
});

test("style は linear infinite で既定 10 秒", () => {
  expect(marqueeStyle().animation).toBe(
    `${DEFAULT_MARQUEE_NAME} 10s linear infinite`,
  );
});

test("style の duration と name を指定できる", () => {
  const s = marqueeStyle({ duration: 3, name: "x" });
  expect(s.animation).toBe("x 3s linear infinite");
  expect(s.whiteSpace).toBe("nowrap");
});

test("reduced motion の CSS は animation を止める", () => {
  const css = marqueeReducedMotionCss(".a");
  expect(css).toContain("prefers-reduced-motion: reduce");
  expect(css).toContain("animation: none");
});
