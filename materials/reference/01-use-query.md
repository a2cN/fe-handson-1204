# useQuery の基本

使うミッション: [ミッション1](../missions.md#ミッション1-usequery-に置き換えて待ち時間をなくそう)

このページの例は、講義と同じ「ユーザー一覧」です。ハンズオンの商品一覧に当てはめるのは、自分でやってみてください。

## ひとことで

`useQuery` は、サーバーデータを取得して、その **通信状態** と **結果** を返してくれるフックです。`fetch + useEffect` で自分で書いていた「読み込み中か」「失敗したか」「取れたデータ」を、まとめて持ってくれます。

## 図

![useQuery の状態](../diagrams/ref-query-states.svg)

## 渡すもの

`useQuery` には、オブジェクトを1つ渡します。

```tsx
useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
})
```

| 名前 | 意味 |
|---|---|
| `queryKey` | キャッシュの名前(Query Key)。配列で書く。同じキーなら、同じキャッシュを使う |
| `queryFn` | データを取得する関数。Promise を返せばよい |

`queryFn` には、関数そのものを渡します。

```tsx
queryFn: fetchUsers              // 引数がないとき: そのまま渡す
queryFn: () => fetchUser(userId) // 引数があるとき: 関数で包む
```

## 返ってくるもの

`useQuery` は、状態をまとめたオブジェクトを返します。使うものだけを取り出します。

```tsx
const { data, isPending, isError, error } = useQuery(/* 上のオブジェクト */)
```

| 名前 | 意味 |
|---|---|
| `isPending` | まだデータがない(初回の読み込み中)とき `true` |
| `isError` | 取得に失敗したとき `true` |
| `error` | 失敗した理由 |
| `data` | 取得したデータ |

## 状態ごとに出し分ける

`data` を使う前に、「まだない」と「失敗した」を先に返しておきます。こうすると、その下では `data` が必ずあります(型も絞り込まれます)。

```tsx
if (isPending) return <p>読み込み中…</p>
if (isError) return <p>失敗しました: {error.message}</p>
return <UserList users={data} />
```

## fetch + useEffect との対応

| fetch + useEffect で書いていたもの | useQuery では |
|---|---|
| データを入れる `useState` | `data` |
| 読み込み中かどうかの `useState` | `isPending` |
| エラーを入れる `useState` | `isError` と `error` |
| `useEffect` の中の `fetch...then...catch...finally` | `queryFn` を渡すだけ |
| アンマウント後に結果を捨てる `ignore` の旗 | 要らない(TanStack Query が面倒を見る) |

## このハンズオンでは

- ミッション1で、商品一覧の `useState` 3つと `useEffect` を、`useQuery` 1つに置き換えます。
- 取得の関数、読み込み中と失敗の表示に使う部品は、用意済みです。名前は、ミッションの「やること」を見てください。
- 置き換えると、一覧 → 詳細 → 一覧と戻ったときに、すぐに一覧が出るようになります。理由は [キャッシュとバックグラウンド再取得](02-cache-and-refetch.md) を見てください。

## よくある間違い

| 症状 | 原因と直し方 |
|---|---|
| `useQuery` が見つからないと言われる | `@tanstack/react-query` からの import を書き忘れている |
| `queryFn` のところで型エラーになる | 関数の後ろに `()` を付けて、その場で呼んでしまっている。関数そのものを渡す |
| `data` が `undefined` かもしれないと型エラーになる | `isPending` と `isError` で返す処理を、`data` を使うより前に書く |
| `isLoading` を使ったら、思った動きにならない | このハンズオンの TanStack Query は v5。初回の読み込み中は `isPending` を使う |

## 講義では

「03 基本の使い方」の **STEP 2 データを読む**(useQuery の使われ方)。準備の **STEP 1**(`QueryClientProvider`)は、このリポジトリでは設定済みです。
