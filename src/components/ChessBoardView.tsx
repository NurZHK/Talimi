import type { CSSProperties } from 'react'
import { Sticker } from './Sticker'

const NAME: Record<string, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }
type Sq = { square: string; type: string; color: 'w' | 'b' } | null

interface Props {
  board: Sq[][]
  selected?: string | null
  targets?: string[]
  last?: { from: string; to: string } | null
  checkSquare?: string | null
  hint?: string | null
  flip?: boolean
  onSquare: (square: string) => void
}

/** A chess board that only draws things; the game rules live in the page that uses it. */
export default function ChessBoardView({ board, selected, targets = [], last, checkSquare, hint, flip = false, onSquare }: Props) {
  const ranks = flip ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7]
  const files = flip ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7]
  return (
    <div className="grid grid-cols-8 aspect-square w-full max-w-md mx-auto rounded-xl overflow-hidden border border-white/10 select-none" role="grid">
      {ranks.flatMap((r) => files.map((f) => {
        const square = 'abcdefgh'[f] + (8 - r), piece = board[r][f], dark = (r + f) % 2 === 1
        const isTarget = targets.includes(square), isLast = last && (last.from === square || last.to === square)
        const bg: CSSProperties = { background: checkSquare === square ? '#F87171' : selected === square ? '#FBBF24' : isLast ? (dark ? '#8FB2F5' : '#F3E9A8') : dark ? '#5B8DEF' : '#DCE9FF' }
        return (
          <button key={square} onClick={() => onSquare(square)} style={bg} aria-label={`${square}${piece ? ' ' + NAME[piece.type] : ''}`}
            className="relative aspect-square flex items-center justify-center overflow-hidden">
            {piece && <span className={piece.color === 'b' ? '[filter:invert(1)_contrast(1.1)]' : ''} style={{ display: 'inline-flex' }}><Sticker name={NAME[piece.type]} size={38} /></span>}
            {isTarget && <span className={`absolute rounded-full ${piece ? 'w-[88%] h-[88%] border-4 border-talimi-yellow' : 'w-1/3 h-1/3 bg-talimi-yellow/90'}`} />}
            {hint === square && <span className="absolute inset-1 rounded-md border-4 border-green-400 animate-pulse" />}
          </button>
        )
      }))}
    </div>
  )
}
