#!/usr/bin/env bash
# materials/diagrams/*.mmd(Mermaid の図の元)から、同じ名前の .svg を作る。
# 図を直したら、npm run diagrams を実行して、.mmd と .svg の両方をコミットする。
# 講師が図を作るときだけ使う。学ぶ人の npm ci には含めない(ブラウザのダウンロードが重いため)。
set -euo pipefail
cd "$(dirname "$0")/../materials/diagrams"

# mermaid-cli が使うブラウザ(chrome-headless-shell)を用意する。
# npx では自動で入らないことがあるため、明示的に入れる。入っていれば何もしない。
# mermaid-cli と同じ版の puppeteer を使うため、-p で同じパッケージから呼ぶ。
# ダウンロードした zip を展開するために、unzip コマンドの代わりに yauzl(Node の zip 展開)も一緒に入れる。
npx -y -p @mermaid-js/mermaid-cli@11 -p yauzl puppeteer browsers install chrome-headless-shell

for f in *.mmd; do
  npx -y @mermaid-js/mermaid-cli@11 -q -c mermaid.config.json -b white -i "$f" -o "${f%.mmd}.svg"
  node ../../scripts/pad-svg.mjs "${f%.mmd}.svg"
  echo "作成: materials/diagrams/${f%.mmd}.svg"
done
