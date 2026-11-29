import { describe, expect, test } from "vitest";
import { defaultRainbowColors, rainbowTextStyle } from "./rainbow-text";

describe("rainbowTextStyle", () => {
  test("既定は虹7色のグラデーションで text クリップする", () => {
    const style = rainbowTextStyle();
    expect(defaultRainbowColors).toHaveLength(7);
    expect(style.backgroundImage).toBe(`linear-gradient(90deg, ${defaultRainbowColors.join(", ")})`);
    expect(style.backgroundClip).toBe("text");
    expect(style.webkitBackgroundClip).toBe("text");
    expect(style.color).toBe("transparent");
  });

  test("colors と angle を指定できる", () => {
    const style = rainbowTextStyle({ colors: ["red", "blue"], angle: 45 });
    expect(style.backgroundImage).toBe("linear-gradient(45deg, red, blue)");
  });

  test("colors が空なら既定色を使う", () => {
    expect(rainbowTextStyle({ colors: [] })).toEqual(rainbowTextStyle());
  });

  test("色が1つでも有効なグラデーションになる", () => {
    expect(rainbowTextStyle({ colors: ["red"] }).backgroundImage).toBe(
      "linear-gradient(90deg, red, red)",
    );
  });
});
