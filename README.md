# TanStack Query ハンズオン

TanStack Query を使ったサーバー状態の管理(データの取得、キャッシュ、更新)を、手を動かして体験するハンズオンです。

題材は、小さな商品ショップのアプリです。最初は `fetch + useEffect` で書かれているデータ取得を、課題を解きながら TanStack Query に置き換えていきます。API にはわざと遅延を入れてあり、リクエストの回数も画面に表示されるので、キャッシュの効果を目と数字で確かめられます。課題を解いたら「判定する」ボタンで正解を確かめ、バッジを集めていきます。

## 資料

ハンズオンの資料は `materials/` にまとめています。まずは「ミッション」を開いてください。

| 資料 | 内容 |
|---|---|
| [ミッション](materials/missions.md) | 遊び方、ルール、ミッション1・2(必須) |
| [発展ミッション](materials/advanced.md) | 発展1〜4(早く終わった人向け) |
| [資料の目次](materials/README.md) | `materials/` にある資料の一覧(技術の解説も、今後ここに追加します) |

## 準備

必要なもの: **Node.js 26 以上**

```sh
npm ci
npm run dev
```

ブラウザで http://localhost:5173 を開きます。

- `npm run dev` は、アプリ(ポート 5173)とモックAPI(json-server、ポート 3001)を同時に起動します。
- 画面右側の欄に、**API リクエストの回数と履歴**が表示されます。
- 商品データ(在庫など)は、`npm run dev` を起動するたびに初期状態に戻ります。

## 課題一覧

ミッション1・2のクリアを目指します。早く終わったかたは、発展1〜4に進んでください(1 → 4 の順がおすすめ)。

| 課題 | 内容 | 編集するファイル | 画面 |
|---|---|---|---|
| **ミッション1** | 商品一覧の取得を `useQuery` に置き換えて、一覧に戻ったときの待ち時間をなくす | `src/mission/ProductListPage.tsx` | http://localhost:5173/ |
| **ミッション2** | `staleTime` を設定して、一覧の API の実行回数を減らす | `src/mission/ProductListPage.tsx` | http://localhost:5173/ |
| 発展1 | 商品詳細の取得を `useQuery` に置き換える | `src/mission/ProductDetailPage.tsx` | 一覧から商品をクリック |
| 発展2 | 検索条件を Query Key に含める | `src/mission/SearchPage.tsx` | http://localhost:5173/search |
| 発展3 | TanStack Query Devtools でキャッシュを見る | `src/mission/DevtoolsSetup.tsx` | どの課題の画面でも |
| 発展4 | `useMutation` と `invalidateQueries` で購入を反映する | `src/mission/PurchaseButton.tsx` | 商品詳細の「購入する」ボタン |

課題の詳しい内容(やること、ヒント、クリア条件)は、[ミッション](materials/missions.md)・[発展ミッション](materials/advanced.md)と、各ファイルの先頭の `★` 付きのコメントに書いてあります。どちらも同じ内容です。

## 編集するファイル

**編集するのは `src/mission/` の中だけです。** ほかのファイルは触らなくて大丈夫です。

## ディレクトリ構成

```
src/
├── mission/        ← ★ 編集するのはここだけ
├── api/            データ取得の関数(fetchProducts など)。読むだけ
├── components/     見た目の部品。触らなくてよい
├── answers/        解答例。まずは自分で解いてから見る
├── judge/          正解の判定とバッジ。触らなくてよい
└── ...
materials/          ハンズオンの資料(問題文、技術の解説)
docs/               講座の企画、講師向けの資料
```

## 解答例

解答例は、URL を直接入力して開きます(画面にリンクはありません)。

| URL | 内容 | コード |
|---|---|---|
| http://localhost:5173/answers/mission1 | ミッション1 | `src/answers/Mission1ProductListPage.tsx` |
| http://localhost:5173/answers/mission2 | ミッション2 | `src/answers/Mission2ProductListPage.tsx` |
| http://localhost:5173/answers/advanced | 発展1〜4 | 下の表 |

発展課題の解答例(`/answers/advanced`)の中身:

| 課題 | 画面 | コード |
|---|---|---|
| 発展1: 商品詳細 | 一覧から商品をクリック | `src/answers/AnswerProductDetailPage.tsx` |
| 発展2: 検索 | 画面上部の「検索」 | `src/answers/AnswerSearchPage.tsx` |
| 発展3: Devtools | 画面左下のボタン | `src/answers/AnswerScope.tsx` |
| 発展4: 購入 | 商品詳細の「購入する」 | `src/answers/AnswerPurchaseButton.tsx` |
