// ============================================================
// ★ 編集するファイル ★ 編集してよいのは src/mission/ の中だけ
//
// 発展1: 商品詳細を useQuery に置き換える
// 画面: 一覧から商品をクリックした先(例: http://localhost:5173/products/4)
// 説明: materials/advanced.md(このコメントと同じ内容)
//
// 依頼(同じチームのエンジニアより):
//   「来週、購入ボタンを直すんだけど、詳細のデータが TanStack Query の外にあると、
//    購入したあとに最新にできない。先に詳細も useQuery にしておいてくれない?」
//   商品詳細は、まだ fetch + useEffect で取得している。開き直すたびに一から取得し、
//   読み込み中を挟んでから表示される。データが TanStack Query の外にあるので、
//   キャッシュもされず、あとで「最新にして」と頼むこともできない(発展4で困る)。
//   → 詳細も useQuery に置き換えて、TanStack Query に管理を任せよう!
// やること:
//   1. useState と useEffect を消す(Result の型も要らなくなる)
//   2. useQuery で商品を1つ取得する。queryFn は () => fetchProduct(id)
//   3. queryKey には商品の id を含める。一覧と同じ先頭にそろえて ['products', id]
//   4. isPending / isError で <LoadingView /> / <ErrorView /> を返し、
//      data を <ProductDetail> と <PurchaseButton> に渡す
// 確かめよう:
//   商品A → 一覧 → 商品A で、2回目はすぐに表示される。商品B を開くと商品B の内容が出る
// クリア条件:
//   - 商品詳細を useQuery で取得していて、queryKey に商品の id が含まれている
//
// できたら、画面を操作してから、右の欄の「判定する」を押す。
// ============================================================

import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { fetchProduct, type Product } from '../api/products'
import { ErrorView } from '../components/ErrorView'
import { LoadingView } from '../components/LoadingView'
import { ProductDetail } from '../components/ProductDetail'
import { PurchaseButton } from './PurchaseButton'

type Result = { id: number; product?: Product; error?: Error }

export function ProductDetailPage() {
  const id = Number(useParams().id)
  const [result, setResult] = useState<Result | null>(null)

  useEffect(() => {
    let ignore = false

    fetchProduct(id)
      .then((product) => {
        if (!ignore) setResult({ id, product })
      })
      .catch((e: unknown) => {
        if (!ignore) setResult({ id, error: e instanceof Error ? e : new Error(String(e)) })
      })

    return () => {
      ignore = true
    }
  }, [id])

  // 別の商品の結果が残っていたら、まだ読み込み中として扱う
  const current = result?.id === id ? result : null

  if (current?.error) return <ErrorView error={current.error} />
  if (!current?.product) return <LoadingView />

  return (
    <ProductDetail
      product={current.product}
      actions={<PurchaseButton product={current.product} />}
    />
  )
}
