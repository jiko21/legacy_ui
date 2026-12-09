# legacy_ui

90年代のホームページ風 UI を再現する CSS／JavaScript ライブラリです。

[日本語ガイドとサンプル](https://jiko21.github.io/legacy_ui/) · [npm](https://www.npmjs.com/package/@jiko21/legacy_ui)

## インストール

```sh
npm install @jiko21/legacy_ui
```

```js
import "@jiko21/legacy_ui/style.css";
```

## CDN から使う

ビルド環境がなくても、HTML に書くだけで使えます。バージョンは固定することをおすすめします。

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jiko21/legacy_ui@0.1.2/dist/style.css" />

<script type="module">
  import { createRainbowText } from "https://cdn.jsdelivr.net/npm/@jiko21/legacy_ui@0.1.2/dist/index.js";
  document.body.append(createRainbowText("ようこそ！"));
</script>
```

## 開発

ローカルでガイドを見るには `pnpm example`、Pages 用の静的ファイルを生成するには `pnpm build:docs` を実行します。ガイドは `main` の更新でデプロイされます。

## リリース手順

1. `package.json` の `version` と `src/index.ts` の `version` を同じ値に更新し、PR を `main` に merge します。README と `index.html` の CDN の例にあるバージョンも更新します。
2. `package.json` のバージョンに一致する `v<version>` タグを push します。
3. GitHub Actions の `Publish` が、GitHub の environment `npm` の承認を待ちます。承認すると、`npm stage publish` で npm にステージされます。provenance も付きます。
4. npmjs.com の Staged Packages で、ステージされた版を 2FA 付きで承認すると公開されます。

公開には npm の Trusted Publishing（OIDC）を使っており、npm のトークンは持っていません。
