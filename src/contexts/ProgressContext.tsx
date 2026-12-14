import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'
import type { Stats } from '../data/badges'

const GUEST_KEY = 'talimi_guest_v1'
interface Saved { xp: number; streak: number; last: string; ids: string[]; scores: Record<string, number> }
const blank: Saved = { xp: 0, streak: 0, last: '', ids: [], scores: {} }

function readGuest(): Saved {
  try { return { ...blank, ...JSON.parse(localStorage.getItem(GUEST_KEY) || '{}') } } catch { return blank }
}

interface Ctx extends Stats {
  scores: Record<string, number>
  loading: boolean
  signedIn: boolean
  /** Returns the XP actually earned (0 when replaying a finished lesson). */
  complete: (lessonId: string, xp: number, score: number) => Promise<number>
}
const ProgressContext = createContext<Ctx | undefined>(undefined)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { user, configured } = useAuth()
  const [data, setData] = useState<Saved>(blank)
  const [loading, setLoading] = useState(true)
  const remote = Boolean(user && configured)

  const load = useCallback(async () => {
    if (!remote || !user) { setData(readGuest()); setLoading(false); return }
    const [p, l] = await Promise.all([
      supabase.from('profiles').select('xp,streak').eq('id', user.id).maybeSingle(),
      supabase.from('lesson_progress').select('lesson_key,best_score').eq('user_id', user.id),
    ])
    setData({ xp: p.data?.xp ?? 0, streak: p.data?.streak ?? 0, last: '', ids: (l.data ?? []).map((r: any) => r.lesson_key), scores: Object.fromEntries((l.data ?? []).map((r: any) => [r.lesson_key, r.best_score])) })
    setLoading(false)
  }, [remote, user])

  useEffect(() => { setLoading(true); load() }, [load])

  const complete = useCallback(async (lessonId: string, xp: number, score: number) => {
    const first = !data.ids.includes(lessonId)
    const gained = first ? xp : 0
    if (remote) {
      await supabase.rpc('complete_lesson', { p_lesson_key: lessonId, p_xp: xp, p_score: score })
      await load()
      return gained
    }
    const today = new Date().toDateString()
    const yesterday = new Date(Date.now() - 864e5).toDateString()
    const next: Saved = {
      xp: data.xp + gained,
      streak: data.last === today ? data.streak : data.last === yesterday ? data.streak + 1 : 1,
      last: today,
      ids: first ? [...data.ids, lessonId] : data.ids,
      scores: { ...data.scores, [lessonId]: Math.max(score, data.scores[lessonId] ?? 0) },
    }
    try { localStorage.setItem(GUEST_KEY, JSON.stringify(next)) } catch { /* storage may be blocked */ }
    setData(next)
    return gained
  }, [data, remote, load])

  const value = useMemo<Ctx>(() => ({
    xp: data.xp, streak: data.streak, lessons: data.ids.length, ids: new Set(data.ids), scores: data.scores,
    loading, signedIn: remote, complete,
  }), [data, loading, remote, complete])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const c = useContext(ProgressContext)
  if (!c) throw new Error('useProgress must be used within ProgressProvider')
  return c
}
