// ============================================================
// ★ 編集するファイル ★ 編集してよいのは src/mission/ の中だけ
//
// ミッション1: useQuery に置き換えて、待ち時間をなくそう
// ミッション2: staleTime を設定して、API の実行回数を減らそう
// 画面: http://localhost:5173/
// 説明: materials/missions.md(このコメントと同じ内容)
//
// ■ ミッション1
// 依頼(店長より):
//   「一覧と商品ページを行き来するたびに、毎回くるくる待たされるって、
//    お客さんから苦情が来てるんだけど…。なんとかならない?」
//   一覧 → 商品をクリック → 「一覧へ戻る」と操作すると、戻るたびに約3秒待たされる。
//   キャッシュがないので、さっき見たばかりの一覧でも、毎回重い API を呼んで待つしかない。
//   → useQuery に置き換えて、一覧に戻ったらすぐ表示されるようにしよう!
// やること:
//   1. useState 3つ(products、isLoading、error)と、useEffect を消す
//   2. useQuery で商品一覧を取得する。queryKey は ['products']、queryFn は用意済みの fetchProducts
//   3. isPending のときは <LoadingView />、isError のときは <ErrorView /> を返す
//   4. data を <ProductList> に渡す
// 確かめよう:
//   一覧 → 詳細 → 「一覧へ戻る」で、すぐに一覧が出る(書き換える前は約3秒待たされる)
// クリア条件:
//   - useQuery で商品一覧を取得している
//   - 読み込み中は <LoadingView /> を表示する
//   - 一覧 → 詳細 → 一覧と戻ったとき、読み込み中を挟まずに一覧が出る
// 余裕があれば: 「エラーを発生させる」をオンにして再読み込みすると、<ErrorView /> が出るかを
//   確かめられる(自動で3回まで再試行するので、エラーが出るまで約20秒かかる)
// 補足: 書き換える前は、一覧のリクエストが2回出る。開発中の React(StrictMode)の動きで、
//       バグではない。useQuery にすると1回になる。
//
// ■ ミッション2(ミッション1の続き)
// 依頼(バックエンド担当より):
//   「画面を行き来するたびに、一覧の API が呼ばれてるよね? 重い API だから、サーバーの負荷が
//    すごいことになってる。商品の一覧なんて、そう頻繁には変わらないから、30秒くらいは呼ばないでほしい」
//   一覧に戻ると「🔄 裏で更新中…」と出て、⏱ 付きの GET /products が戻るたびに増えている。
//   お客さんはもう待っていないが、staleTime の初期値は 0秒なので、戻るたびに裏で一覧の API を
//   再取得していて、そのたびにサーバーが重い処理をしている。
//   → 一覧に戻っても、30秒間は再取得しないようにしよう!
// やること:
//   1. useQuery に staleTime を足す。単位はミリ秒なので、30秒は 30_000
// 確かめよう:
//   一覧 → 詳細 → 「一覧へ戻る」で、「🔄 裏で更新中…」が出ず、GET /products も増えない
// クリア条件:
//   - 一覧 → 詳細 → 一覧と戻ったとき、一覧のリクエストが増えない
//
// できたら、画面を操作してから、右の欄の「判定する」を押す。
// ============================================================

import { useEffect, useState } from 'react'
import { fetchProducts, type Product } from '../api/products'
import { ErrorView } from '../components/ErrorView'
import { LoadingView } from '../components/LoadingView'
import { ProductList } from '../components/ProductList'

export function ProductListPage() {
  const [products, setProducts] = useState<Product[] | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let ignore = false

    fetchProducts()
      .then((data) => {
        if (!ignore) setProducts(data)
      })
      .catch((e: unknown) => {
        if (!ignore) setError(e instanceof Error ? e : new Error(String(e)))
      })
      .finally(() => {
        if (!ignore) setIsLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [])

  if (isLoading) return <LoadingView />
  if (error) return <ErrorView error={error} />
  if (!products) return null

  return <ProductList products={products} />
}
