import { Chess } from 'chess.js'

const VAL: Record<string, number> = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 }

// Piece-square tables (white's view, rank 8 first). They teach the bot where pieces like to stand.
const PST: Record<string, number[]> = {
  p: [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
  n: [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
  b: [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
  r: [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
  q: [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
  k: [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20],
}
const KING_END = [-50,-40,-30,-20,-20,-30,-40,-50, -30,-20,-10,0,0,-10,-20,-30, -30,-10,20,30,30,20,-10,-30, -30,-10,30,40,40,30,-10,-30, -30,-10,30,40,40,30,-10,-30, -30,-10,20,30,30,20,-10,-30, -30,-30,0,0,0,0,-30,-30, -50,-30,-30,-30,-30,-30,-30,-50]

/** Score from the point of view of the side to move (positive = good for them). */
function evaluate(ch: Chess) {
  const board = ch.board()
  let material = 0
  for (const row of board) for (const sq of row) if (sq && sq.type !== 'k' && sq.type !== 'p') material += VAL[sq.type]
  const endgame = material < 2600
  let s = 0
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const sq = board[r][f]
    if (!sq) continue
    const white = sq.color === 'w'
    const idx = white ? r * 8 + f : (7 - r) * 8 + f
    const table = sq.type === 'k' && endgame ? KING_END : PST[sq.type]
    const v = VAL[sq.type] + table[idx]
    s += white ? v : -v
  }
  return ch.turn() === 'w' ? s : -s
}

let deadline = Infinity, nodes = 0, aborted = false
const order = (m: { captured?: string; piece: string; promotion?: string }) => (m.captured ? 10 * VAL[m.captured] - VAL[m.piece] : 0) + (m.promotion ? 800 : 0)

/** Look only at captures until the position is quiet, so the bot does not stop in the middle of an exchange. */
function quiesce(ch: Chess, alpha: number, beta: number, ply: number): number {
  if (++nodes % 128 === 0 && Date.now() > deadline) aborted = true
  if (aborted) return 0
  const stand = evaluate(ch)
  if (ply >= 4 || stand >= beta) return stand >= beta ? beta : stand
  if (stand > alpha) alpha = stand
  const caps = ch.moves({ verbose: true }).filter((m) => m.captured || m.promotion).sort((a, b) => order(b) - order(a))
  for (const m of caps) {
    ch.move(m); const sc = -quiesce(ch, -beta, -alpha, ply + 1); ch.undo()
    if (aborted) return 0
    if (sc >= beta) return beta
    if (sc > alpha) alpha = sc
  }
  return alpha
}

function negamax(ch: Chess, depth: number, alpha: number, beta: number, ply: number): number {
  if (++nodes % 128 === 0 && Date.now() > deadline) aborted = true
  if (aborted) return 0
  if (ch.isCheckmate()) return -100000 + ply
  if (ch.isDraw() || ch.isStalemate()) return 0
  if (depth <= 0) return quiesce(ch, alpha, beta, 0)
  const moves = ch.moves({ verbose: true }).sort((a, b) => order(b) - order(a))
  let best = -Infinity
  for (const m of moves) {
    ch.move(m); const sc = -negamax(ch, depth - 1, -beta, -alpha, ply + 1); ch.undo()
    if (aborted) return 0
    if (sc > best) best = sc
    if (best > alpha) alpha = best
    if (alpha >= beta) break
  }
  return best
}

export interface PickedMove { from: string; to: string; promotion?: string }
export interface BotConfig { depth: number; mistakes: number; budgetMs: number }

/**
 * Choose a move for the side to move. It searches deeper and deeper (up to `depth`) until `budgetMs` runs out.
 * `mistakes` (0–1) is the chance of playing a random legal move, which makes weaker bots beatable.
 */
export function bestMove(fen: string, depth: number, mistakes = 0, budgetMs = Infinity): PickedMove | null {
  const ch = new Chess(fen)
  let moves = ch.moves({ verbose: true })
  if (!moves.length) return null
  const pick = (m: (typeof moves)[number]) => ({ from: m.from, to: m.to, promotion: m.promotion })
  if (Math.random() < mistakes) {
    // A "mistake" is a random move, but weak bots still grab a free piece when it is offered.
    const caps = moves.filter((m) => m.captured && VAL[m.captured] >= VAL[m.piece])
    const pool = caps.length && Math.random() < 0.6 ? caps : moves
    return pick(pool[Math.floor(Math.random() * pool.length)])
  }
  deadline = Date.now() + budgetMs; nodes = 0; aborted = false
  moves = moves.sort((x, y) => order(y) - order(x) + (Math.random() - 0.5)) // shuffled a little, so equal moves vary game to game
  let chosen = moves[0]
  for (let d = 1; d <= depth; d++) {
    let alpha = -Infinity, best: (typeof moves)[number] | null = null
    const seen: { m: (typeof moves)[number]; sc: number }[] = []
    for (const m of moves) {
      ch.move(m); const sc = -negamax(ch, d - 1, -Infinity, -alpha, 1); ch.undo()
      if (aborted) break
      seen.push({ m, sc })
      if (sc > alpha) { alpha = sc; best = m } // strictly better only: the first of several equal moves wins
    }
    if (aborted) { if (d === 1 && best) chosen = best; break } // an unfinished depth is thrown away, except depth 1
    if (!best) break
    chosen = best
    // search the best move first next time (much faster cut-offs)
    moves = [best, ...seen.filter((x) => x.m !== best).sort((x, y) => y.sc - x.sc).map((x) => x.m)]
    if (alpha > 90000) break // forced mate found
  }
  return pick(chosen)
}
