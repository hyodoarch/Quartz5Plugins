# quartz-auto-link-card-enhanced

リンクカード。cardlink ブロックをコード着色より前に処理する。外部画像を読めない場合もリンクが残ること。

- 由来　独自開発
- 集約元　[quartz-auto-link-card-enhanced の取り込み時点](https://github.com/hyodoarch/Quartz5Plugins/tree/5160936f149f77785cfb9568f1b3574fb11e8147)
- [ソースとREADME](../../plugins/quartz-auto-link-card-enhanced/) ・ [ライセンス](../../plugins/quartz-auto-link-card-enhanced/LICENSE)
- [テスト](../../plugins/quartz-auto-link-card-enhanced/test/) ・ [共通の検証手順](../testing.md)

## 取得設定

```yaml
plugins:
  - source:
      repo: github:hyodoarch/Quartz5Plugins
      subdir: plugins/quartz-auto-link-card-enhanced
      name: quartz-auto-link-card-enhanced
    enabled: true
    order: 15
```

旧リポジトリから移行する場合は既存の項目の `source` を置き換え、サイト固有の設定を維持する。[取得と検査の手順](../../README.md#使い方) に沿って、ロックファイルの取得先とコミットを確認する。
