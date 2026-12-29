# 検証手順

Node.js 24 と npm 11 を使用。ルートで `node scripts/check.mjs` を実行する。個別には `node scripts/check.mjs graph-ja` のように指定する。各パッケージの npm ci が対象の node_modules を再作成する。追跡中の dist の差分は生成環境の改行も確認する。

サイトの検証コピーで通常版を生成し、検索・一覧・記事・図を比較する。5.6.0では `npx quartz build --offline --output offline-site` も生成し、通信を遮断して index.html を開く。各項目の条件はプラグイン別資料を参照。サイトでの最終表示は利用者が確認する。
