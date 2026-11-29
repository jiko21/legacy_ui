import { describe, expect, test } from "vitest";
import { archPath, archTextSvg } from "./arch-text";

describe("archPath", () => {
  test("左下から右下へ半楕円を描く", () => {
    expect(archPath(200, 80)).toBe("M 0 80 A 100 80 0 0 1 200 80");
  });
});

describe("archTextSvg", () => {
  test("textPath が path の id を参照する", () => {
    const svg = archTextSvg("Hello", { id: "a1" });
    expect(svg).toContain('<path id="a1"');
    expect(svg).toContain('href="#a1"');
    expect(svg).toContain(">Hello</textPath>");
  });

  test("text と属性値を XML エスケープする", () => {
    const svg = archTextSvg("<b>&\"'", { color: '"><x', id: 'a"b' });
    expect(svg).toContain("&lt;b&gt;&amp;&quot;&apos;");
    expect(svg).not.toContain("<b>");
    expect(svg).toContain('fill="&quot;&gt;&lt;x"');
    expect(svg).toContain('id="a&quot;b"');
  });

  test("オプションが反映され、未指定は既定値になる", () => {
    const svg = archTextSvg("x", { width: 400, fontSize: 20, color: "red" });
    expect(svg).toContain('width="400"');
    expect(svg).toContain('font-size="20"');
    expect(svg).toContain('fill="red"');
    expect(svg).toContain('id="arch-text-path"');
    expect(archTextSvg("x", { color: undefined })).toContain(
      'fill="currentColor"',
    );
  });
});
