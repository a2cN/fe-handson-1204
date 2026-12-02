// ============================================================
// ★ 編集するファイル ★ 編集してよいのは src/mission/ の中だけ
//
// ミッション1: useQuery に置き換えて、待ち時間をなくそう
// ミッション2: staleTime を設定して、API の実行回数を減らそう(ミッション1の続き)
// 画面: http://localhost:5173/
// 説明: materials/missions.md
//
// 依頼、やること、クリア条件は、説明のファイル(図つき)と、画面右上の「今やること」にある。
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
