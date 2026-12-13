export interface BadgeDef { key: string; icon: string; name: string; hint: string; test: (s: Stats) => boolean }
export interface Stats { xp: number; streak: number; lessons: number; ids: Set<string> }

const has = (s: Stats, ids: string[]) => ids.every((i) => s.ids.has(i))

export const badges: BadgeDef[] = [
  { key: 'first', icon: 'Rocket', name: 'Lift-off', hint: 'Finish your first lesson', test: (s) => s.lessons >= 1 },
  { key: 'streak3', icon: 'Flame', name: 'On fire', hint: 'Keep a 3-day streak', test: (s) => s.streak >= 3 },
  { key: 'xp100', icon: 'Zap', name: '100 XP', hint: 'Earn 100 XP', test: (s) => s.xp >= 100 },
  { key: 'math', icon: 'Calculator', name: 'Math star', hint: 'Finish all Math Grade 1', test: (s) => has(s, ['m1-count', 'm1-compare', 'm1-add', 'm1-sub', 'm1-shapes']) },
  { key: 'sci', icon: 'FlaskConical', name: 'Young scientist', hint: 'Finish all Science Grade 1', test: (s) => has(s, ['s1-living', 's1-senses', 's1-weather']) },
  { key: 'ten', icon: 'Trophy', name: 'Ten lessons', hint: 'Finish 10 lessons', test: (s) => s.lessons >= 10 },
]
