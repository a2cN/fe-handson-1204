# 発展ミッション

ミッション1・2をクリアした人向けの、追加のミッションです。1 → 4 の順がおすすめです。

ショップの設定、遊び方、ルールは、[ミッション](missions.md)と同じです。

---

## 発展1: 商品詳細を `useQuery` に置き換える

| 編集するファイル | 画面 |
|---|---|
| `src/mission/ProductDetailPage.tsx` | 一覧から商品をクリックした先(例: http://localhost:5173/products/4) |

### 依頼: 同じチームのエンジニアより

> 来週、購入ボタンを直すんだけど、商品詳細のデータが TanStack Query の外にあると、購入したあとに最新にできないんだよね。先に詳細も `useQuery` にしておいてくれない?

商品詳細は、まだ `fetch + useEffect` で取得しています。同じ商品を開き直すたびに、一から取得して、読み込み中を挟んでから表示されます。

それに、詳細のデータは TanStack Query の外にあるので、キャッシュもされません。あとで「最新にして」と頼むこともできません(これは発展4で困ります)。

**詳細も `useQuery` に置き換えて、TanStack Query に管理を任せましょう!**

### やること

1. `useState` と `useEffect` を消します(`Result` の型も要らなくなります)。
2. `useQuery` で商品を1つ取得します。`queryFn` は `() => fetchProduct(id)` です。
3. `queryKey` には、**商品の id を含めます**。一覧と同じ先頭にそろえて `['products', id]` にします。
4. `isPending` / `isError` で `<LoadingView />` / `<ErrorView />` を返し、`data` を `<ProductDetail>` と `<PurchaseButton>` に渡します。

### 確かめよう

| 操作 | 書き換える前 | 書き換えた後 |
|---|---|---|
| 商品A → 一覧 → 商品A | 毎回、読み込み中を挟む | 2回目は、すぐに表示される(キャッシュ) |
| 商品A → 一覧 → 商品B | — | 商品Bの内容が出る(id ごとに別のキャッシュ) |

### クリア条件

- [ ] 商品詳細を `useQuery` で取得していて、`queryKey` に商品の id が含まれている

---

## 発展2: 検索条件を Query Key に含める

| 編集するファイル | 画面 |
|---|---|
| `src/mission/SearchPage.tsx` | http://localhost:5173/search(画面上部の「検索」) |

### 依頼: 店長より

> 検索で何を入れても全部の商品が出てくるって、お客さんから言われたよ。

検索のページは、すでに `useQuery` を使っています。ところが、キーワードを入れて検索しても、結果が最初の一覧のまま変わりません。壊れています!

原因は `queryKey` です。今は `['products', 'search']` で、キーワードが入っていません。TanStack Query は、Query Key が同じなら「同じデータ」とみなします。そのため、キーワードが変わっても、最初に取ったキャッシュを返し続けているのです。

**キーワードを変えたら、結果も変わるように直しましょう!**

### やること

1. `queryKey` に `keyword` を足します。

### 確かめよう

| 操作 | 直す前 | 直した後 |
|---|---|---|
| 「マウス」で検索 → 「オーディオ」で検索 | 結果が変わらない | キーワードごとに結果が変わる |
| もう一度「マウス」で検索 | — | すぐに表示される(キーワードごとにキャッシュがある) |

### クリア条件

- [ ] 2種類以上のキーワードで検索し、キーワードごとに別のキャッシュができている(`queryKey` にキーワードが含まれている)

---

## 発展3: TanStack Query Devtools を使う

| 編集するファイル | 画面 |
|---|---|
| `src/mission/DevtoolsSetup.tsx` | どのミッションの画面でも |

### 依頼: 先輩エンジニアより

> キャッシュの中身、目で見られると便利だよ。Devtools を入れてみたら?

キャッシュに今何が入っていて、どれが fresh(新鮮)でどれが stale(古い)なのか、外からは見えません。

**`ReactQueryDevtools` を表示して、キャッシュの中身をのぞいてみましょう!**

### やること

1. `@tanstack/react-query-devtools` から `ReactQueryDevtools` を読み込みます(パッケージはもう入っています)。
2. `return null` の代わりに、`<ReactQueryDevtools buttonPosition="bottom-left" />` を返します。画面の右側にはリクエストの欄があるので、ボタンは左下に出します。

### 確かめよう

- 画面の左下に出たボタンを押すと、キャッシュの一覧が開きます。
- `["products"]` を選ぶと、中身のデータと、fresh / stale の状態が見えます。ミッション2の `staleTime` の30秒がたつと、fresh から stale に変わります。

### クリア条件

- [ ] 画面の左下に Devtools のボタンが出て、開くとキャッシュの一覧(`["products"]` など)が見える

このミッションは「判定する」の対象外です。自分の目で確かめてください。

---

## 発展4: `useMutation` と `invalidateQueries`

| 編集するファイル | 画面 |
|---|---|
| `src/mission/PurchaseButton.tsx` | 商品詳細の「購入する」ボタン |

**前提:** 詳細(発展1)が `useQuery` になっていること。

### 依頼: 店長より

> 「購入したのに在庫の数が減らない」って問い合わせが来てる。ページを開き直すと減ってるらしいんだけど…。

「購入する」を押すと、サーバーの在庫は1つ減ります。ところが、商品詳細に表示される在庫は、古いまま変わりません。これではお客さんが困ってしまいます!

画面に出ているのはキャッシュのデータなので、サーバーが変わっても、TanStack Query は気づけません。講義の「困りごと」でいえば、更新後の **再取得** の問題です。

**`useMutation` で購入するように書き換え、購入が成功したら、キャッシュに「古い」と印を付けて、在庫の表示を最新にしましょう!**

### やること

1. `useState` と `handlePurchase` を消します。
2. `useMutation` で購入します。`mutationFn` は用意済みの `purchaseProduct` です。
3. `onSuccess` で、`useQueryClient()` で取り出した QueryClient の `invalidateQueries({ queryKey: ['products'] })` を呼びます。
4. ボタンを押したら `mutate(product)` を呼びます。`isPending` を「購入中」の表示に、成功や失敗をメッセージに使います。

講義の「STEP 4 Mutation 成功後は関連 Query を最新化する」のスライドと、ほぼ同じ形です。

### 確かめよう

| 操作 | 直す前 | 直した後 |
|---|---|---|
| 商品詳細で「購入する」 | 在庫の表示が変わらない(再読み込みすると減っている) | すぐに在庫の表示が1つ減る |

`invalidateQueries({ queryKey: ['products'] })` は、`['products']` で始まるキーのキャッシュに、まとめて「古い」と印を付けます。表示中の詳細(`['products', id]`)はすぐに再取得され、一覧や検索結果は次に開いたときに再取得されます。

### クリア条件

- [ ] `useMutation` で購入している
- [ ] 購入が成功したあと、商品データが再取得される(在庫の表示が最新になる)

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
