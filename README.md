# legacy_ui

CSS で懐かしい Web 表現を提供するライブラリです。サンプルは `example/` にあります。

## 開発

```sh
pnpm install
pnpm test       # 単体テスト
pnpm lint
pnpm typecheck
pnpm build
```

## Visual Regression Testing

`pnpm test:vrt` は `example/*.html` を Chromium で描画し、`tests/__screenshots__/` に commit された基準画像と比較します。新しいサンプル HTML を追加すると VRT の対象になります。アニメーションはスクリーンショット撮影時に停止します。

画像は OS、フォント、ブラウザの違いに影響されるため、基準画像の生成と CI での比較には同じ Playwright Docker イメージ (`v1.64.1-noble`) の `linux/arm64` 版を使います。CI の VRT ジョブは ARM64 ランナーで実行します。ローカルで確認・更新するときは次を実行してください。

```sh
pnpm test:vrt:docker         # 基準画像と比較
pnpm test:vrt:docker:update  # 意図した見た目の変更を基準画像に反映
```

更新後は `tests/__screenshots__/` の画像を目で確認して commit してください。テスト名やサンプル名を変更・削除した場合、古い基準画像は手動で削除してください。失敗時の実画像と差分画像は `tests/.vitest/attachments/` に出力されます。

Docker を使わずに `pnpm test:vrt` を実行する場合は、先に `pnpm exec playwright install chromium` でブラウザを入れてください。macOS などで生成された基準画像は CI の Linux 用画像とは別になるため、commit する基準画像は Docker で更新してください。

`example/screenshots/` はサンプル掲載用の画像です。VRT の基準画像とは別に管理します。
