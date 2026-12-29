# tag-page

タグ別一覧。先に生成された公開の仮想ページ（Excalidraw など）もタグの集計対象。非掲載ページのタグは除外し、既存のタグページは重複生成しない。副題・階層タグ・件数を確認し、記事のURLが一覧と一致すること。

- 由来　[quartz-community/tag-page](https://github.com/quartz-community/tag-page)
- 集約元　[hyodoarch/tag-page の取り込み時点](https://github.com/hyodoarch/tag-page/tree/c8785b56709abbc1a42d96c662ac1bef3eac4c4d)
- [ソースと従来のREADME](../../plugins/tag-page/) ・ [ライセンス](../../plugins/tag-page/LICENSE)
- [テスト](../../plugins/tag-page/test/) ・ [共通の検証手順](../testing.md)

## 取得設定

```yaml
plugins:
  - source:
      repo: github:hyodoarch/Quartz5Plugins
      subdir: plugins/tag-page
      name: tag-page
    enabled: true
```

取得元の最小例。options、layout、order はサイトの構成に合わせる。旧READMEの個別リポジトリ向け導入例は旧版を対象とする。
