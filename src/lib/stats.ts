import { useSyncExternalStore } from 'react'

/** Counters that only live on this device (games, posts, language switches…). Lesson and XP progress live in the account. */
export interface GameStats {
  quickBest: number; blitzBest: number; memoryWins: number; memoryBestMoves: number
  chessWins: number; chessHardWins: number; puzzles: number; posts: number
  night: number; early: number; langs: string[]
}
const KEY = 'talimi_stats_v1'
const blank: GameStats = { quickBest: 0, blitzBest: 0, memoryWins: 0, memoryBestMoves: 0, chessWins: 0, chessHardWins: 0, puzzles: 0, posts: 0, night: 0, early: 0, langs: [] }

function read(): GameStats { try { return { ...blank, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return blank } }
let cache = read()
const listeners = new Set<() => void>()
function commit(next: GameStats) { cache = next; try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* ignore */ } listeners.forEach((l) => l()) }

export const getStats = () => cache
export const bump = (k: 'memoryWins' | 'chessWins' | 'chessHardWins' | 'puzzles' | 'posts' | 'night' | 'early', n = 1) => commit({ ...cache, [k]: cache[k] + n })
export const setMax = (k: 'quickBest' | 'blitzBest', v: number) => { if (v > cache[k]) commit({ ...cache, [k]: v }) }
export const setBestMoves = (v: number) => { if (!cache.memoryBestMoves || v < cache.memoryBestMoves) commit({ ...cache, memoryBestMoves: v }) }
export const noteLang = (l: string) => { if (!cache.langs.includes(l)) commit({ ...cache, langs: [...cache.langs, l] }) }
/** Called when a lesson is finished, to remember night owls and early birds. */
export function noteLessonTime() { const h = new Date().getHours(); if (h >= 22 || h < 5) bump('night'); else if (h >= 5 && h < 8) bump('early') }

export function useStats() {
  return useSyncExternalStore((cb) => { listeners.add(cb); return () => { listeners.delete(cb) } }, getStats, getStats)
}
