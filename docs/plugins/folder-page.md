# folder-page

フォルダー一覧。副題・下位フォルダーの掲載条件、件数、日付順、転送ページの混入を確認する。

- 由来　[quartz-community/folder-page](https://github.com/quartz-community/folder-page)
- 集約元　[hyodoarch/folder-page の取り込み時点](https://github.com/hyodoarch/folder-page/tree/a8d4dc6b2d68c449c93b5489394d432ffddbc60d)
- [ソースと従来のREADME](../../plugins/folder-page/) ・ [ライセンス](../../plugins/folder-page/LICENSE)
- [テスト](../../plugins/folder-page/test/) ・ [共通の検証手順](../testing.md)

## 取得設定

```yaml
plugins:
  - source:
      repo: github:hyodoarch/Quartz5Plugins
      subdir: plugins/folder-page
      name: folder-page
    enabled: true
```

取得元の最小例。options、layout、order はサイトの構成に合わせる。旧READMEの個別リポジトリ向け導入例は旧版を対象とする。
