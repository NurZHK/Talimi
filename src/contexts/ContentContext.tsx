import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'
import { applyCustom, AbstractRow, CustomLessonRow } from '../data/custom'

/** Only this account can open admin mode. The database enforces it too (see supabase/migration_v4.sql). */
export const ADMIN_EMAIL = 'nur.games.dev@gmail.com'

interface Ctx {
  isAdmin: boolean
  adminChecked: boolean
  lessonRows: CustomLessonRow[]
  abstracts: AbstractRow[]
  /** Changes whenever teacher content is (re)loaded, so pages that read the course re-render. */
  version: number
  refresh: () => Promise<void>
}
const ContentContext = createContext<Ctx | undefined>(undefined)

export function ContentProvider({ children }: { children: ReactNode }) {
  const { user, configured } = useAuth()
  const [lessonRows, setLessonRows] = useState<CustomLessonRow[]>([])
  const [abstracts, setAbstracts] = useState<AbstractRow[]>([])
  const [version, setVersion] = useState(0)
  const [isAdmin, setIsAdmin] = useState(false)
  const [adminChecked, setAdminChecked] = useState(false)

  const refresh = useCallback(async () => {
    if (!configured) return
    const [l, a] = await Promise.all([
      supabase.from('custom_lessons').select('*').order('created_at', { ascending: true }),
      supabase.from('abstracts').select('*').order('created_at', { ascending: false }),
    ])
    if (!l.error && l.data) { applyCustom(l.data as CustomLessonRow[]); setLessonRows(l.data as CustomLessonRow[]) }
    if (!a.error && a.data) setAbstracts(a.data as AbstractRow[])
    setVersion((v) => v + 1)
  }, [configured])

  useEffect(() => { refresh() }, [refresh])

  useEffect(() => {
    let off = false
    setAdminChecked(false)
    if (!user || !configured || user.email?.toLowerCase() !== ADMIN_EMAIL) { setIsAdmin(false); setAdminChecked(true); return }
    supabase.rpc('is_admin').then(({ data, error }) => { if (!off) { setIsAdmin(!error && data === true); setAdminChecked(true) } })
    return () => { off = true }
  }, [user, configured])

  const value = useMemo(() => ({ isAdmin, adminChecked, lessonRows, abstracts, version, refresh }), [isAdmin, adminChecked, lessonRows, abstracts, version, refresh])
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent() {
  const c = useContext(ContentContext)
  if (!c) throw new Error('useContent must be used within ContentProvider')
  return c
}
