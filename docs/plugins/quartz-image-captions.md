# quartz-image-captions

画像キャプション。画像のMarkdown変換後、内部リンク変換前に配置する。幅指定・リンク・キャプションを確認する。

- 由来　独自開発
- 集約元　[hyodoarch/quartz-image-captions の取り込み時点](https://github.com/hyodoarch/quartz-image-captions/tree/4b80a1b4244f313494dd9a238176e0b5c56f9d6f)
- [ソースとREADME](../../plugins/quartz-image-captions/) ・ [ライセンス](../../plugins/quartz-image-captions/LICENSE)
- [テスト](../../plugins/quartz-image-captions/test/) ・ [共通の検証手順](../testing.md)

## 取得設定

```yaml
plugins:
  - source:
      repo: github:hyodoarch/Quartz5Plugins
      subdir: plugins/quartz-image-captions
      name: quartz-image-captions
    enabled: true
    order: 45
```

v0.2.1 では GFM 30、OFM 40、画像キャプション45、リンク処理60の順を推奨する。旧設定で35を明示している場合は45へ更新する。既存の options は維持する。

画像と説明だけの段落は figure に変換し、埋め込みのクラス・データ属性・寸法を保持する。本文に混在する画像はインラインのままリンク付き別名を復元する。既存の figure には重ねて変換しない。

[設計](../../plugins/quartz-image-captions/DESIGN_NOTES.md) ・ [実装記録](../../plugins/quartz-image-captions/REVIEW_FIXES.md) ・ [更新と検査](../../plugins/quartz-image-captions/NEXT_STEPS.md)
