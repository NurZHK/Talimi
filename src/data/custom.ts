// Lessons and abstracts written by the admin are stored in Supabase and merged into the built-in course here.
import { subjects, GRADES, Lesson, Unit, Quiz } from './content'

type Tri = { en?: string; kk?: string; ru?: string }
export interface CustomLessonRow { id: string; subject: string; grade: number; title: Tri; learn: Tri | null; visual: string | null; video: string | null; icon: string; xp: number; quiz: unknown }
export interface AbstractRow { id: string; subject: string; grade: number; title: Tri; body: Tri; created_at?: string }

const str = (v: unknown) => (typeof v === 'string' ? v : '')
const loc = (o: Tri | null | undefined) => { const en = str(o?.en); return { en, kk: str(o?.kk) || en, ru: str(o?.ru) || en, tr: en } }
const list = (v: unknown) => (Array.isArray(v) ? v.map(str).filter(Boolean) : [])

/** Turn database JSON into a lesson. Anything malformed is skipped instead of crashing the app. */
function toLesson(row: CustomLessonRow): Lesson | null {
  if (!Array.isArray(row.quiz)) return null
  const quiz: Quiz[] = []
  for (const raw of row.quiz as any[]) {
    const en = list(raw?.options?.en)
    if (en.length < 2 || !loc(raw?.q).en) continue
    const same = (k: 'kk' | 'ru') => { const o = list(raw?.options?.[k]); return o.length === en.length ? o : en }
    quiz.push({ q: loc(raw.q), options: { en, kk: same('kk'), ru: same('ru'), tr: en }, answer: Math.min(Math.max(0, Number(raw.answer) || 0), en.length - 1) })
  }
  if (!quiz.length) return null
  const title = loc(row.title)
  return {
    id: `c_${row.id}`, icon: row.icon || 'BookOpen', xp: row.xp || 30, durationMinutes: Math.max(3, quiz.length * 2),
    title, description: { en: `${quiz.length} questions`, kk: `${quiz.length} сұрақ`, ru: `${quiz.length} вопросов`, tr: `${quiz.length} questions` },
    learn: row.learn?.en ? loc(row.learn) : undefined, visual: row.visual || undefined,
    video: row.video && /^[A-Za-z0-9_-]{11}$/.test(row.video) ? row.video : undefined, quiz,
  }
}

const TEACHER = { en: 'Teacher lessons', kk: 'Мұғалім сабақтары', ru: 'Уроки от учителя', tr: 'Teacher lessons' }

export function applyCustom(rows: CustomLessonRow[]) {
  for (const s of subjects) for (const g of GRADES) {
    const arr = s.units[g]
    for (let i = arr.length - 1; i >= 0; i--) if (arr[i].id.startsWith('custom-')) arr.splice(i, 1) // remove old copies first
  }
  for (const s of subjects) for (const g of GRADES) {
    const lessons = rows.filter((r) => r.subject === s.id && (s.gradeless || r.grade === g)).map(toLesson).filter(Boolean) as Lesson[]
    if (!lessons.length) continue
    const unit: Unit = { id: `custom-${s.id}-${g}`, title: TEACHER, lessons }
    s.units[g] = [...s.units[g].filter((u) => !u.id.startsWith('custom-')), unit]
  }
}
