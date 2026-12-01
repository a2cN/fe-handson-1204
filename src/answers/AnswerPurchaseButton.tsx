// 解答例: 発展課題「useMutation と invalidateQueries」
// 関数名は課題ファイル(src/mission/)と同じにしてある。写しても、そのまま動く。

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { purchaseProduct, type Product } from '../api/products'
import { PurchaseControl } from '../components/PurchaseControl'

type Props = {
  product: Product
}

export function PurchaseButton({ product }: Props) {
  const queryClient = useQueryClient()

  // 講義のスライドと同じく、分割代入せずに「変数名.mutate()」で呼ぶ形にしている
  const purchase = useMutation({
    // mutationFn: 更新する関数(useQuery の queryFn にあたる)。mutate(product) の product が渡る
    mutationFn: purchaseProduct,
    // 成功したら、['products'] で始まるキャッシュ(一覧・詳細・検索)に「古い」と印を付ける(invalidate)。
    // 表示中のものはすぐに再取得され、在庫の表示が最新になる。
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })

  const message = purchase.isSuccess
    ? '購入しました'
    : purchase.isError
      ? '購入に失敗しました'
      : null

  return (
    <PurchaseControl
      onPurchase={() => purchase.mutate(product)}
      isPurchasing={purchase.isPending}
      soldOut={product.stock <= 0}
      message={message}
    />
  )
}
