# Changelog

このファイルには、`graph-ja` で行った主な変更を記録します。

`graph-ja` は [quartz-community/graph](https://github.com/quartz-community/graph) をフォークし、日本語を含むノート名・slug の扱いと、モバイル環境での Graph 描画を改善したものです。

## [Unreleased]

### Fixed

- 日本語を含む URL / slug を `decodeURIComponent()` と `simplifySlug()` で正規化し、日本語ファイル名のノート間リンクを正しく認識するよう修正
- Graph データ内のノート slug、内部リンク先 slug、現在表示中のノート slug、訪問済みノート slug の扱いを統一
- モバイル環境で、Graph の表示領域や幅が確定する前に描画される問題を修正
- ページ遷移や再描画の途中で古い Graph 描画処理が残る問題を抑制

### Changed

- Graph のノードラベルに日本語向けフォントを指定
- ノードのマウスオーバー判定範囲を拡大
- ノードラベルがポインターイベントを奪わないよう調整
- 高 DPI 環境でのラベル描画解像度を調整
- `IntersectionObserver` と `ResizeObserver` を使用し、表示可能になった Graph を描画するよう改善

### Source

主な変更ファイル：

```text
src/components/scripts/graph.inline.ts
```

`dist/` 以下の JavaScript と source map は、ソース変更後のビルドによって生成されたファイルです。

## Fork history

### 2026-07-20

- モバイル環境での Graph 描画を安定化

### 2026-07-18

- 日本語を含む Graph リンクとノードラベル表示を修正
- 日本語 slug の正規化処理を追加
- ノードの hover 判定範囲を改善

## Original plugin

Original repository:

[quartz-community/graph](https://github.com/quartz-community/graph)

元の Graph プラグインの機能・設計・ライセンスは、オリジナルの `quartz-community/graph` に基づいています。
