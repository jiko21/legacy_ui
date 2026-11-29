import { applyCssVars, type CssVars } from "./css-vars";

export const archClass = "lui-arch";

export interface ArchTextOptions {
  /** 弧の半径(px)。 */
  radius?: number;
  /** 1文字あたりの角度(deg)。文字幅 ÷ 半径が目安。 */
  step?: number;
}

/** 指定されたオプションに対応する CSS 変数を返す。 */
export function archTextVars(options: ArchTextOptions = {}): CssVars {
  const vars: CssVars = {};
  if (options.radius !== undefined) vars["--lui-arch-radius"] = `${options.radius}px`;
  if (options.step !== undefined) vars["--lui-arch-step"] = `${options.step}deg`;
  return vars;
}

/** 1文字ずつ span に分けたアーチ状の文字の要素を作る。 */
export function createArchText(text: string, options?: ArchTextOptions): HTMLElement {
  const el = document.createElement("div");
  el.className = archClass;
  applyCssVars(el, archTextVars(options));
  for (const ch of Array.from(text)) {
    const span = document.createElement("span");
    span.textContent = ch;
    el.appendChild(span);
  }
  return el;
}
