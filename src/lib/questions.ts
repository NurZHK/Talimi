import { subjects, GRADES, Grade, Subject, Quiz, Lesson, getSubject } from '../data/content'

export interface QItem { quiz: Quiz; subject: Subject; lessonId: string }
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5)

/** Lessons of a subject for one grade that have questions. */
export const lessonsWithQuiz = (subject: Subject, grade: Grade): Lesson[] =>
  (getSubject(subject)?.units[grade] ?? []).flatMap((u) => u.lessons).filter((l) => l.quiz?.length)

/** Every question of the chosen subjects and grades, for games. */
export function pool(subjectIds: Subject[] | 'all', grades: Grade[] = GRADES): QItem[] {
  const out: QItem[] = []
  for (const s of subjects) {
    if (subjectIds !== 'all' && !subjectIds.includes(s.id)) continue
    const seen = new Set<string>()
    for (const g of s.gradeless ? [1 as Grade] : grades) for (const l of lessonsWithQuiz(s.id, g)) {
      if (seen.has(l.id)) continue; seen.add(l.id)
      for (const quiz of l.quiz!) out.push({ quiz, subject: s.id, lessonId: l.id })
    }
  }
  return out
}

/** A mixed set for an exam or a practice quiz: up to `n` questions, spread over the grade’s lessons. */
export function mixedSet(subject: Subject, grade: Grade, n: number): QItem[] {
  const lessons = shuffle(lessonsWithQuiz(subject, grade))
  const all = lessons.flatMap((l) => shuffle(l.quiz!).map((quiz) => ({ quiz, subject, lessonId: l.id })))
  // round-robin so every lesson is represented
  const byLesson = lessons.map((l) => all.filter((x) => x.lessonId === l.id))
  const out: QItem[] = []
  for (let i = 0; out.length < n; i++) {
    let added = false
    for (const arr of byLesson) if (arr[i] && out.length < n) { out.push(arr[i]); added = true }
    if (!added) break
  }
  return shuffle(out)
}

/** Questions in this grade’s course (used to size the exam). */
export const questionCount = (subject: Subject, grade: Grade) => lessonsWithQuiz(subject, grade).reduce((n, l) => n + (l.quiz?.length ?? 0), 0)
export const EXAM_PASS = 70
export const examKey = (subject: Subject, grade: number) => `exam-${subject}-${grade}`
