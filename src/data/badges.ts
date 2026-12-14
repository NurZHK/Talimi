import type { Key } from '../i18n'

export interface Stats { xp: number; streak: number; lessons: number; ids: Set<string> }
export interface BadgeDef { key: string; icon: string; name: Key; hint: Key; test: (s: Stats) => boolean }

const has = (s: Stats, ids: string[]) => ids.every((i) => s.ids.has(i))

export const badges: BadgeDef[] = [
  { key: 'first', icon: 'Rocket', name: 'b_first', hint: 'b_first_h', test: (s) => s.lessons >= 1 },
  { key: 'streak3', icon: 'Flame', name: 'b_streak', hint: 'b_streak_h', test: (s) => s.streak >= 3 },
  { key: 'xp100', icon: 'Zap', name: 'b_xp', hint: 'b_xp_h', test: (s) => s.xp >= 100 },
  { key: 'math', icon: 'Calculator', name: 'b_math', hint: 'b_math_h', test: (s) => has(s, ['m1-count', 'm1-compare', 'm1-teens', 'm1-add', 'm1-sub', 'm1-shapes']) },
  { key: 'sci', icon: 'FlaskConical', name: 'b_sci', hint: 'b_sci_h', test: (s) => has(s, ['s1-living', 's1-senses', 's1-animals', 's1-weather']) },
  { key: 'ten', icon: 'Trophy', name: 'b_ten', hint: 'b_ten_h', test: (s) => s.lessons >= 10 },
]

/** 100 XP per level. */
export const levelOf = (xp: number) => ({ level: Math.floor(xp / 100) + 1, into: xp % 100 })
