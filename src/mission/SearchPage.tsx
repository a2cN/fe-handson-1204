// ============================================================
// ★ 編集するファイル ★ 編集してよいのは src/mission/ の中だけ
//
// 発展2: 検索条件を Query Key に含める
// 画面: http://localhost:5173/search(画面上部の「検索」)
// 説明: materials/advanced.md
//
// 依頼、やること、クリア条件は、説明のファイル(図つき)と、画面右上の「今やること」にある。
// できたら、画面を操作してから、右の欄の「判定する」を押す。
// ============================================================

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { searchProducts } from '../api/products'
import { ErrorView } from '../components/ErrorView'
import { LoadingView } from '../components/LoadingView'
import { ProductList } from '../components/ProductList'
import { SearchForm } from '../components/SearchForm'

export function SearchPage() {
  const [keyword, setKeyword] = useState('')

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['products', 'search'],
    queryFn: () => searchProducts(keyword),
  })

  return (
    <section>
      <SearchForm defaultValue={keyword} onSearch={setKeyword} />
      {isPending && <LoadingView />}
      {isError && <ErrorView error={error} />}
      {data && <ProductList products={data} title={keyword ? `「${keyword}」の検索結果` : "すべての商品"} />}
    </section>
  )
}
