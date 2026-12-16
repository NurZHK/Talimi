import { Chess } from 'chess.js'

const VAL: Record<string, number> = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 }

/** Material plus a small bonus for pieces near the centre. Positive = good for white. */
function evaluate(ch: Chess) {
  let s = 0
  for (const row of ch.board()) for (const sq of row) {
    if (!sq) continue
    const f = 'abcdefgh'.indexOf(sq.square[0]), rk = Number(sq.square[1]) - 1
    const centre = 7 - Math.abs(3.5 - f) - Math.abs(3.5 - rk)
    const bonus = sq.type === 'n' || sq.type === 'b' || sq.type === 'p' ? centre * 3 : sq.type === 'q' ? centre : 0
    s += (sq.color === 'w' ? 1 : -1) * (VAL[sq.type] + bonus)
  }
  return s
}

let deadline = Infinity, nodes = 0, aborted = false

function search(ch: Chess, depth: number, alpha: number, beta: number): number {
  if (++nodes % 128 === 0 && Date.now() > deadline) aborted = true
  if (aborted) return 0
  if (ch.isCheckmate()) return ch.turn() === 'w' ? -100000 - depth : 100000 + depth
  if (ch.isDraw() || ch.isStalemate()) return 0
  if (depth === 0) return evaluate(ch)
  const moves = ch.moves({ verbose: true }).sort((a, b) => (b.captured ? VAL[b.captured] - VAL[b.piece] / 10 : 0) - (a.captured ? VAL[a.captured] - VAL[a.piece] / 10 : 0))
  if (ch.turn() === 'w') {
    let best = -Infinity
    for (const m of moves) { ch.move(m); best = Math.max(best, search(ch, depth - 1, alpha, beta)); ch.undo(); alpha = Math.max(alpha, best); if (beta <= alpha || aborted) break }
    return best
  }
  let best = Infinity
  for (const m of moves) { ch.move(m); best = Math.min(best, search(ch, depth - 1, alpha, beta)); ch.undo(); beta = Math.min(beta, best); if (beta <= alpha || aborted) break }
  return best
}

export interface PickedMove { from: string; to: string; promotion?: string }

/**
 * Choose a move for the side to move. Searches deeper and deeper (up to `depth`) until `budgetMs` runs out.
 * `mistakes` (0–1) is the chance of playing a random move, which makes easier levels beatable.
 */
export function bestMove(fen: string, depth: number, mistakes = 0, budgetMs = Infinity): PickedMove | null {
  const ch = new Chess(fen)
  let moves = ch.moves({ verbose: true })
  if (!moves.length) return null
  const pick = (m: (typeof moves)[number]) => ({ from: m.from, to: m.to, promotion: m.promotion })
  if (Math.random() < mistakes) return pick(moves[Math.floor(Math.random() * moves.length)])
  const white = ch.turn() === 'w'
  deadline = Date.now() + budgetMs; nodes = 0; aborted = false
  moves = moves.sort(() => Math.random() - 0.5)
  let chosen = moves[0]
  for (let d = 1; d <= depth; d++) {
    const scored: { m: (typeof moves)[number]; sc: number }[] = []
    for (const m of moves) {
      ch.move(m); const sc = search(ch, d - 1, -Infinity, Infinity); ch.undo()
      if (aborted) break
      scored.push({ m, sc })
    }
    if (aborted) break // keep the result of the last depth that finished
    scored.sort((x, y) => (white ? y.sc - x.sc : x.sc - y.sc))
    const top = scored.filter((x) => x.sc === scored[0].sc)
    chosen = top[Math.floor(Math.random() * top.length)].m
    moves = scored.map((x) => x.m)
    if (Math.abs(scored[0].sc) > 90000) break // forced mate found
  }
  return pick(chosen)
}
