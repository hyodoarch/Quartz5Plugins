# Quartz Advanced Canvas Pages

Quartz Community の [`canvas-page`](https://github.com/quartz-community/canvas-page) をフォークし、Obsidian の **Advanced Canvas** で追加される表示設定の一部を Quartz v5 上でも再現できるようにした個人フォークです。

> This is an unofficial personal fork of `quartz-community/canvas-page`, focused on reproducing selected Advanced Canvas styles in Quartz v5.

このリポジトリは Quartz Community 公式版ではありません。Advanced Canvas の完全互換を目的としたものでもなく、主に自分が使用している機能を中心に実装しています。

## この fork について

元の `canvas-page` は、JSON Canvas (`.canvas`) を Quartz 上で表示する page type plugin です。

この fork ではその機能をベースに、Advanced Canvas が `.canvas` ファイル内の `styleAttributes` に保存する情報の一部を読み取り、Quartz 側の表示へ反映する処理を追加しています。

また、Advanced Canvas 対応とは別に、Obsidian と Quartz の見た目の差を小さくするため、ノード、グループ、エッジ、Canvas の初期表示なども調整しています。

## 主な変更点

### Group

- グループラベルを枠外ではなく枠内に表示
- グループラベルを左上に配置
- グループラベルの文字サイズを `1.5rem`、太字に設定
- グループの色を薄く背景へ反映
- `styleAttributes.border` を読み取るように変更
- `invisible` 指定時は枠線・背景・影を非表示
- デフォルトのグレーをノード側のグレーに近づけるよう調整

### Node

- テキストノードの文字サイズを `1rem` に設定
- テキストノードを上下左右中央揃えに変更
- ノード色を薄く背景へ反映
- Advanced Canvas の `styleAttributes.border` に対応
  - `solid`
  - `dashed`
  - `dotted`
  - `invisible`
- `invisible` 指定時は枠線・背景・影を非表示
- 画像ノードでは画像がノード枠内にずれず収まるよう表示を調整

### Edge

- エッジを三次ベジェ曲線で描画し、Obsidian Canvas と元の `canvas-page` の中間程度になるよう曲率を調整
- Advanced Canvas の `styleAttributes.path` に対応
  - `dotted`
  - `short-dashed`
  - `long-dashed`
- `styleAttributes.path` が未指定または `null` の場合は実線
- エッジラベルの背景サイズを固定値ではなく、実際の SVG テキストサイズから自動計算
- Web フォント読み込み後にもラベル背景サイズを再計算
- エッジラベル背景を不透明にし、背後のエッジが透けないよう変更
- エッジラベル背景に薄い枠線を追加
- エッジラベルの文字サイズを `1rem` に設定

### Canvas view / interaction

- 初期表示は Canvas 全体の高さではなく **横幅を基準**にフィット
- 初期ズームは横幅に対して約 90% とし、最大 `1` に制限
- Canvas の上端を表示開始位置に固定 (`panY = 0`)
- `ResizeObserver` により、画面幅変更時やモバイル表示時に初期ズームを再計算
- マウスホイール、ドラッグ、ピンチ操作によるズーム／パンに対応
- 埋め込み Canvas の右上ボタンは、元の Canvas 個別ページを開くリンクとして動作

## Advanced Canvas 対応状況

この fork で現在解釈している主な追加属性は次のとおりです。

| 対象 | `.canvas` 内の属性 | 対応値 |
| --- | --- | --- |
| Node / Group | `styleAttributes.border` | `solid`, `dashed`, `dotted`, `invisible` |
| Edge | `styleAttributes.path` | `dotted`, `short-dashed`, `long-dashed` |

Advanced Canvas のすべての追加属性を解釈するわけではありません。

## 表示上の独自設定

この fork では、JSON Canvas / Advanced Canvas の仕様そのものではなく、表示上の判断として次の値を採用しています。

| 対象 | 設定 |
| --- | --- |
| テキストノード | `1rem`、上下左右中央揃え |
| グループラベル | `1.5rem`、太字、左上・枠内表示 |
| エッジラベル | `1rem` |
| ノード背景 | ノード色を約 7% 混合 |
| グループ背景 | グループ色を約 7% 混合 |

これらは元の `.canvas` データに文字サイズなどが保存されているわけではなく、この fork 独自の表示方針です。

## Installation

Quartz v5 のプロジェクトルートで実行します。

```bash
npx quartz plugin add github:hyodoarch/quartz-advanced-canvas-pages
```

### 名称変更と既存環境からの移行

以前は `hyodoarch/canvas-page` という名称で公開していましたが、Quartz Community 公式の `canvas-page` と明確に区別するため、`quartz-advanced-canvas-pages` へ名称変更しました。Advanced Canvas の表示機能は変更していません。

旧 fork または Quartz Community 公式版を使用中の場合は、先に `quartz.config.yaml` の既存 options と order を控えてから、旧 plugin を削除し、新しい plugin を追加します。同じ `canvas` page type を提供するため、両方を同時に有効にしないでください。

```bash
npx quartz plugin remove canvas-page
npx quartz plugin add github:hyodoarch/quartz-advanced-canvas-pages
```

`remove` / `add` は config も更新するため、追加後に既存 options と order を戻してください。以下はこのサイトの設定例です。

```yaml
- source: github:hyodoarch/quartz-advanced-canvas-pages
  enabled: true
  options:
    enableInteraction: true
    initialZoom: 1
    minZoom: 0.02
    maxZoom: 5
  order: 50
```

`minZoom: 0.02` はサイト側の設定です。plugin の既定値は引き続き `0.1` です。

```bash
npx quartz plugin list
npx quartz build --serve
```

GitHub source に従い、インストール先は `.quartz/plugins/quartz-advanced-canvas-pages`、`quartz.lock.json` のキーは `quartz-advanced-canvas-pages` になります。manifest の内部名 `quartz.name` は `advanced-canvas-pages`、displayName は `Advanced Canvas Pages` です。page type の `canvas` と frame の `CanvasFrame` は変更しません。

### 最新版へ更新する場合

```bash
npx quartz plugin install --latest quartz-advanced-canvas-pages
npx quartz build --serve
```

`quartz.lock.json` は CLI により更新します。commit や installedAt を手入力せず、更新された config と lockfile をサイト側へ commit / push してください。

### GitHub Actions

通常の lockfile からのインストールを使用します。旧 `canvas-page` 専用の directory 削除と clean install は取り除き、新名称向けの同じ特別処理は追加しません。他の plugin 用の処理は維持してください。

```yaml
- name: Cache Quartz plugins
  uses: actions/cache@v5
  with:
    path: .quartz/plugins
    key: ${{ runner.os }}-plugins-${{ hashFiles('quartz.lock.json') }}

- name: Install Quartz plugins
  run: npx quartz plugin install
```

lockfile の変更により cache key も変わります。

## Configuration

現在の plugin options は次のとおりです。

| Option | Type | Default | Description |
| --- | --- | ---: | --- |
| `enableInteraction` | `boolean` | `true` | パン／ズーム操作を有効にする |
| `initialZoom` | `number` | `1` | 初期ズーム値 |
| `minZoom` | `number` | `0.1` | 最小ズーム値 |
| `maxZoom` | `number` | `5` | 最大ズーム値 |

> この fork では初期表示時に横幅基準のフィット処理を行うため、実際の開始倍率は Canvas と表示領域の幅に応じて再計算されます。

## 元の canvas-page から引き継いでいる主な機能

- JSON Canvas (`.canvas`) のページ表示
- Markdown を含むテキストノード
- Vault 内ファイルの埋め込み／リンク
- 画像ノード
- 外部 URL のリンクノード
- グループノード
- SVG によるエッジ、ラベル、矢印、色指定
- Canvas のパン／ズーム操作
- プリセット色 1–6 とカスタム HEX 色

外部 URL の iframe 表示は、リンク先サイトの CSP や `X-Frame-Options` によってブロックされる場合があります。

## Development

Requirements:

- Node.js `>= 22`
- npm `>= 10.9.2`

```bash
npm install
npm run build
```

チェック一式:

```bash
npm run check
```

主なスクリプト:

```bash
npm run build
npm run dev
npm run typecheck
npm run lint
npm run format
npm run test
```

## 解説記事

この fork を作成した経緯と、Obsidian / Advanced Canvas / Quartz での表示差については、無聊写記の記事にまとめています。

- [Advanced Canvas を Quartz で表示させる](https://blog.hyodo-arch.com/%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF/Advanced%20Canvas%20%E3%82%92%20Quartz%20%E3%81%A7%E8%A1%A8%E7%A4%BA%E3%81%95%E3%81%9B%E3%82%8B)

## Upstream / Credits

This repository is a fork of:

- [Quartz Community / canvas-page](https://github.com/quartz-community/canvas-page)

Related projects:

- [Quartz](https://quartz.jzhao.xyz/)
- [JSON Canvas](https://jsoncanvas.org/)
- [Obsidian](https://obsidian.md/)
- [Advanced Canvas](https://github.com/Developer-Mike/obsidian-advanced-canvas)

## Limitations

- Advanced Canvas の完全互換を目指したものではありません。
- 現在は、自分が利用・確認している表示機能を中心に対応しています。
- Advanced Canvas 側や Quartz / `canvas-page` upstream 側の仕様変更により、将来調整が必要になる可能性があります。
- テキストノードの左右揃えなど、Advanced Canvas の一部スタイル属性にはまだ対応していません。

Issues / pull requests は歓迎しますが、このリポジトリは個人利用を主目的とした fork です。

## License

MIT License.

This fork is based on Quartz Community's `canvas-page`. See [LICENSE](./LICENSE) for the full license text and copyright notice.
