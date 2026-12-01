// ============================================================
// ★ 編集するファイル ★ 編集してよいのは src/mission/ の中だけ
//
// 発展2: 検索条件を Query Key に含める
// 画面: http://localhost:5173/search(画面上部の「検索」)
// 説明: materials/advanced.md(このコメントと同じ内容)
//
// 依頼(店長より):
//   「検索で何を入れても全部の商品が出てくるって、お客さんから言われたよ」
//   すでに useQuery を使っているのに、キーワードを入れて検索しても結果が変わらない。壊れている!
//   原因は queryKey。今は ['products', 'search'] で、キーワードが入っていない。
//   Query Key が同じなら「同じデータ」とみなすので、最初に取ったキャッシュを返し続けている。
//   → キーワードを変えたら、結果も変わるように直そう!
// やること:
//   1. queryKey に keyword を足す
// 確かめよう:
//   「マウス」→「オーディオ」と検索して、結果が変わる。もう一度「マウス」で、すぐに表示される
// クリア条件:
//   - 2種類以上のキーワードで検索し、キーワードごとに別のキャッシュができている
//     (queryKey にキーワードが含まれている)
//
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
