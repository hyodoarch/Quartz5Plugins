# Quartz5Plugins の作業規約

- 作業前に git status -sb、git fetch --prune と同期状態を確認する。未保存の変更・先行・分岐があれば保護して報告する。変更なしで遅れている場合だけ git pull --ff-only を使う。
- docs/README.md、docs/handoff.md、対象の docs/plugins と実装を読む。旧リポジトリの履歴・権利表示を保持する。
- 各 plugins/<name> は単体で動くようにする。サイト固有の記事、広告ID、計測ID、認証情報を持ち込まない。
- 仕様変更には対象のテストと資料を合わせる。配布対象の dist はソースから生成し、対象だけを確認する。
- 作業終了時は変更ファイル、検査結果、未確認事項、git status -sb と同期差分を報告する。コミット・push は明示の依頼時に限る。
