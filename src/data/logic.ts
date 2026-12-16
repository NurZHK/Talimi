// Logic & puzzles, Grades 1–11. Generated, so every practice round is new.
import type { Unit, Quiz } from './content'
import { lesson, unit, CORE } from './helpers'
import { r, shuffle, build, num } from './math'

function pattern(g: number): Quiz {
  const kind = g <= 3 ? r(0, 1) : g <= 6 ? r(0, 3) : r(0, 5)
  let t: number[] = []
  const d = g <= 2 ? r(1, 3) : r(2, 9), a = r(1, 20)
  if (kind === 0) t = [0, 1, 2, 3, 4].map((i) => a + d * i)
  else if (kind === 1) { const s = r(30, 60); t = [0, 1, 2, 3, 4].map((i) => s - d * i) }
  else if (kind === 2) { const b = r(2, 3), s = r(1, 4); t = [0, 1, 2, 3, 4].map((i) => s * b ** i) }
  else if (kind === 3) { const p = r(1, 4), q = r(2, 6); t = [a]; for (let i = 1; i < 5; i++) t.push(t[i - 1] + (i % 2 ? p : q)) }
  else if (kind === 4) { const n = r(1, 5); t = [0, 1, 2, 3, 4].map((i) => (n + i) ** 2) }
  else { const x = r(1, 4), y = r(2, 5); t = [x, y]; for (let i = 2; i < 5; i++) t.push(t[i - 1] + t[i - 2]) }
  return num(`${t.slice(0, 4).join(', ')}, ?`, t[4])
}

function oddOne(g: number): Quiz {
  const k = r(2, g <= 4 ? 5 : 9), good = Array.from(new Set([r(1, 12), r(1, 12), r(1, 12), r(1, 12)])).map((m) => k * m)
  while (good.length < 4) good.push(k * (r(13, 20)))
  let bad = k * r(1, 12) + r(1, k - 1); while (good.includes(bad)) bad += 1; if (bad % k === 0) bad += 1
  const list = shuffle([...good.slice(0, 4), bad]).join(', ')
  return build(`${list}.  Odd one out?`, String(bad), good.slice(0, 3).map(String), `${list}.  Артығын тап.`, `${list}.  Найди лишнее.`)
}

const many = (n: number, f: () => Quiz) => Array.from({ length: n }, f)
export const logicUnits: Record<number, Unit[]> = Object.fromEntries(Array.from({ length: 11 }, (_, i) => {
  const g = i + 1, xp = 20 + g * 4
  return [g, [unit(`logic-g${g}`, CORE, [
    lesson(`lg${g}-seq`, 'Puzzle', ['Number patterns', 'Сан заңдылықтары', 'Числовые закономерности'], xp, 6,
      ['Look for the rule that turns each number into the next one: add, subtract, multiply… then use it for the next number.', 'Әр санды келесіге айналдыратын ережені тап: қосу, азайту, көбейту… сосын келесі санды тап.', 'Найди правило, по которому одно число переходит в следующее: прибавить, вычесть, умножить… и примени его.'],
      '2, 4, 6, 8, ?', many(4, () => pattern(g))),
    lesson(`lg${g}-odd`, 'Target', ['Odd one out', 'Артығын тап', 'Найди лишнее'], xp, 6,
      ['Find what most numbers have in common (for example, all are multiples of 3). The one that breaks the rule is the odd one out.', 'Көп сандарға ортақ қасиетті тап (мысалы, бәрі 3-ке еселік). Ережені бұзатын сан — артық сан.', 'Найди, что общего у большинства чисел (например, все кратны 3). Число, нарушающее правило, — лишнее.'],
      '3, 6, 9, 10, 12', many(4, () => oddOne(g))),
  ])]]
}))
