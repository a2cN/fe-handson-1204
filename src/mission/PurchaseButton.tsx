// ============================================================
// ★ 編集するファイル ★ 編集してよいのは src/mission/ の中だけ
//
// 発展4: useMutation と invalidateQueries(前提: 発展1)
// 画面: 商品詳細の「購入する」ボタン
// 説明: materials/advanced.md
//
// 依頼、やること、クリア条件は、説明のファイル(図つき)と、画面右上の「今やること」にある。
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
