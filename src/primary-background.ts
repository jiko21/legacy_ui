export const primaryColors = {
  red: "#ff0000",
  blue: "#0000ff",
  yellow: "#ffff00",
  lime: "#00ff00",
  magenta: "#ff00ff",
  cyan: "#00ffff",
} as const;

export type PrimaryColorName = keyof typeof primaryColors;

export type PrimaryBackgroundStyle = {
  backgroundColor: string;
};

/** 原色の背景色を表す CSS プロパティのオブジェクトを返す。 */
export function primaryBackgroundStyle(
  color: PrimaryColorName = "blue",
): PrimaryBackgroundStyle {
  return { backgroundColor: primaryColors[color] };
}

/** 要素に原色の背景を適用する。 */
export function applyPrimaryBackground(
  el: HTMLElement,
  color?: PrimaryColorName,
): void {
  el.style.backgroundColor = primaryBackgroundStyle(color).backgroundColor;
}
