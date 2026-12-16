import { math1, math2, sci1, sci2 } from './curriculum'
import { mathUnits } from './math'
import { scienceUnits } from './science'
import { ictUnits } from './ict'
import { languageUnits } from './language'
import { chessUnits } from './chess'
import { geographyUnits, historyUnits, kazakhUnits } from './humanities'
import { logicUnits } from './logic'

export type Grade = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11
export const GRADES: Grade[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
export type Subject = 'math' | 'science' | 'language' | 'ict' | 'chess' | 'geography' | 'history' | 'kazakh' | 'logic'
export const SUBJECT_IDS: Subject[] = ['math', 'science', 'language', 'ict', 'chess', 'geography', 'history', 'kazakh', 'logic']

type Loc = { en: string; kk: string; ru: string; tr: string }

export interface Quiz {
  q: Loc
  options: Record<'en' | 'kk' | 'ru' | 'tr', string[]>
  answer: number // index of the correct option
}

export interface Lesson {
  id: string
  title: Loc
  description: Loc
  xp: number
  durationMinutes: number
  icon?: string
  quiz?: Quiz[]
  learn?: Loc // short explanation shown before the quiz
  visual?: string // big picture line shown with the explanation (use :sticker: tokens)
  video?: string // optional YouTube video id, e.g. 'dQw4w9WgXcQ'
  demo?: 'chess' // interactive helper shown in the learn step
}

export interface Unit {
  id: string
  title: Loc
  lessons: Lesson[]
}

export interface SubjectContent {
  id: Subject
  name: Loc
  icon: string // lucide icon name
  color: string
  gradeless?: boolean // same course for every grade (chess)
  units: Record<Grade, Unit[]>
}

const make = (by: Partial<Record<number, Unit[]>>): Record<Grade, Unit[]> =>
  Object.fromEntries(GRADES.map((g) => [g, by[g] ?? []])) as Record<Grade, Unit[]>

export const subjects: SubjectContent[] = [
  { id: 'math', name: { en: 'Math', kk: 'Математика', ru: 'Математика', tr: 'Matematik' }, icon: 'Calculator', color: '#F97316', units: make({ 1: math1, 2: math2, ...mathUnits }) },
  { id: 'science', name: { en: 'Science', kk: 'Жаратылыстану', ru: 'Естествознание', tr: 'Fen Bilimleri' }, icon: 'FlaskConical', color: '#34D399', units: make({ 1: sci1, 2: sci2, ...scienceUnits }) },
  { id: 'language', name: { en: 'Language', kk: 'Тіл (ағылшын)', ru: 'Язык (английский)', tr: 'Dil (İngilizce)' }, icon: 'Languages', color: '#A78BFA', units: make(languageUnits) },
  { id: 'ict', name: { en: 'ICT', kk: 'Информатика', ru: 'Информатика', tr: 'Bilişim' }, icon: 'Cpu', color: '#22D3EE', units: make(ictUnits) },
  { id: 'chess', name: { en: 'Chess', kk: 'Шахмат', ru: 'Шахматы', tr: 'Satranç' }, icon: 'Crown', color: '#E2E8F0', gradeless: true, units: make(Object.fromEntries(GRADES.map((g) => [g, chessUnits]))) },
  { id: 'geography', name: { en: 'Geography', kk: 'География', ru: 'География', tr: 'Coğrafya' }, icon: 'Globe', color: '#38BDF8', units: make(geographyUnits) },
  { id: 'history', name: { en: 'History', kk: 'Тарих', ru: 'История', tr: 'Tarih' }, icon: 'Clock', color: '#D97706', units: make(historyUnits) },
  { id: 'kazakh', name: { en: 'Kazakh language', kk: 'Қазақ тілі', ru: 'Казахский язык', tr: 'Kazakça' }, icon: 'BookText', color: '#2DD4BF', units: make(kazakhUnits) },
  { id: 'logic', name: { en: 'Logic', kk: 'Логика', ru: 'Логика', tr: 'Mantık' }, icon: 'Puzzle', color: '#F472B6', units: make(logicUnits) },
]

export function getSubject(id?: string) {
  return subjects.find((s) => s.id === id)
}

/** The grade a lesson belongs to (chess lessons belong to every grade, so this returns 1). */
export function gradeOfLesson(subject: SubjectContent, lessonId: string): Grade {
  return GRADES.find((g) => subject.units[g].some((u) => u.lessons.some((l) => l.id === lessonId))) ?? 1
}

export function lessonsFor(subject: SubjectContent, grade: Grade): Lesson[] {
  return subject.units[grade].flatMap((u) => u.lessons)
}
