import { bestMove } from './chessAI'

// Thinks in the background so the page never freezes.
self.onmessage = (e: MessageEvent<{ fen: string; depth: number; mistakes: number; budgetMs: number }>) => {
  const { fen, depth, mistakes, budgetMs } = e.data
  ;(self as unknown as Worker).postMessage(bestMove(fen, depth, mistakes, budgetMs))
}
