import { applyCssVars, type CssVars } from "./css-vars";

export const tiledBackgroundClass = "lui-tiled-bg";

export type TiledBackgroundRepeat = "repeat" | "repeat-x" | "repeat-y" | "space" | "round";

export interface TiledBackgroundOptions {
  /** background-repeat の値。省略すると CSS の既定("repeat")になる。 */
  repeat?: TiledBackgroundRepeat;
  /** background-size の値(例: "32px 32px")。 */
  size?: string;
  /** background-attachment の値。 */
  attachment?: "scroll" | "fixed" | "local";
}

/** CSS の二重引用符文字列として安全になるようエスケープする。 */
function escapeCssString(value: string): string {
  let out = "";
  for (const ch of value) {
    const code = ch.codePointAt(0) as number;
    if (ch === '"' || ch === "\\") {
      out += `\\${ch}`;
    } else if (code < 0x20 || code === 0x7f) {
      // 制御文字(改行含む)は 16 進エスケープ。後続の空白で終端する。
      out += `\\${code.toString(16)} `;
    } else {
      out += ch;
    }
  }
  return out;
}

/** 画像 URL とオプションに対応する CSS 変数を返す。 */
export function tiledBackgroundVars(imageUrl: string, options: TiledBackgroundOptions = {}): CssVars {
  const vars: CssVars = { "--lui-tile-image": `url("${escapeCssString(imageUrl)}")` };
  if (options.repeat !== undefined) vars["--lui-tile-repeat"] = options.repeat;
  if (options.size !== undefined) vars["--lui-tile-size"] = options.size;
  if (options.attachment !== undefined) vars["--lui-tile-attachment"] = options.attachment;
  return vars;
}

/** 要素に背景画像のタイル表示を適用する。 */
export function applyTiledBackground(
  el: HTMLElement,
  imageUrl: string,
  options?: TiledBackgroundOptions,
): void {
  el.classList.add(tiledBackgroundClass);
  applyCssVars(el, tiledBackgroundVars(imageUrl, options));
}
