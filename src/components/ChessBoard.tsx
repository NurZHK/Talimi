import { useState } from 'react'
import { Sticker } from './Sticker'
import { useLang } from '../i18n'

type Piece = 'rook' | 'bishop' | 'knight' | 'queen' | 'king' | 'pawn'
const PIECES: Piece[] = ['rook', 'bishop', 'knight', 'queen', 'king', 'pawn']
const ORTHO = [[1, 0], [-1, 0], [0, 1], [0, -1]]
const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]]
const inside = (x: number, y: number) => x >= 0 && x < 8 && y >= 0 && y < 8

/** Where can this piece go from (x, y)? Row 0 is the top (black side), pawns move up. */
function movesOf(p: Piece, x: number, y: number) {
  const out: { x: number; y: number; hit?: boolean }[] = []
  const slide = (dirs: number[][], max: number) => dirs.forEach(([dx, dy]) => { for (let i = 1; i <= max; i++) { const a = x + dx * i, b = y + dy * i; if (!inside(a, b)) break; out.push({ x: a, y: b }) } })
  if (p === 'rook') slide(ORTHO, 8)
  if (p === 'bishop') slide(DIAG, 8)
  if (p === 'queen') slide([...ORTHO, ...DIAG], 8)
  if (p === 'king') slide([...ORTHO, ...DIAG], 1)
  if (p === 'knight') [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].forEach(([dx, dy]) => inside(x + dx, y + dy) && out.push({ x: x + dx, y: y + dy }))
  if (p === 'pawn') {
    if (inside(x, y - 1)) out.push({ x, y: y - 1 })
    if (y === 6) out.push({ x, y: 4 })
    ;[-1, 1].forEach((dx) => inside(x + dx, y - 1) && out.push({ x: x + dx, y: y - 1, hit: true }))
  }
  return out
}

/** Interactive board that shows where each piece can move. */
export default function ChessBoard({ start = 'rook' }: { start?: Piece }) {
  const { t } = useLang()
  const [piece, setPiece] = useState<Piece>(start)
  const [pos, setPos] = useState({ x: 3, y: piece === 'pawn' ? 6 : 4 })
  const marks = movesOf(piece, pos.x, pos.y)

  return (
    <div className="card p-3">
      <div className="flex gap-1.5 mb-3 flex-wrap justify-center">
        {PIECES.map((p) => (
          <button key={p} aria-pressed={p === piece} aria-label={p} onClick={() => { setPiece(p); if (p === 'pawn') setPos((c) => ({ ...c, y: 6 })) }}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition ${p === piece ? 'bg-talimi-yellow' : 'bg-white/5 hover:bg-white/10'}`}>
            <Sticker name={p} size={28} />
          </button>
        ))}
      </div>
      <div className="grid grid-cols-8 aspect-square w-full max-w-sm mx-auto rounded-xl overflow-hidden border border-white/10" role="grid">
        {Array.from({ length: 64 }, (_, i) => {
          const x = i % 8, y = Math.floor(i / 8), dark = (x + y) % 2 === 1
          const mark = marks.find((m) => m.x === x && m.y === y)
          const here = pos.x === x && pos.y === y
          return (
            <button key={i} onClick={() => setPos({ x, y })} aria-label={`${'abcdefgh'[x]}${8 - y}`}
              className={`relative aspect-square overflow-hidden flex items-center justify-center ${dark ? 'bg-[#5B8DEF]' : 'bg-[#DCE9FF]'}`}>
              {here && <Sticker name={piece} size={40} />}
              {mark && !here && <span className={`absolute rounded-full ${mark.hit ? 'w-3/4 h-3/4 border-4 border-talimi-yellow' : 'w-1/3 h-1/3 bg-talimi-yellow'}`} />}
            </button>
          )
        })}
      </div>
      <p className="text-center text-xs text-talimi-muted mt-2">{t('chess_try')}</p>
    </div>
  )
}
