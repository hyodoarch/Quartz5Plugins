# Quartz5Plugins

Quartz 5 で日本語のノート、画像、図、記事一覧を表示するためのプラグイン集です。各行の名前から個別の導入例と検査項目を開けます。

| 名前 | 用途 | 実装 |
| --- | --- | --- |
| [article-title](docs/plugins/article-title.md) | タイトルと副題 | [ソース](plugins/article-title/) |
| [folder-page](docs/plugins/folder-page.md) | フォルダー一覧 | [ソース](plugins/folder-page/) |
| [tag-page](docs/plugins/tag-page.md) | タグ別一覧 | [ソース](plugins/tag-page/) |
| [recent-notes](docs/plugins/recent-notes.md) | 最近のノート | [ソース](plugins/recent-notes/) |
| [graph-ja](docs/plugins/graph-ja.md) | 日本語のグラフ | [ソース](plugins/graph-ja/) |
| [quartz-advanced-canvas-pages](docs/plugins/quartz-advanced-canvas-pages.md) | Advanced Canvas | [ソース](plugins/quartz-advanced-canvas-pages/) |
| [quartz-image-captions](docs/plugins/quartz-image-captions.md) | 画像キャプション | [ソース](plugins/quartz-image-captions/) |
| [quartz-image-grid-captions](docs/plugins/quartz-image-grid-captions.md) | 画像グリッド | [ソース](plugins/quartz-image-grid-captions/) |
| [quartz-auto-link-card-enhanced](docs/plugins/quartz-auto-link-card-enhanced.md) | リンクカード | [ソース](plugins/quartz-auto-link-card-enhanced/) |

## 使い方

1. 使うプラグインの設定例をサイトの quartz.config.yaml の plugins に追加します。同じ機能を持つ既存項目は source を置き換え、表示位置やオプションを残します。
2. Quartz 5.6.0 では `npx quartz plugin install --from-config --dry-run` で対象を確認後、`npx quartz plugin install --from-config` を実行します。不要な項目も削除されるため差分を確認してください。
3. 取得したコミットを quartz.lock.json で確認し、設定と一緒に保存します。再現用の環境では `npx quartz plugin install` を使います。

[資料一覧](docs/README.md) ・ [開発と履歴](docs/development.md) ・ [検査手順](docs/testing.md) ・ [引き継ぎ](docs/handoff.md)

各ディレクトリの LICENSE がそのプラグインに適用されます。上流および旧版の表示を保持しています。
