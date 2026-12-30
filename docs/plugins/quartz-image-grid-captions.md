# quartz-image-grid-captions

画像グリッド。グリッドの画像パス、行高・キャプション・拡大表示を確認する。

- 由来　独自開発
- 集約元　[quartz-image-grid-captions の取り込み時点](https://github.com/hyodoarch/Quartz5Plugins/tree/f28e6c97f6d4c545f4a6fd221ac32b086393af70)
- [ソースとREADME](../../plugins/quartz-image-grid-captions/) ・ [ライセンス](../../plugins/quartz-image-grid-captions/LICENSE)
- [テスト](../../plugins/quartz-image-grid-captions/test/) ・ [共通の検証手順](../testing.md)

## 取得設定

```yaml
plugins:
  - source:
      repo: github:hyodoarch/Quartz5Plugins
      subdir: plugins/quartz-image-grid-captions
      name: quartz-image-grid-captions
    enabled: true
    order: 70
```

旧リポジトリから移行する場合は既存の項目の `source` を置き換え、サイト固有の設定を維持する。[取得と検査の手順](../../README.md#使い方) に沿って、ロックファイルの取得先とコミットを確認する。
