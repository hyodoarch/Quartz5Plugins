# graph-ja

A fork of [quartz-community/graph](https://github.com/quartz-community/graph) for Quartz 5, with improved support for Japanese page slugs and mobile graph rendering.

Quartz 5 のコミュニティプラグイン [quartz-community/graph](https://github.com/quartz-community/graph) を、日本語環境で使用するためにフォークしたものです。

## graph-ja について

元の `quartz-community/graph` では、日本語ファイル名のノートを含む環境で、Graph 内部の slug が一致せず、ノート間のリンク関係が正しく認識されない場合があります。

`graph-ja` では、主に次の点を変更しています。

- 日本語を含む `slug` をデコード・正規化し、ノート間のリンクを正しく認識
- グラフのノード名に日本語向けフォントを指定
- ノードのマウスオーバー判定範囲を拡大
- モバイル環境でのグラフ描画を安定化

なお、「グラフビュー」という日本語表記や、ノード間距離・文字サイズなどの設定機能は、元のコミュニティ版 `graph` にも備わっています。

## Installation

### 1. quartz.config.yaml を変更

`quartz.config.yaml` の Graph の参照先を変更します。

変更前：

```yaml
- source: github:quartz-community/graph
  enabled: true
```

変更後：

```yaml
- source: github:hyodoarch/graph-ja
  enabled: true
```

### 2. 元の graph を削除

すでに `quartz-community/graph` をインストールしている場合は、Quartz のルートフォルダで削除対象を確認します。

```bash
npx quartz plugin prune --dry-run
```

`graph` が削除対象として表示されることを確認したら、

```bash
npx quartz plugin prune
```

を実行します。

### 3. graph-ja をインストール

```bash
npx quartz plugin install --from-config --latest
```

### 4. インストール状態を確認

```bash
npx quartz plugin list
```

`graph` がなく、`graph-ja` が表示されていることを確認します。

### 5. ローカルで確認

```bash
npx quartz build --serve
```

ブラウザで

```text
http://localhost:8080
```

を開き、日本語ファイル名のノートがグラフ上で正しく接続され、ノード名が日本語で表示されることを確認します。

> [!NOTE]
> `graph-ja` を desktop 用と mobile 用に分けて同じ設定ファイル内に2回記述している場合、初回の `install --from-config` で同じリポジトリを2回インストールしようとして、2件目に `already exists` と表示されることがあります。
>
> 1件目のインストールが成功していれば、`npx quartz plugin list` で `graph-ja` が登録されていることを確認してください。

## Configuration

Graph の設定項目は、基本的に元の `quartz-community/graph` と同じです。

例：

```yaml
- source: github:hyodoarch/graph-ja
  enabled: true
  options:
    localGraph:
      drag: true
      zoom: true
      depth: 2
      scale: 1.1
      repelForce: 0.8
      centerForce: 0.3
      linkDistance: 45
      fontSize: 0.8
      opacityScale: 1
      removeTags: []
      showTags: true
      focusOnHover: false
      enableRadial: false
    globalGraph:
      drag: true
      zoom: true
      depth: -1
      scale: 0.9
      repelForce: 0.5
      centerForce: 0.3
      linkDistance: 30
      fontSize: 0.5
      opacityScale: 1
      removeTags: []
      showTags: true
      focusOnHover: true
      enableRadial: true
  layout:
    position: right
    priority: 10
    display: desktop-only
```

主な設定項目：

| 項目 | 内容 |
| --- | --- |
| `depth` | 表示するリンク階層 |
| `scale` | グラフ全体の表示倍率 |
| `repelForce` | ノード同士の反発力 |
| `centerForce` | 中心方向への力 |
| `linkDistance` | 接続されたノード間の距離 |
| `fontSize` | ノード名の文字サイズ |
| `opacityScale` | ズーム時の文字表示に関係する倍率 |
| `showTags` | タグをノードとして表示 |
| `focusOnHover` | マウスオーバー時に関連ノードを強調 |
| `enableRadial` | radial force を使用 |

## Changes from upstream

`graph-ja` で実質的に変更している主なソースファイルは、

```text
src/components/scripts/graph.inline.ts
```

です。

主な変更内容：

1. 日本語を含む URL / slug のデコード
2. `normalizeSlug()` による slug の正規化
3. 日本語向けフォントの指定
4. ノードの hover 判定範囲の拡大
5. mobile / desktop レイアウトでの描画タイミングの改善

`dist/` 以下のファイルは、ソース変更後のビルドによって生成されたファイルです。

## Original plugin

このリポジトリは、Quartz Community の Graph プラグインを fork したものです。

Original repository:

[quartz-community/graph](https://github.com/quartz-community/graph)

`graph-ja` は Quartz Community の公式・first-party plugin ではありません。

元の Graph プラグインの機能・設計・ライセンスは、原則としてオリジナルの `quartz-community/graph` に基づいています。

## License

MIT
