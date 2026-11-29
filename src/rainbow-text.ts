export interface RainbowTextOptions {
  /** グラデーションに使う色。既定は虹7色。 */
  colors?: string[];
  /** グラデーションの角度(deg)。既定は90(左から右)。 */
  angle?: number;
}

export type RainbowTextStyle = Record<string, string>;

export const defaultRainbowColors: readonly string[] = [
  "#ff0000",
  "#ff7f00",
  "#ffff00",
  "#00c800",
  "#0000ff",
  "#4b0082",
  "#8f00ff",
];

/** 虹色の文字にするためのCSSプロパティ(camelCase)を返す。 */
export function rainbowTextStyle(options: RainbowTextOptions = {}): RainbowTextStyle {
  const colors = options.colors && options.colors.length > 0 ? options.colors : defaultRainbowColors;
  const angle = options.angle ?? 90;
  // 色が1つだけだとグラデーションにならないため複製して有効な指定にする
  const stops = colors.length === 1 ? [colors[0], colors[0]] : colors;
  return {
    backgroundImage: `linear-gradient(${angle}deg, ${stops.join(", ")})`,
    backgroundClip: "text",
    webkitBackgroundClip: "text",
    color: "transparent",
    webkitTextFillColor: "transparent",
  };
}

/** 虹色の文字を表示する span 要素を作る。 */
export function createRainbowText(text: string, options?: RainbowTextOptions): HTMLElement {
  const el = document.createElement("span");
  el.textContent = text;
  Object.assign(el.style, rainbowTextStyle(options));
  return el;
}
