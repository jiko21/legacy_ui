export interface ArchTextOptions {
  /** SVG の幅(px)。既定 300 */
  width?: number;
  /** アーチの高さ(px)。既定 100 */
  height?: number;
  /** フォントサイズ(px)。既定 32 */
  fontSize?: number;
  /** 文字色。既定 "currentColor" */
  color?: string;
  /** textPath が参照する path の id。同一ページに複数置くときの衝突回避用。既定 "arch-text-path" */
  id?: string;
}

const SVG_NS = "http://www.w3.org/2000/svg";

const DEFAULTS = {
  width: 300,
  height: 100,
  fontSize: 32,
  color: "currentColor",
  id: "arch-text-path",
};

const num = (n: number): string => String(Math.round(n * 100) / 100);

const escapeXml = (s: string): string =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

/**
 * 左下から右下へ上に凸の半楕円を描く SVG path の d 文字列を返す。
 * 座標は (0, height) から (width, height)、頂点は y = 0。
 */
export function archPath(width: number, height: number): string {
  return `M 0 ${num(height)} A ${num(width / 2)} ${num(height)} 0 0 1 ${num(width)} ${num(height)}`;
}

function resolve(options: ArchTextOptions = {}) {
  const defined = Object.fromEntries(
    Object.entries(options).filter(([, v]) => v !== undefined),
  ) as ArchTextOptions;
  const o = { ...DEFAULTS, ...defined };
  const margin = o.fontSize * 1.2;
  return { ...o, margin, totalHeight: o.height + margin };
}

/** アーチ状の文字を描く SVG マークアップ文字列を返す。text と各属性値はエスケープされる。 */
export function archTextSvg(text: string, options?: ArchTextOptions): string {
  const o = resolve(options);
  const id = escapeXml(o.id);
  return (
    `<svg xmlns="${SVG_NS}" width="${num(o.width)}" height="${num(o.totalHeight)}" ` +
    `viewBox="0 0 ${num(o.width)} ${num(o.totalHeight)}">` +
    `<defs><path id="${id}" d="${archPath(o.width, o.height)}" transform="translate(0 ${num(o.margin)})"/></defs>` +
    `<text font-size="${num(o.fontSize)}" fill="${escapeXml(o.color)}" text-anchor="middle">` +
    `<textPath href="#${id}" startOffset="50%">${escapeXml(text)}</textPath>` +
    `</text></svg>`
  );
}

/** アーチ状の文字を描く SVG 要素を生成する(DOM が必要)。 */
export function createArchText(
  text: string,
  options?: ArchTextOptions,
): SVGSVGElement {
  const o = resolve(options);
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("width", num(o.width));
  svg.setAttribute("height", num(o.totalHeight));
  svg.setAttribute("viewBox", `0 0 ${num(o.width)} ${num(o.totalHeight)}`);

  const defs = document.createElementNS(SVG_NS, "defs");
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("id", o.id);
  path.setAttribute("d", archPath(o.width, o.height));
  path.setAttribute("transform", `translate(0 ${num(o.margin)})`);
  defs.appendChild(path);

  const t = document.createElementNS(SVG_NS, "text");
  t.setAttribute("font-size", num(o.fontSize));
  t.setAttribute("fill", o.color);
  t.setAttribute("text-anchor", "middle");
  const tp = document.createElementNS(SVG_NS, "textPath");
  tp.setAttribute("href", `#${o.id}`);
  tp.setAttribute("startOffset", "50%");
  tp.textContent = text;
  t.appendChild(tp);

  svg.append(defs, t);
  return svg;
}
