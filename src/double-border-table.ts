export interface DoubleBorderTableOptions {
  /** 枠線の色。既定は "#000" */
  borderColor?: string;
  /** 枠線の太さ(px)。double が見えるよう 3 未満は 3 に切り上げる。既定は 3 */
  borderWidth?: number;
}

export const MIN_DOUBLE_BORDER_WIDTH = 3;

function resolveBorder(options: DoubleBorderTableOptions = {}): string {
  const color = options.borderColor ?? "#000";
  const width = Math.max(options.borderWidth ?? MIN_DOUBLE_BORDER_WIDTH, MIN_DOUBLE_BORDER_WIDTH);
  return `${width}px double ${color}`;
}

/** 二重線の枠線を持つテーブル用の CSS プロパティを返す純関数 */
export function doubleBorderTableStyle(
  options?: DoubleBorderTableOptions,
): Record<string, string> {
  return {
    border: resolveBorder(options),
    "border-collapse": "collapse",
  };
}

/** 二重線の枠線を持つ table 要素を生成する */
export function createDoubleBorderTable(
  rows: string[][],
  options?: DoubleBorderTableOptions,
): HTMLTableElement {
  const table = document.createElement("table");
  for (const [name, value] of Object.entries(doubleBorderTableStyle(options))) {
    table.style.setProperty(name, value);
  }
  const border = resolveBorder(options);
  const tbody = document.createElement("tbody");
  for (const row of rows) {
    const tr = document.createElement("tr");
    for (const text of row) {
      const td = document.createElement("td");
      td.textContent = text;
      td.style.border = border;
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  return table;
}
