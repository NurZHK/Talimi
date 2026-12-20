import { createContext, useContext, useEffect, useMemo, useRef, useState, ReactNode } from 'react'
import { useProgress } from './ProgressContext'
import { useContent } from './ContentContext'
import { useLang } from '../i18n'
import { subjects } from '../data/content'
import { achievements, Ach, TIER_COLOR } from '../data/achievements'
import { isBirthdayToday } from '../components/ProfileFields'
import { useStats, noteLang } from '../lib/stats'
import { useChess } from '../lib/elo'
import { iconMap } from '../components/icons'
import { beep } from '../lib/sound'
import Burst from '../components/Burst'

const SEEN_KEY = 'talimi_ach_seen_v1'
export interface AchState extends Ach { current: number; unlocked: boolean }
interface Ctx { items: AchState[]; unlockedCount: number; total: number }
const AchContext = createContext<Ctx | undefined>(undefined)

const readSeen = (): string[] | null => { try { const v = localStorage.getItem(SEEN_KEY); return v ? JSON.parse(v) : null } catch { return null } }
const writeSeen = (k: string[]) => { try { localStorage.setItem(SEEN_KEY, JSON.stringify(k)) } catch { /* ignore */ } }

export function AchievementsProvider({ children }: { children: ReactNode }) {
  const progress = useProgress()
  const stats = useStats()
  const chess = useChess()
  const { lang, loc, t } = useLang()
  const { version } = useContent()
  const [queue, setQueue] = useState<AchState[]>([])
  const known = useRef<Set<string>>(new Set(readSeen() ?? []))
  const baseline = useRef(readSeen() === null)

  useEffect(() => { noteLang(lang) }, [lang])

  const items = useMemo<AchState[]>(() => {
    const done = [...progress.ids].filter((id) => !id.startsWith('exam-'))
    const subjectOf = new Map<string, string>()
    for (const s of subjects) for (const u of Object.values(s.units).flat()) for (const l of u.lessons) subjectOf.set(l.id, s.id)
    const exams = [...progress.ids].filter((id) => id.startsWith('exam-'))
    const ctx = {
      xp: progress.xp, streak: progress.streak, lessons: done.length,
      subjects: new Set(done.map((id) => subjectOf.get(id)).filter(Boolean)).size,
      perfect: done.filter((id) => (progress.scores[id] ?? 0) >= 100).length,
      exams: exams.length, examPerfect: exams.filter((id) => (progress.scores[id] ?? 0) >= 100).length,
      birthdayToday: isBirthdayToday(progress.profile.birth), profileSet: Boolean(progress.profile.grade), stats, chessPeak: chess.games > 0 ? chess.peak : 0,
    }
    // Once unlocked, an achievement stays unlocked (even a birthday one, or after a streak breaks).
    return achievements.map((a) => { const current = a.value(ctx); return { ...a, current, unlocked: current >= a.target || known.current.has(a.key) } })
  }, [progress.ids, progress.xp, progress.streak, progress.scores, progress.profile, stats, chess.peak, chess.games, version])

  useEffect(() => {
    if (progress.loading) return
    const now = items.filter((i) => i.unlocked)
    if (baseline.current) { baseline.current = false; known.current = new Set(now.map((i) => i.key)); writeSeen([...known.current]); return } // no pop-ups for progress made before this feature
    const fresh = now.filter((i) => !known.current.has(i.key))
    if (!fresh.length) return
    fresh.forEach((i) => known.current.add(i.key)); writeSeen([...known.current])
    setQueue((q) => [...q, ...fresh]); beep('win')
  }, [items, progress.loading])

  useEffect(() => {
    if (!queue.length) return
    const id = setTimeout(() => setQueue((q) => q.slice(1)), 4500)
    return () => clearTimeout(id)
  }, [queue])

  const value = useMemo(() => ({ items, unlockedCount: items.filter((i) => i.unlocked).length, total: items.length }), [items])
  const top = queue[0]
  const Icon = top ? iconMap[top.icon] || iconMap.Star : null

  return (
    <AchContext.Provider value={value}>
      {children}
      {top && Icon && (
        <div role="status" aria-live="polite" key={top.key} className="fixed left-1/2 z-[90] -translate-x-1/2 w-[min(92vw,26rem)] toast-in" style={{ top: 'max(0.75rem, env(safe-area-inset-top))' }}>
          <div className="card !rounded-2xl p-3 pr-4 flex items-center gap-3 shadow-2xl" style={{ borderColor: TIER_COLOR[top.tier] }}>
            <div className="relative w-14 h-14 rounded-full flex items-center justify-center flex-none text-talimi-dark" style={{ background: TIER_COLOR[top.tier] }}>
              <Icon size={28} /><Burst />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wide" style={{ color: TIER_COLOR[top.tier] }}>{t('ach_unlocked')}</p>
              <p className="font-extrabold truncate">{loc(top.name)}</p>
              <p className="text-xs text-talimi-muted truncate">{loc(top.desc)}</p>
            </div>
          </div>
        </div>
      )}
    </AchContext.Provider>
  )
}

export function useAchievements() {
  const c = useContext(AchContext)
  if (!c) throw new Error('useAchievements must be used within AchievementsProvider')
  return c
}
