# legacy_ui

90年代のホームページ風 UI を再現する CSS／JavaScript ライブラリです。

[日本語ガイドとサンプル](https://jiko21.github.io/legacy_ui/) · [GitHub Packages](https://github.com/jiko21/legacy_ui/packages)

プロジェクトの `.npmrc` に以下を追加し、環境変数 `NODE_AUTH_TOKEN` に `read:packages` 権限のある GitHub の個人アクセストークン（classic）を設定します。

```ini
@jiko21:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

```sh
npm install @jiko21/legacy_ui
```

```js
import "@jiko21/legacy_ui/style.css";
```

ローカルでガイドを見るには `pnpm example`、Pages 用の静的ファイルを生成するには `pnpm build:docs` を実行します。ガイドは `main` の更新でデプロイされます。パッケージは `package.json` のバージョンに一致する `v<version>` タグをプッシュすると公開されます。バージョン更新時は `src/index.ts` の `version` も更新してください。
