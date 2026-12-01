// ============================================================
// ★ 編集するファイル ★ 編集してよいのは src/mission/ の中だけ
//
// 発展3: TanStack Query Devtools を使う
// 画面: どのミッションの画面でも
// 説明: materials/advanced.md(このコメントと同じ内容)
//
// 依頼(先輩エンジニアより):
//   「キャッシュの中身、目で見られると便利だよ。Devtools を入れてみたら?」
//   キャッシュに今何が入っていて、どれが fresh(新鮮)でどれが stale(古い)なのか、外から見えない。
//   → ReactQueryDevtools を表示して、キャッシュの中身をのぞいてみよう!
// やること:
//   1. @tanstack/react-query-devtools から ReactQueryDevtools を読み込む(パッケージはもう入っている)
//   2. return null の代わりに <ReactQueryDevtools buttonPosition="bottom-left" /> を返す
//      (画面の右側にはリクエストの欄があるので、ボタンは左下に出す)
// 確かめよう:
//   左下のボタンを押すとキャッシュの一覧が開く。["products"] を選ぶと、データと fresh / stale が見える。
//   ミッション2の staleTime の30秒がたつと、fresh から stale に変わる。
// クリア条件:
//   - 画面の左下に Devtools のボタンが出て、開くとキャッシュの一覧(["products"] など)が見える
//
// このミッションは「判定する」の対象外。自分の目で確かめる。
// ============================================================

export function DevtoolsSetup() {
  return null
}
