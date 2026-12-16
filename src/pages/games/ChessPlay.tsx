import { useEffect, useMemo, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import { RotateCcw, Undo2, Flag } from 'lucide-react'
import ChessBoardView from '../../components/ChessBoardView'
import GameShell from './GameShell'
import TalimBot, { Mood } from '../../components/TalimBot'
import Mascot from '../../components/Mascot'
import { useLang } from '../../i18n'
import { bestMove, PickedMove } from '../../lib/chessAI'
import { bump } from '../../lib/stats'
import { beep } from '../../lib/sound'
import Confetti from '../../components/Confetti'

type Level = 'easy' | 'medium' | 'hard'
const LEVEL: Record<Level, { depth: number; mistakes: number; budgetMs: number }> = { easy: { depth: 1, mistakes: 0.4, budgetMs: 300 }, medium: { depth: 2, mistakes: 0.08, budgetMs: 900 }, hard: { depth: 4, mistakes: 0, budgetMs: 2500 } }

export default function ChessPlay() {
  const { t } = useLang()
  const game = useRef(new Chess())
  const worker = useRef<Worker | null>(null)
  const counted = useRef(false)
  const [fen, setFen] = useState(game.current.fen())
  const [sel, setSel] = useState<string | null>(null)
  const [level, setLevel] = useState<Level>('easy')
  const [thinking, setThinking] = useState(false)
  const [resigned, setResigned] = useState(false)

  useEffect(() => {
    try { worker.current = new Worker(new URL('../../lib/chessWorker.ts', import.meta.url), { type: 'module' }) } catch { worker.current = null }
    return () => worker.current?.terminate()
  }, [])

  const g = game.current
  const over = resigned || g.isGameOver()
  const youWon = !resigned && g.isCheckmate() && g.turn() === 'b'
  const computerWon = resigned || (g.isCheckmate() && g.turn() === 'w')

  useEffect(() => {
    if (youWon && !counted.current) { counted.current = true; bump('chessWins'); if (level === 'hard') bump('chessHardWins'); beep('win') }
    else if (computerWon && !counted.current) { counted.current = true; beep('bad') }
  }, [youWon, computerWon, level])

  const update = () => setFen(g.fen())
  const reply = () => {
    if (g.isGameOver()) return
    setThinking(true)
    const cfg = LEVEL[level], current = g.fen()
    const apply = (m: PickedMove | null) => { if (m && g.fen() === current) { g.move(m); beep('ok') } setThinking(false); update() }
    if (worker.current) {
      worker.current.onmessage = (e: MessageEvent<PickedMove | null>) => apply(e.data)
      worker.current.postMessage({ fen: current, ...cfg })
    } else setTimeout(() => apply(bestMove(current, cfg.depth, cfg.mistakes, cfg.budgetMs)), 30)
  }

  const onSquare = (sq: string) => {
    if (thinking || over || g.turn() !== 'w') return
    if (sel) {
      const m = g.moves({ square: sel as never, verbose: true }).find((x) => x.to === sq)
      if (m) { g.move({ from: sel, to: sq, promotion: 'q' }); setSel(null); beep('ok'); update(); reply(); return }
    }
    const p = g.get(sq as never)
    setSel(p && p.color === 'w' ? sq : null)
  }

  const reset = () => { worker.current?.terminate(); try { worker.current = new Worker(new URL('../../lib/chessWorker.ts', import.meta.url), { type: 'module' }) } catch { worker.current = null }
    game.current = new Chess(); counted.current = false; setSel(null); setThinking(false); setResigned(false); setFen(game.current.fen()) }
  const undo = () => { if (thinking || over) return; g.undo(); g.undo(); setSel(null); update() }

  const targets = useMemo(() => (sel ? g.moves({ square: sel as never, verbose: true }).map((m) => m.to) : []), [sel, fen])
  const hist = g.history({ verbose: true }), last = hist[hist.length - 1]
  const kingSq = g.inCheck() ? g.board().flat().find((s) => s && s.type === 'k' && s.color === g.turn())?.square : null
  const status = youWon ? t('you_win') : computerWon ? t('you_lose') : over ? t('draw') : thinking ? t('thinking') : g.inCheck() ? t('in_check') : t('your_turn')
  const mood: Mood = youWon ? 'cheer' : computerWon ? 'sad' : thinking ? 'think' : 'happy'

  return (
    <GameShell title={t('g_chess')} wide>
      {youWon && <Confetti count={70} />}
      <div className="flex gap-2 mb-4" role="group" aria-label={t('level', { n: '' })}>
        {(['easy', 'medium', 'hard'] as Level[]).map((l) => (
          <button key={l} aria-pressed={level === l} disabled={thinking} onClick={() => { setLevel(l); reset() }}
            className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-bold ${level === l ? 'bg-talimi-yellow text-talimi-dark' : 'card !rounded-xl text-talimi-muted'}`}>{t(l)}</button>
        ))}
      </div>
      <div className="flex items-center gap-3 mb-3">
        <Mascot kind="chess" size={56} mood={youWon ? 'sad' : computerWon ? 'cheer' : 'happy'} className="flex-none" />
        <p role="status" className={`card !rounded-2xl px-4 py-2 font-bold flex-1 ${g.inCheck() && !over ? '!border-red-400 text-red-300' : ''}`}>{status}</p>
        <TalimBot mood={mood} size={52} className="flex-none" />
      </div>
      <ChessBoardView board={g.board()} selected={sel} targets={targets} last={last ?? null} checkSquare={kingSq} onSquare={onSquare} />
      <div className="flex gap-2 mt-4 justify-center flex-wrap">
        <button className="btn-secondary !py-2" onClick={reset}><RotateCcw size={16} />{t('new_game')}</button>
        <button className="btn-secondary !py-2" disabled={thinking || over || g.history().length < 2} onClick={undo}><Undo2 size={16} />{t('undo')}</button>
        <button className="btn-secondary !py-2" disabled={over} onClick={() => setResigned(true)}><Flag size={16} />{t('resign')}</button>
      </div>
    </GameShell>
  )
}
