// ============================================================
// ★ 編集するファイル ★ 編集してよいのは src/mission/ の中だけ
//
// 発展4: useMutation と invalidateQueries
// 画面: 商品詳細の「購入する」ボタン
// 前提: 詳細(発展1)が useQuery になっていること
// 説明: materials/advanced.md(このコメントと同じ内容)
//
// 依頼(店長より):
//   「『購入したのに在庫の数が減らない』って問い合わせが来てる。
//    ページを開き直すと減ってるらしいんだけど…」
//   「購入する」を押すと、サーバーの在庫は1つ減る。ところが、商品詳細に表示される在庫は
//   古いまま変わらない。画面に出ているのはキャッシュなので、サーバーが変わっても気づけない。
//   → useMutation で購入するように書き換え、購入が成功したら、
//     キャッシュに「古い」と印を付けて、在庫の表示を最新にしよう!
// やること:
//   1. useState と handlePurchase を消す
//   2. useMutation で購入する。mutationFn は用意済みの purchaseProduct
//   3. onSuccess で、useQueryClient() で取り出した QueryClient の
//      invalidateQueries({ queryKey: ['products'] }) を呼ぶ
//   4. ボタンを押したら mutate(product) を呼ぶ。isPending を「購入中」の表示に、
//      成功や失敗をメッセージに使う
// 確かめよう:
//   「購入する」を押すと、すぐに在庫の表示が1つ減る
//   (['products'] で始まるキャッシュに「古い」と印が付き、表示中の詳細はすぐに再取得される)
// クリア条件:
//   - useMutation で購入している
//   - 購入が成功したあと、商品データが再取得される(在庫の表示が最新になる)
//
// できたら、画面を操作してから、右の欄の「判定する」を押す。
// ============================================================

import { useState } from 'react'
import { purchaseProduct, type Product } from '../api/products'
import { PurchaseControl } from '../components/PurchaseControl'

type Props = {
  product: Product
}

export function PurchaseButton({ product }: Props) {
  const [isPurchasing, setIsPurchasing] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const handlePurchase = async () => {
    setIsPurchasing(true)
    setMessage(null)
    try {
      await purchaseProduct(product)
      setMessage('購入しました')
    } catch {
      setMessage('購入に失敗しました')
    } finally {
      setIsPurchasing(false)
    }
  }

  return (
    <PurchaseControl
      onPurchase={handlePurchase}
      isPurchasing={isPurchasing}
      soldOut={product.stock <= 0}
      message={message}
    />
  )
}
