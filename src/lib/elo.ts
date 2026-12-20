import { useSyncExternalStore } from 'react'
import { supabase, isSupabaseConfigured } from './supabase'

/** Your chess rating (Elo). Kept on this device, and sent to your account when you are signed in. */
export interface ChessRecord { rating: number; peak: number; games: number; wins: number; losses: number; draws: number; history: number[]; vs: Record<string, { w: number; l: number; d: number }> }
const KEY = 'talimi_chess_v1'
export const START_RATING = 800
const blank: ChessRecord = { rating: START_RATING, peak: START_RATING, games: 0, wins: 0, losses: 0, draws: 0, history: [START_RATING], vs: {} }

function read(): ChessRecord { try { return { ...blank, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return blank } }
let cache = read()
const listeners = new Set<() => void>()
function commit(next: ChessRecord) { cache = next; try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* ignore */ } listeners.forEach((l) => l()) }

export const getChess = () => cache
export const useChess = () => useSyncExternalStore((cb) => { listeners.add(cb); return () => { listeners.delete(cb) } }, getChess, getChess)

/** Chance (0–1) that a player rated `a` beats one rated `b`. */
export const expected = (a: number, b: number) => 1 / (1 + 10 ** ((b - a) / 400))
/** Rating change for one game: bigger swings in your first 10 games. */
export function ratingChange(rating: number, games: number, opponent: number, score: 0 | 0.5 | 1) {
  const k = games < 10 ? 40 : 24
  return Math.round(k * (score - expected(rating, opponent)))
}

/** Records one rated game. Returns the old and new rating. */
export function recordGame(score: 0 | 0.5 | 1, opponent: number, botId: string, signedIn: boolean) {
  const c = cache, delta = ratingChange(c.rating, c.games, opponent, score)
  const rating = Math.max(100, c.rating + delta), v = c.vs[botId] ?? { w: 0, l: 0, d: 0 }
  commit({
    rating, peak: Math.max(c.peak, rating), games: c.games + 1,
    wins: c.wins + (score === 1 ? 1 : 0), losses: c.losses + (score === 0 ? 1 : 0), draws: c.draws + (score === 0.5 ? 1 : 0),
    history: [...c.history, rating].slice(-30),
    vs: { ...c.vs, [botId]: { w: v.w + (score === 1 ? 1 : 0), l: v.l + (score === 0 ? 1 : 0), d: v.d + (score === 0.5 ? 1 : 0) } },
  })
  if (signedIn && isSupabaseConfigured) void supabase.rpc('save_chess_elo', { p_elo: rating }) // failures (offline, or a rating the server will not accept) are ignored on purpose
  return { before: c.rating, after: rating, delta: rating - c.rating }
}
