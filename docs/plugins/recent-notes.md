# recent-notes

最近のノート。公開日優先の順序と除外関数、複数配置、404からの遷移を確認する。

- 由来　[quartz-community/recent-notes](https://github.com/quartz-community/recent-notes)
- 集約元　[hyodoarch/recent-notes の取り込み時点](https://github.com/hyodoarch/recent-notes/tree/66551c67927bd16ec2f205bd75b72c2eae5335ca)
- [ソースと従来のREADME](../../plugins/recent-notes/) ・ [ライセンス](../../plugins/recent-notes/LICENSE)
- [テスト](../../plugins/recent-notes/test/) ・ [共通の検証手順](../testing.md)

## 取得設定

```yaml
plugins:
  - source:
      repo: github:hyodoarch/Quartz5Plugins
      subdir: plugins/recent-notes
      name: recent-notes
    enabled: true
```

取得元の最小例。options、layout、order はサイトの構成に合わせる。旧READMEの個別リポジトリ向け導入例は旧版を対象とする。
