import type { Quiz, Lesson, Unit } from './content'

export type Tri = [string, string, string] // [English, Kazakh, Russian]
export const T = ([en, kk, ru]: Tri) => ({ en, kk, ru, tr: en })

/** q(answerIndex, 'question|opt|opt|opt', kk?, ru?) — kk/ru default to the English text (good for numbers and English words). */
export function q(answer: number, en: string, kk?: string, ru?: string): Quiz {
  const sp = (x: string) => x.split('|').filter((p) => p !== '')
  const E = sp(en), K = sp(kk ?? en), R = sp(ru ?? en)
  return {
    answer,
    q: { en: E[0], kk: K[0], ru: R[0], tr: E[0] },
    options: { en: E.slice(1), kk: K.slice(1), ru: R.slice(1), tr: E.slice(1) },
  }
}

export function lesson(id: string, icon: string, title: Tri, xp: number, mins: number, learn: Tri, visual: string, quiz: Quiz[], extra: Partial<Lesson> = {}): Lesson {
  return {
    id, icon, xp, durationMinutes: mins, visual, quiz,
    title: T(title), learn: T(learn),
    description: T([`${quiz.length} quick questions`, `${quiz.length} қысқа сұрақ`, `${quiz.length} коротких вопроса`]),
    ...extra,
  }
}
export const unit = (id: string, title: Tri, lessons: Lesson[]): Unit => ({ id, title: T(title), lessons })
export const CORE: Tri = ['Core lessons', 'Негізгі сабақтар', 'Основные уроки']
