# article-title

タイトルと副題。副題なしで空の段落が出ない。記事見出しとブラウザーのタイトルは別に扱う。

- 由来　[quartz-community/article-title](https://github.com/quartz-community/article-title)
- 集約元　[hyodoarch/article-title の取り込み時点](https://github.com/hyodoarch/article-title/tree/b8e624f9c186b01fe4e97dd8ba49f342aeca05bb)
- [ソースと従来のREADME](../../plugins/article-title/) ・ [ライセンス](../../plugins/article-title/LICENSE)
- [テスト](../../plugins/article-title/test/) ・ [共通の検証手順](../testing.md)

## 取得設定

```yaml
plugins:
  - source:
      repo: github:hyodoarch/Quartz5Plugins
      subdir: plugins/article-title
      name: article-title
    enabled: true
```

取得元の最小例。options、layout、order はサイトの構成に合わせる。旧READMEの個別リポジトリ向け導入例は旧版を対象とする。
