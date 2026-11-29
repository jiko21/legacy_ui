export const DEFAULT_MARQUEE_NAME = "legacy-ui-marquee";

export type MarqueeOptions = {
  /** 1周にかかる秒数。既定は 10 */
  duration?: number;
  /** keyframes 名。既定は DEFAULT_MARQUEE_NAME */
  name?: string;
  /** true なら prefers-reduced-motion: reduce のとき動かさない */
  respectReducedMotion?: boolean;
};

/** 右から左へ流れる keyframes の CSS 文字列を返す。 */
export function marqueeKeyframes(name: string = DEFAULT_MARQUEE_NAME): string {
  return `@keyframes ${name} { from { transform: translateX(0); } to { transform: translateX(-100%); } }`;
}

/** 流れる要素に当てる CSS プロパティ（キャメルケース）を返す。 */
export function marqueeStyle(
  options: MarqueeOptions = {},
): Record<string, string> {
  const { duration = 10, name = DEFAULT_MARQUEE_NAME } = options;
  return {
    display: "inline-block",
    whiteSpace: "nowrap",
    // 左に 100% の余白を足し、コンテナ右端から流れ始めるようにする
    paddingLeft: "100%",
    animation: `${name} ${duration}s linear infinite`,
  };
}

/** prefers-reduced-motion 時に animation を止める CSS 文字列を返す。 */
export function marqueeReducedMotionCss(selector: string): string {
  return `@media (prefers-reduced-motion: reduce) { ${selector} { animation: none; padding-left: 0; } }`;
}

const STYLE_ATTR = "data-legacy-ui-marquee";

function injectStyle(name: string, reducedMotion: boolean): void {
  const key = `${name}${reducedMotion ? ":rm" : ""}`;
  const exists = Array.from(
    document.head.querySelectorAll(`style[${STYLE_ATTR}]`),
  ).some((el) => el.getAttribute(STYLE_ATTR) === key);
  if (exists) return;
  const style = document.createElement("style");
  style.setAttribute(STYLE_ATTR, key);
  style.textContent =
    marqueeKeyframes(name) +
    (reducedMotion ? marqueeReducedMotionCss(`.${name}-text`) : "");
  document.head.appendChild(style);
}

/** 文字が右から左へ流れ続ける要素を作る。keyframes は重複注入しない。 */
export function createMarquee(
  text: string,
  options: MarqueeOptions = {},
): HTMLElement {
  const name = options.name ?? DEFAULT_MARQUEE_NAME;
  const reduced = options.respectReducedMotion ?? false;
  injectStyle(name, reduced);

  const container = document.createElement("div");
  container.style.overflow = "hidden";
  container.style.whiteSpace = "nowrap";

  const inner = document.createElement("span");
  inner.className = `${name}-text`;
  Object.assign(inner.style, marqueeStyle(options));
  inner.textContent = text;
  container.appendChild(inner);
  return container;
}
