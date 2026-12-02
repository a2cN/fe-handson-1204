# 発展ミッション

ミッション1・2をクリアした人向けの、追加のミッションです。ショップの設定、遊び方、ルールは[ミッション](missions.md)と同じです。

![発展ミッションの順番](diagrams/advanced-order.svg)

1 → 4 の順がおすすめです。発展4は、発展1が終わっていることが前提です。

---

## 発展1: 商品詳細を `useQuery` に置き換える

| 編集するファイル | 画面 |
|---|---|
| `src/mission/ProductDetailPage.tsx` | 一覧から商品をクリックした先(例: http://localhost:5173/products/4) |

### 依頼: 同じチームのエンジニアより

> 来週、購入ボタンを直すんだけど、商品詳細のデータが TanStack Query の外にあると、購入したあとに最新にできないんだよね。先に詳細も `useQuery` にしておいてくれない?

### まず見てみよう

同じ商品を開き直すたびに、読み込み中を挟んでから表示されます。詳細のデータはキャッシュされていません。

### やること

1. `useState` と `useEffect` を消す(`Result` の型も要らなくなる)
2. `useQuery` で商品を1つ取得する(`queryFn: () => fetchProduct(id)`)
3. `queryKey` に商品の id を含めて、`['products', id]` にする
4. `isPending` / `isError` で `<LoadingView />` / `<ErrorView error={error} />` を返し、`data` を `<ProductDetail>` と `<PurchaseButton>` に渡す

`queryKey` が商品ごとに違うので、キャッシュも商品ごとに分かれます。

![発展1: 商品ごとのキャッシュ](diagrams/a1-cache.svg)

### 確かめよう

| 操作 | 書き換える前 | 書き換えた後 |
|---|---|---|
| 商品A → 一覧 → 商品A | 毎回、読み込み中を挟む | 2回目はすぐに表示される |
| 商品A → 一覧 → 商品B | — | 商品Bの内容が出る |

### クリア条件

- [ ] 商品詳細を `useQuery` で取得していて、`queryKey` に商品の id が含まれている

---

## 発展2: 検索条件を Query Key に含める

| 編集するファイル | 画面 |
|---|---|
| `src/mission/SearchPage.tsx` | http://localhost:5173/search(画面上部の「検索」) |

### 依頼: 店長より

> 検索で何を入れても全部の商品が出てくるって、お客さんから言われたよ。

### まず見てみよう

「マウス」で検索してから「オーディオ」で検索してください。結果が変わりません。

`queryKey` が `['products', 'search']` で、キーワードが入っていないのが原因です。キーが同じなので、最初に取ったキャッシュを返し続けています。

![発展2: 直す前](diagrams/a2-before.svg)

### やること

1. `queryKey` に `keyword` を足す

![発展2: 直した後](diagrams/a2-after.svg)

### 確かめよう

| 操作 | 直す前 | 直した後 |
|---|---|---|
| 「マウス」→「オーディオ」で検索 | 結果が変わらない | キーワードごとに結果が変わる |
| もう一度「マウス」で検索 | — | すぐに表示される |

### クリア条件

- [ ] 2種類以上のキーワードで検索し、キーワードごとに別のキャッシュができている

---

## 発展3: TanStack Query Devtools を使う

| 編集するファイル | 画面 |
|---|---|
| `src/mission/DevtoolsSetup.tsx` | どのミッションの画面でも |

### 依頼: 先輩エンジニアより

> キャッシュの中身、目で見られると便利だよ。Devtools を入れてみたら?

### やること

1. `@tanstack/react-query-devtools` から `ReactQueryDevtools` を読み込む(パッケージは入っている)
2. `return null` の代わりに `<ReactQueryDevtools buttonPosition="bottom-left" />` を返す(右側はリクエストの欄なので、ボタンは左下に出す)

### 確かめよう

- 左下のボタンを押すと、キャッシュの一覧が開く
- `["products"]` を選ぶと、中身と fresh / stale の状態が見える。ミッション2の30秒がたつと、fresh から stale に変わる

### クリア条件

- [ ] 左下に Devtools のボタンが出て、開くとキャッシュの一覧が見える

このミッションは「判定する」の対象外です。自分の目で確かめてください。

---

## 発展4: `useMutation` と `invalidateQueries`

| 編集するファイル | 画面 |
|---|---|
| `src/mission/PurchaseButton.tsx` | 商品詳細の「購入する」ボタン |

前提: 発展1が終わっていること。

### 依頼: 店長より

> 「購入したのに在庫の数が減らない」って問い合わせが来てる。ページを開き直すと減ってるらしいんだけど…。

### まず見てみよう

商品詳細で「購入する」を押してください。サーバーの在庫は減りますが、画面の在庫は変わりません。画面に出ているのはキャッシュなので、サーバーが変わったことに TanStack Query が気づけないのです。

### やること

1. `useState` と `handlePurchase` を消す
2. `useMutation` で購入する(`mutationFn: purchaseProduct`)
3. `onSuccess` で `queryClient.invalidateQueries({ queryKey: ['products'] })` を呼ぶ(`queryClient` は `useQueryClient()` で取り出す)
4. ボタンを押したら `mutate(product)` を呼ぶ。`isPending` を「購入中」の表示に使う

講義の「STEP 4 Mutation 成功後は関連 Query を最新化する」と同じ形です。

![発展4: 購入から再取得まで](diagrams/a4-sequence.svg)

一覧や検索結果のキャッシュも「古い」になり、次に開いたときに再取得されます。

### 確かめよう

| 操作 | 直す前 | 直した後 |
|---|---|---|
| 商品詳細で「購入する」 | 在庫の表示が変わらない | すぐに在庫の表示が1つ減る |

### クリア条件

- [ ] `useMutation` で購入している
- [ ] 購入が成功したあと、在庫の表示が最新になる

---

## 解答例

自分で解いてから見てください。URL を直接入力して開きます。

http://localhost:5173/answers/advanced (発展1〜4をまとめて入れてあります)

| ミッション | 画面 | コード |
|---|---|---|
| 発展1: 商品詳細 | 一覧から商品をクリック | `src/answers/AnswerProductDetailPage.tsx` |
| 発展2: 検索 | 画面上部の「検索」 | `src/answers/AnswerSearchPage.tsx` |
| 発展3: Devtools | 画面左下のボタン | `src/answers/AnswerScope.tsx` |
| 発展4: 購入 | 商品詳細の「購入する」 | `src/answers/AnswerPurchaseButton.tsx` |
