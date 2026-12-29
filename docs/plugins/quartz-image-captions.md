# quartz-image-captions

画像キャプション。画像のMarkdown変換後、内部リンク変換前に配置する。幅指定・リンク・キャプションを確認する。

- 由来　独自開発
- 集約元　[hyodoarch/quartz-image-captions の取り込み時点](https://github.com/hyodoarch/quartz-image-captions/tree/4b80a1b4244f313494dd9a238176e0b5c56f9d6f)
- [ソースと従来のREADME](../../plugins/quartz-image-captions/) ・ [ライセンス](../../plugins/quartz-image-captions/LICENSE)
- [テスト](../../plugins/quartz-image-captions/test/) ・ [共通の検証手順](../testing.md)

## 取得設定

```yaml
plugins:
  - source:
      repo: github:hyodoarch/Quartz5Plugins
      subdir: plugins/quartz-image-captions
      name: quartz-image-captions
    enabled: true
```

取得元の最小例。options、layout、order はサイトの構成に合わせる。旧READMEの個別リポジトリ向け導入例は旧版を対象とする。
