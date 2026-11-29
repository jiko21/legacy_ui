export const primaryColorNames = ["red", "blue", "yellow", "lime", "magenta", "cyan"] as const;

export type PrimaryColorName = (typeof primaryColorNames)[number];

/** 原色の背景を付けるクラス名を返す。 */
export function primaryBackgroundClass(color: PrimaryColorName): string {
  return `lui-bg-${color}`;
}

/** 要素に原色の背景を適用する。以前に適用した原色は外す。 */
export function applyPrimaryBackground(el: HTMLElement, color: PrimaryColorName = "blue"): void {
  el.classList.remove(...primaryColorNames.map(primaryBackgroundClass));
  el.classList.add(primaryBackgroundClass(color));
}
