// 課題ごとの判定条件と、クリアのカードに出す文面。

import { judgeEvents } from './events'
import {
  countSearchKeywordsCached,
  hasDetailQueryWithId,
  hasDevtoolsOnScreen,
  hasListData,
  hasRefetchAfterPurchase,
  hasSuccessfulMutation,
} from './inspect'

export type Check = {
  label: string
  passed: () => boolean
}

export type Mission = {
  id: string
  badge: string
  title: string
  /** 必須(ミッション1・2)か */
  required: boolean
  /** 「今やること」に出す、ひとことの目標 */
  goal: string
  /** 編集するファイル */
  file: string
  /** 説明の資料 */
  doc: string
  /** 判定の前にする操作の手順 */
  steps: string[]
  learned: string
  checks: Check[]
}

const keywords = () => judgeEvents.keywords()

export const missions: Mission[] = [
  {
    id: 'mission1',
    badge: 'M1',
    title: 'ミッション1: useQuery に置き換えて、待ち時間をなくそう',
    required: true,
    goal: '店長の依頼: 一覧に戻るたびに待たされるのを、なんとかしよう',
    file: 'src/mission/ProductListPage.tsx',
    doc: 'materials/missions.md',
    steps: [
      'まず今のまま、一覧 → 商品 → 「一覧へ戻る」と操作し、3秒待たされるのを確かめる',
      'useQuery に書き換えたら、ページを再読み込みして、最初だけ読み込み中が出るのを確かめる',
      'もう一度、一覧 → 商品 → 「一覧へ戻る」と操作して、すぐに一覧が出たら、「判定する」を押す',
    ],
    learned: 'useQuery は queryKey と queryFn を渡すだけで、通信状態・結果をまとめて扱い、取ってきたデータをキャッシュして使い回せる。',
    checks: [
      { label: 'useQuery で商品一覧を取得している', passed: () => hasListData(keywords()) },
      { label: '読み込み中の表示が出た', passed: () => judgeEvents.has('list-loading-shown') },
      {
        label: '一覧 → 詳細 → 一覧と戻ったとき、読み込み中を挟まずに一覧が出た',
        passed: () => judgeEvents.has('list-returned-from-cache'),
      },
    ],
  },
  {
    id: 'mission2',
    badge: 'M2',
    title: 'ミッション2: staleTime を設定して、API の実行回数を減らそう',
    required: true,
    goal: 'バックエンド担当の依頼: 一覧の API を呼ぶ回数を減らそう',
    file: 'src/mission/ProductListPage.tsx',
    doc: 'materials/missions.md',
    steps: [
      'まず今のまま、一覧 → 商品 → 「一覧へ戻る」と操作する',
      '「裏で更新中…」が出て、右の欄の GET /products が増えるのを確かめる',
      'staleTime を設定したら、同じ操作をもう一度する',
      '「裏で更新中…」が出ず、リクエストも増えなくなったら、「判定する」を押す',
    ],
    learned: 'staleTime は「新鮮とみなす期間」。その間は、画面を開き直しても再取得しない。',
    checks: [
      {
        label: '一覧 → 詳細 → 一覧と戻ったとき、一覧のリクエストが増えなかった',
        passed: () => judgeEvents.has('list-returned-without-refetch'),
      },
    ],
  },
  {
    id: 'advanced1',
    badge: '発1',
    title: '発展1: 商品詳細を useQuery に置き換える',
    required: false,
    goal: '同じチームのエンジニアの依頼: 商品詳細も useQuery にしておこう',
    file: 'src/mission/ProductDetailPage.tsx',
    doc: 'materials/advanced.md',
    steps: ['コードを書き換えたら、一覧から商品を開く', '詳細が表示されたら、「判定する」を押す'],
    learned: 'queryKey に id を含めると、商品ごとに別々のキャッシュになる。',
    checks: [
      {
        label: '商品詳細を useQuery で取得している(キーに商品の id を含む)',
        passed: hasDetailQueryWithId,
      },
    ],
  },
  {
    id: 'advanced2',
    badge: '発2',
    title: '発展2: 検索条件を Query Key に含める',
    required: false,
    goal: '店長の依頼: 検索で、キーワードに合う商品が出るようにしよう',
    file: 'src/mission/SearchPage.tsx',
    doc: 'materials/advanced.md',
    steps: [
      '画面上部の「検索」を開き、今は結果が変わらないことを確かめる',
      'コードを直したら、2種類のキーワードで検索する(例: マウス、オーディオ)',
      '結果が変わったら、「判定する」を押す',
    ],
    learned: 'queryKey に検索条件を含めると、条件が変わったときに自動で再取得し、条件ごとにキャッシュされる。',
    checks: [
      {
        label: '2種類以上のキーワードで検索し、それぞれ別のキャッシュができた',
        passed: () => countSearchKeywordsCached(keywords()) >= 2,
      },
    ],
  },
  {
    id: 'advanced3',
    badge: '発3',
    title: '発展3: TanStack Query Devtools を使う',
    required: false,
    goal: '先輩エンジニアの依頼: キャッシュの中身を目で見られるようにしよう',
    file: 'src/mission/DevtoolsSetup.tsx',
    doc: 'materials/advanced.md',
    steps: [
      'コードを書き換えたら、画面の左下に Devtools のボタンが出るのを確かめる',
      'ボタンを押して、キャッシュの一覧が見えたら、「判定する」を押す',
    ],
    learned: 'Devtools を使うと、キャッシュの中身と、fresh / stale などの状態を目で確かめられる。',
    checks: [{ label: 'Devtools が画面に出ている', passed: hasDevtoolsOnScreen }],
  },
  {
    id: 'advanced4',
    badge: '発4',
    title: '発展4: useMutation と invalidateQueries',
    required: false,
    goal: '店長の依頼: 購入したら、在庫の表示が減るようにしよう',
    file: 'src/mission/PurchaseButton.tsx',
    doc: 'materials/advanced.md',
    steps: [
      '商品詳細で「購入する」を押し、今は在庫の表示が変わらないことを確かめる',
      'コードを直したら、もう一度「購入する」を押す',
      '在庫の表示が減ったら、「判定する」を押す',
    ],
    learned: '更新のあとに invalidateQueries で関連するキャッシュに「古い」と印を付けると、表示が最新のデータに変わる。',
    checks: [
      { label: 'useMutation で購入した', passed: hasSuccessfulMutation },
      { label: '購入のあと、商品データが再取得された', passed: hasRefetchAfterPurchase },
    ],
  },
]
