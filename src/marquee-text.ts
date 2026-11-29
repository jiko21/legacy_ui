import { applyCssVars, type CssVars } from "./css-vars";

export const marqueeClass = "lui-marquee";

export interface MarqueeOptions {
  /** 1周にかかる秒数。省略すると CSS の既定(10秒)になる。 */
  duration?: number;
}

/** 指定されたオプションに対応する CSS 変数を返す。 */
export function marqueeVars(options: MarqueeOptions = {}): CssVars {
  const vars: CssVars = {};
  if (options.duration !== undefined) vars["--lui-marquee-duration"] = `${options.duration}s`;
  return vars;
}

/** 右から左へ流れ続ける文字の要素を作る。 */
export function createMarquee(text: string, options?: MarqueeOptions): HTMLElement {
  const el = document.createElement("div");
  el.className = marqueeClass;
  applyCssVars(el, marqueeVars(options));
  const inner = document.createElement("span");
  inner.textContent = text;
  el.appendChild(inner);
  return el;
}
