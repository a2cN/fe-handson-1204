// mermaid-cli が作った SVG の周りに、白い余白を足す。
// シーケンス図は、最後の矢印が画像の下の端に接して、切れて見えるため。
// 使い方: node scripts/pad-svg.mjs <file.svg> [余白px]
import { readFileSync, writeFileSync } from 'node:fs'

const [file, padArg] = process.argv.slice(2)
const pad = Number(padArg ?? 16)
let svg = readFileSync(file, 'utf8')

const viewBox = svg.match(/viewBox="([^"]+)"/)
if (!viewBox) throw new Error(`viewBox がありません: ${file}`)
const [x, y, w, h] = viewBox[1].split(/[\s,]+/).map(Number)
svg = svg.replace(viewBox[0], `viewBox="${x - pad} ${y - pad} ${w + pad * 2} ${h + pad * 2}"`)
// 表示の最大幅も、足した余白の分だけ広げる
svg = svg.replace(/max-width:\s*([\d.]+)px/, (_, mw) => `max-width: ${Number(mw) + pad * 2}px`)

writeFileSync(file, svg)
