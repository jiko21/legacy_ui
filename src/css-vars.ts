/** CSS カスタムプロパティ(--lui-*)の集まり。 */
export type CssVars = Record<string, string>;

/** 要素に CSS カスタムプロパティを設定する。 */
export function applyCssVars(el: HTMLElement, vars: CssVars): void {
  for (const [name, value] of Object.entries(vars)) {
    el.style.setProperty(name, value);
  }
}
