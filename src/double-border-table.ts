import { applyCssVars, type CssVars } from "./css-vars";

export const doubleBorderTableClass = "lui-double-table";

export interface DoubleBorderTableOptions {
  /** 外枠の色。 */
  borderColor?: string;
  /** 外枠の太さ(px)。 */
  borderWidth?: number;
  /** セルの枠線の色。 */
  innerBorderColor?: string;
  /** セルの枠線の太さ(px)。 */
  innerBorderWidth?: number;
  /** 外枠とセルの間隔(px)。 */
  spacing?: number;
}

/** 指定されたオプションに対応する CSS 変数を返す。省略した項目は CSS の既定になる。 */
export function doubleBorderTableVars(options: DoubleBorderTableOptions = {}): CssVars {
  const vars: CssVars = {};
  if (options.borderColor !== undefined) vars["--lui-table-border-color"] = options.borderColor;
  if (options.borderWidth !== undefined) vars["--lui-table-border-width"] = `${options.borderWidth}px`;
  if (options.innerBorderColor !== undefined) vars["--lui-table-inner-color"] = options.innerBorderColor;
  if (options.innerBorderWidth !== undefined) vars["--lui-table-inner-width"] = `${options.innerBorderWidth}px`;
  if (options.spacing !== undefined) vars["--lui-table-spacing"] = `${options.spacing}px`;
  return vars;
}

/** 二重線に見える枠線を持つ table 要素を生成する。 */
export function createDoubleBorderTable(
  rows: string[][],
  options?: DoubleBorderTableOptions,
): HTMLTableElement {
  const table = document.createElement("table");
  table.className = doubleBorderTableClass;
  applyCssVars(table, doubleBorderTableVars(options));
  const tbody = document.createElement("tbody");
  for (const row of rows) {
    const tr = document.createElement("tr");
    for (const text of row) {
      const td = document.createElement("td");
      td.textContent = text;
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  return table;
}
