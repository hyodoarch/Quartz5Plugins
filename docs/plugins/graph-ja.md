# graph-ja

日本語のグラフ。PC・モバイルの選択、URLの日本語、ローカルファイルを確認する。オフライン生成では body.dataset.slug を読み、Quartzのリンク変換を使う。

- 由来　[quartz-community/graph](https://github.com/quartz-community/graph)
- 集約元　[hyodoarch/graph-ja の取り込み時点](https://github.com/hyodoarch/graph-ja/tree/98becbb7965d7e4ecc93ad58ea0296de8fc41ae9)
- [ソースと従来のREADME](../../plugins/graph-ja/) ・ [ライセンス](../../plugins/graph-ja/LICENSE)
- [テスト](../../plugins/graph-ja/test/) ・ [共通の検証手順](../testing.md)

## 取得設定

```yaml
plugins:
  - source:
      repo: github:hyodoarch/Quartz5Plugins
      subdir: plugins/graph-ja
      name: graph-ja
    enabled: true
```

取得元の最小例。options、layout、order はサイトの構成に合わせる。旧READMEの個別リポジトリ向け導入例は旧版を対象とする。
