import { applyCssVars, type CssVars } from "./css-vars";

export const rainbowTextClass = "lui-rainbow-text";

export interface RainbowTextOptions {
  /** グラデーションに使う色。省略すると CSS の既定(虹7色)になる。 */
  colors?: string[];
  /** グラデーションの角度(deg)。省略すると CSS の既定(90deg)になる。 */
  angle?: number;
}

/** 指定されたオプションに対応する CSS 変数を返す。 */
export function rainbowTextVars(options: RainbowTextOptions = {}): CssVars {
  const vars: CssVars = {};
  if (options.angle !== undefined) vars["--lui-rainbow-angle"] = `${options.angle}deg`;
  if (options.colors && options.colors.length > 0) {
    // 色が1つだけだとグラデーションにならないため複製する
    const colors = options.colors.length === 1 ? [options.colors[0], options.colors[0]] : options.colors;
    vars["--lui-rainbow-colors"] = colors.join(", ");
  }
  return vars;
}

/** 虹色の文字を表示する span 要素を作る。 */
export function createRainbowText(text: string, options?: RainbowTextOptions): HTMLElement {
  const el = document.createElement("span");
  el.className = rainbowTextClass;
  el.textContent = text;
  applyCssVars(el, rainbowTextVars(options));
  return el;
}
