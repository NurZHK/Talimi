import { useEffect, useMemo, useRef, useState } from 'react'
import { Sticker } from './Sticker'
import Burst from './Burst'

const NAME: Record<string, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }
type Sq = { square: string; type: string; color: 'w' | 'b' } | null
interface P { id: number; type: string; color: 'w' | 'b'; square: string }

let nextId = 1
const dist = (a: string, b: string) => Math.max(Math.abs(a.charCodeAt(0) - b.charCodeAt(0)), Math.abs(Number(a[1]) - Number(b[1])))

/**
 * Works out which piece went where by comparing the old and the new board, so the game logic never has to
 * tell the board about moves. Pieces keep their id (and so slide); what is left over was captured.
 */
function reconcile(prev: P[], board: Sq[][]) {
  const cur = board.flat().filter(Boolean) as NonNullable<Sq>[]
  const bySquare = new Map(prev.map((p) => [p.square, p]))
  const out: P[] = [], fresh: NonNullable<Sq>[] = [], used = new Set<number>()
  for (const c of cur) {
    const p = bySquare.get(c.square)
    if (p && p.type === c.type && p.color === c.color) { out.push(p); used.add(p.id) } else fresh.push(c)
  }
  let free = prev.filter((p) => !used.has(p.id))
  for (const c of fresh) {
    let cand = free.filter((p) => p.color === c.color && p.type === c.type)
    if (!cand.length && c.type !== 'p' && (c.square[1] === '8' || c.square[1] === '1')) cand = free.filter((p) => p.color === c.color && p.type === 'p') // promotion
    const from = cand.sort((a, b) => dist(a.square, c.square) - dist(b.square, c.square))[0]
    if (from) { free = free.filter((p) => p.id !== from.id); out.push({ id: from.id, type: c.type, color: c.color, square: c.square }) }
    else out.push({ id: nextId++, type: c.type, color: c.color, square: c.square })
  }
  return { pieces: out, captured: free }
}

interface Props {
  board: Sq[][]
  selected?: string | null
  targets?: string[]
  last?: { from: string; to: string } | null
  checkSquare?: string | null
  matedSquare?: string | null
  hint?: string | null
  flip?: boolean
  onSquare: (square: string) => void
}

/** A chess board that only draws things; the rules live in the page that uses it. Pieces glide, captures fade away. */
export default function ChessBoardView({ board, selected, targets = [], last, checkSquare, matedSquare, hint, flip = false, onSquare }: Props) {
  const prev = useRef<P[]>([])
  const sig = board.flat().map((s) => (s ? s.square + s.color + s.type : '')).join('')
  const { pieces, captured } = useMemo(() => reconcile(prev.current, board), [sig]) // eslint-disable-line react-hooks/exhaustive-deps
  const [ghosts, setGhosts] = useState<P[]>([])
  useEffect(() => {
    prev.current = pieces
    if (!captured.length) return
    setGhosts((g) => [...g, ...captured])
    const id = setTimeout(() => setGhosts((g) => g.filter((x) => !captured.some((c) => c.id === x.id))), 600)
    return () => clearTimeout(id)
  }, [pieces, captured])

  const xy = (square: string) => { const f = 'abcdefgh'.indexOf(square[0]), r = 8 - Number(square[1]); return { x: flip ? 7 - f : f, y: flip ? 7 - r : r } }
  const place = (square: string) => { const { x, y } = xy(square); return { left: `${x * 12.5}%`, top: `${y * 12.5}%`, width: '12.5%', height: '12.5%' } }
  const ranks = flip ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7]
  const files = flip ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7]
  const occupied = new Set(pieces.map((p) => p.square))
  const tone = (c: 'w' | 'b') => (c === 'b' ? '[filter:invert(1)_contrast(1.1)]' : '')

  return (
    <div className="relative aspect-square w-full max-w-md mx-auto rounded-xl overflow-hidden border border-white/10 select-none shadow-xl">
      <div className="absolute inset-0 grid grid-cols-8" role="grid">
        {ranks.flatMap((r) => files.map((f) => {
          const square = 'abcdefgh'[f] + (8 - r), dark = (r + f) % 2 === 1
          const isLast = last && (last.from === square || last.to === square)
          return (
            <button key={square} onClick={() => onSquare(square)} aria-label={square}
              style={{ background: selected === square ? '#FBBF24' : isLast ? (dark ? '#8FB2F5' : '#F3E9A8') : dark ? '#5B8DEF' : '#DCE9FF' }}
              className="relative aspect-square transition-colors duration-200">
              {targets.includes(square) && <span className={`absolute rounded-full pop ${occupied.has(square) ? 'inset-[6%] border-4 border-talimi-yellow' : 'w-1/3 h-1/3 left-1/3 top-1/3 bg-talimi-yellow/90'}`} />}
              {isLast && last?.to === square && <span className="absolute inset-0 bg-white sq-flash pointer-events-none" />}
            </button>
          )
        }))}
      </div>

      <div className="absolute inset-0 pointer-events-none">
        {checkSquare && !matedSquare && <span className="absolute check-pulse rounded-md" style={place(checkSquare)} />}
        {pieces.map((p) => (
          <div key={p.id} className="chess-piece absolute" style={{ ...place(p.square), zIndex: last?.to === p.square ? 4 : 2 }}>
            <span key={`${p.id}-${p.type}`} className={`piece-pop ${tone(p.color)} ${selected === p.square ? 'piece-lift' : ''} ${matedSquare === p.square ? 'piece-topple' : ''}`}>
              <Sticker name={NAME[p.type]} size={100} />
            </span>
            {hint === p.square && <span className="absolute inset-[6%] rounded-md border-4 border-green-400 animate-pulse" />}
          </div>
        ))}
        {ghosts.map((p) => (
          <div key={`g${p.id}`} className="absolute" style={{ ...place(p.square), zIndex: 3 }}>
            <span className={`piece-ghost chess-piece block ${tone(p.color)}`} style={{ width: '84%', height: '84%', margin: '8%' }}><Sticker name={NAME[p.type]} size={100} /></span>
            <Burst />
          </div>
        ))}
      </div>
    </div>
  )
}
