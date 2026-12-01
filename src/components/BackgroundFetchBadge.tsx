import { useIsFetching } from '@tanstack/react-query'

// 商品一覧のキャッシュを表示しながら、裏で再取得しているあいだだけ出す小さな表示。
// 講義の「バックグラウンド再取得: 既存データを残し、小さく更新表示」にあたる。
// 編集しなくてよい(課題のコードを変えずに、裏での再取得を目に見えるようにするための部品)。
//
// 初回の読み込み中は <LoadingView /> が出ているので、この表示は出ない。
// fetch + useEffect のときは TanStack Query を使っていないので、出ない。

export function BackgroundFetchBadge() {
  // 商品一覧(queryKey がちょうど ['products'])を再取得している数。詳細や検索は含めない
  const fetching = useIsFetching({ queryKey: ['products'], exact: true })
  if (fetching === 0) return null
  return (
    <span className="background-fetch" role="status">
      🔄 裏で更新中…
    </span>
  )
}
