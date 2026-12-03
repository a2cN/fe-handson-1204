import { useState, useSyncExternalStore } from 'react'
import { useLocation } from 'react-router'
import { badgeStore } from './badges'
import { CurrentMission } from './CurrentMission'
import { missions, type Mission } from './missions'

// バッジの列と「判定する」ボタン(編集しなくてよい)。
// 判定の結果(条件のチェックリスト)は、ボタンを押したときだけ表示する。

type Result = {
  mission: Mission
  checks: { label: string; passed: boolean }[]
  cleared: boolean
}

export function JudgePanel() {
  const earned = useSyncExternalStore(badgeStore.subscribe, badgeStore.getSnapshot)
  const [results, setResults] = useState<Result[] | null>(null)
  const [newlyCleared, setNewlyCleared] = useState<string[]>([])
  const [animating, setAnimating] = useState<string[]>([])
  // バッジを押して選んだ課題。未選択なら、まだクリアしていない最初の課題を「今やること」にする
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const isAnswerPage = useLocation().pathname.startsWith('/answers')

  const firstUncleared = missions.find((m) => !earned.includes(m.id)) ?? null
  const current = missions.find((m) => m.id === selectedId) ?? firstUncleared

  // 解答例のページでは、バッジも「判定する」も出さない(答えを動かしてクリアしても意味がないため)
  if (isAnswerPage) {
    return (
      <section className="judge-panel" aria-label="判定">
        <p className="judge-answer-note">解答例のページです。判定は、自分のコード(http://localhost:5173/)で行います。</p>
      </section>
    )
  }

  const judge = () => {
    const next = missions.map((mission) => {
      const checks = mission.checks.map((c) => ({ label: c.label, passed: c.passed() }))
      return { mission, checks, cleared: checks.every((c) => c.passed) }
    })
    const cleared = next
      .filter((r) => r.cleared && !earned.includes(r.mission.id))
      .map((r) => r.mission.id)
    badgeStore.add(cleared)
    setNewlyCleared(cleared)
    setResults(next)
  }

  const close = () => {
    // 閉じたときに、新しく獲得したバッジの ✅ を動かし、「今やること」を次の課題に進める
    setAnimating(newlyCleared)
    setSelectedId(null)
    setResults(null)
  }

  const cards = results?.filter((r) => newlyCleared.includes(r.mission.id)) ?? []
  const remaining = results?.filter((r) => !earned.includes(r.mission.id)) ?? []

  return (
    <section className="judge-panel" aria-label="判定">
      <CurrentMission
        mission={current}
        index={current ? missions.indexOf(current) : missions.length}
        total={missions.length}
        isCleared={current ? earned.includes(current.id) : true}
      />

      <ul className="badges" aria-label="バッジ(押すと、その課題を表示)">
        {missions.map((m) => {
          const got = earned.includes(m.id)
          return (
            <li key={m.id}>
              <button
                type="button"
                className={`badge ${got ? 'badge-earned' : ''} ${current?.id === m.id ? 'badge-current' : ''}`}
                title={m.title}
                onClick={() => setSelectedId(m.id)}
              >
              <span className="badge-label">{m.badge}</span>
              {got && (
                <span
                  className={`badge-check ${animating.includes(m.id) ? 'badge-check-new' : ''}`}
                  aria-label="クリア"
                >
                  ✅
                </span>
              )}
              </button>
            </li>
          )
        })}
      </ul>

      <button type="button" className="btn btn-primary judge-button" onClick={judge}>
        判定する
      </button>
      {earned.length > 0 && (
        <button type="button" className="link-button judge-reset" onClick={() => badgeStore.reset()}>
          バッジをリセット
        </button>
      )}

      {results && (
        <div className="judge-overlay" role="dialog" aria-modal="true" aria-label="判定の結果">
          <div className="judge-dialog">
            {cards.map((r) => (
              <article key={r.mission.id} className="clear-card">
                <p className="clear-card-label">CLEAR!</p>
                <h2>{r.mission.title}</h2>
                <ul>
                  {r.checks.map((c) => (
                    <li key={c.label}>✅ {c.label}</li>
                  ))}
                </ul>
                <p className="clear-card-learned">
                  <strong>学んだこと:</strong> {r.mission.learned}
                </p>
              </article>
            ))}

            {cards.length === 0 && <p className="judge-message">新しくクリアした課題はありません。</p>}

            {remaining.length > 0 && (
              <div className="judge-remaining">
                <h3>まだクリアしていない課題</h3>
                {remaining.map((r) => (
                  <div key={r.mission.id}>
                    <p className="judge-mission-title">{r.mission.title}</p>
                    <ul>
                      {r.checks.map((c) => (
                        <li key={c.label}>
                          {c.passed ? '✅' : '⬜'} {c.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            <button type="button" className="btn btn-primary" onClick={close}>
              閉じる
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
