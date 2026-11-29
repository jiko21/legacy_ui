export type TiledBackgroundRepeat = "repeat" | "repeat-x" | "repeat-y" | "space" | "round";

export interface TiledBackgroundOptions {
  /** background-repeat の値。既定は "repeat"。 */
  repeat?: TiledBackgroundRepeat;
  /** background-size の値(例: "32px 32px")。 */
  size?: string;
  /** background-attachment の値。 */
  attachment?: "scroll" | "fixed" | "local";
}

export interface TiledBackgroundStyle {
  "background-image": string;
  "background-repeat": TiledBackgroundRepeat;
  "background-size"?: string;
  "background-attachment"?: "scroll" | "fixed" | "local";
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

export function tiledBackgroundStyle(
  imageUrl: string,
  options: TiledBackgroundOptions = {},
): TiledBackgroundStyle {
  const style: TiledBackgroundStyle = {
    "background-image": `url("${escapeCssString(imageUrl)}")`,
    "background-repeat": options.repeat ?? "repeat",
  };
  if (options.size !== undefined) style["background-size"] = options.size;
  if (options.attachment !== undefined) style["background-attachment"] = options.attachment;
  return style;
}

export function applyTiledBackground(
  el: HTMLElement,
  imageUrl: string,
  options?: TiledBackgroundOptions,
): void {
  for (const [prop, value] of Object.entries(tiledBackgroundStyle(imageUrl, options))) {
    el.style.setProperty(prop, value);
  }
}
