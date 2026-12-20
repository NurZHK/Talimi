import { useEffect, useMemo, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import { RotateCcw, Undo2, Flag, ChevronLeft } from 'lucide-react'
import ChessBoardView from '../../components/ChessBoardView'
import GameShell from './GameShell'
import TalimBot from '../../components/TalimBot'
import Mascot from '../../components/Mascot'
import { Sticker } from '../../components/Sticker'
import Confetti from '../../components/Confetti'
import CountUp from '../../components/CountUp'
import type { Mood } from '../../components/mascotParts'
import { useLang } from '../../i18n'
import { bots, Bot } from '../../data/bots'
import { bestMove, PickedMove } from '../../lib/chessAI'
import { useChess, expected, recordGame } from '../../lib/elo'
import { useAuth } from '../../contexts/AuthContext'
import { bump } from '../../lib/stats'
import { beep } from '../../lib/sound'

const KIND = (b: Bot) => (b.piece === 'rook' ? 'chess' : b.piece)
const NAME: Record<string, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen' }
const WORTH: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9 }

function Spark({ values }: { values: number[] }) {
  const v = values.length > 1 ? values : [values[0], values[0]]
  const lo = Math.min(...v), hi = Math.max(...v), span = Math.max(1, hi - lo)
  const pts = v.map((x, i) => `${(i / (v.length - 1)) * 100},${28 - ((x - lo) / span) * 24}`).join(' ')
  return <svg viewBox="0 0 100 32" className="w-full h-10" preserveAspectRatio="none" aria-hidden="true"><polyline points={pts} fill="none" stroke="#FBBF24" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
}

export default function ChessPlay() {
  const { t, loc } = useLang()
  const chess = useChess()
  const [bot, setBot] = useState<Bot | null>(null)
  const [rated, setRated] = useState(true)

  if (bot) return <Game key={bot.id + rated} bot={bot} rated={rated} onExit={() => setBot(null)} />

  const suggested = bots.reduce((a, b) => (Math.abs(b.elo - chess.rating) < Math.abs(a.elo - chess.rating) ? b : a))
  return (
    <GameShell title={t('g_chess')} wide>
      <div className="card p-4 mb-4">
        <div className="flex items-end justify-between gap-3">
          <div><p className="text-sm text-talimi-muted">{t('your_rating')}</p><p className="text-5xl font-display font-extrabold text-talimi-yellow leading-none"><CountUp to={chess.rating} /></p></div>
          <div className="text-right text-sm"><p className="font-bold">{t('record_wld', { w: chess.wins, l: chess.losses, d: chess.draws })}</p><p className="text-talimi-muted">{t('peak_n', { n: chess.peak })}</p></div>
        </div>
        <div className="mt-2"><Spark values={chess.history} /></div>
      </div>

      <div className="flex gap-2 mb-4" role="group">
        {([true, false] as const).map((r) => (
          <button key={String(r)} aria-pressed={rated === r} onClick={() => setRated(r)} className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-bold ${rated === r ? 'bg-talimi-yellow text-talimi-dark' : 'card !rounded-xl text-talimi-muted'}`}>{r ? t('rated') : t('practice')}</button>
        ))}
      </div>
      <p className="text-xs text-talimi-muted mb-3">{rated ? t('rated_note') : t('practice_note')}</p>

      <h2 className="font-bold mb-2">{t('choose_opponent')}</h2>
      <div className="grid sm:grid-cols-2 gap-3">
        {bots.map((b, i) => {
          const win = Math.round(expected(chess.rating, b.elo) * 100), v = chess.vs[b.id]
          return (
            <button key={b.id} onClick={() => setBot(b)} className={`card card-hover p-3 text-left flex items-center gap-3 fade-up ${suggested.id === b.id ? '!border-talimi-yellow/70' : ''}`} style={{ animationDelay: `${i * 60}ms` }}>
              <Mascot kind={KIND(b)} size={72} className="flex-none" />
              <div className="min-w-0 flex-1">
                <p className="font-extrabold leading-tight">{b.name} <span className="text-talimi-yellow">{b.elo}</span></p>
                <p className="text-xs text-talimi-muted truncate">{loc(b.title)}</p>
                <p className="text-xs mt-1 text-talimi-muted">{t('win_chance', { n: win })}{v ? ` · ${v.w}-${v.l}-${v.d}` : ''}</p>
                {suggested.id === b.id && <p className="text-xs font-bold text-talimi-yellow">{t('recommended')}</p>}
              </div>
            </button>
          )
        })}
      </div>
    </GameShell>
  )
}

function Game({ bot, rated, onExit }: { bot: Bot; rated: boolean; onExit: () => void }) {
  const { t, loc } = useLang()
  const { user } = useAuth()
  const chess = useChess()
  const game = useRef(new Chess())
  const worker = useRef<Worker | null>(null)
  const reported = useRef(false)
  const [fen, setFen] = useState(game.current.fen())
  const [sel, setSel] = useState<string | null>(null)
  const [thinking, setThinking] = useState(false)
  const [resigned, setResigned] = useState(false)
  const [confirmResign, setConfirmResign] = useState(false)
  const [promo, setPromo] = useState<{ from: string; to: string } | null>(null)
  const [outcome, setOutcome] = useState<null | { kind: 'win' | 'loss' | 'draw'; before: number; after: number; delta: number }>(null)
  const [botMood, setBotMood] = useState<Mood>('happy')

  const spawn = () => { try { worker.current = new Worker(new URL('../../lib/chessWorker.ts', import.meta.url), { type: 'module' }) } catch { worker.current = null } }
  useEffect(() => { spawn(); return () => worker.current?.terminate() }, [])

  const g = game.current
  const over = resigned || g.isGameOver()
  const youWon = !resigned && g.isCheckmate() && g.turn() === 'b'
  const botWon = resigned || (g.isCheckmate() && g.turn() === 'w')

  useEffect(() => {
    if (!over || reported.current) return
    reported.current = true
    const kind = youWon ? 'win' : botWon ? 'loss' : 'draw'
    const score = kind === 'win' ? 1 : kind === 'loss' ? 0 : 0.5
    if (kind === 'win') { bump('chessWins'); if (bot.id === 'khan') bump('chessHardWins') }
    const r = rated ? recordGame(score, bot.elo, bot.id, Boolean(user)) : { before: chess.rating, after: chess.rating, delta: 0 }
    setOutcome({ kind, ...r }); setBotMood(kind === 'win' ? 'sad' : 'cheer'); beep(kind === 'win' ? 'win' : kind === 'loss' ? 'bad' : 'ok')
  }, [over]) // eslint-disable-line react-hooks/exhaustive-deps

  const sound = (m?: { captured?: string; san?: string }) => { if (!m) return; beep(m.san?.includes('#') || m.san?.includes('+') ? 'check' : m.captured ? 'capture' : 'move') }
  const update = () => setFen(g.fen())

  const reply = () => {
    if (g.isGameOver()) return
    setThinking(true); setBotMood('think')
    const t0 = Date.now(), current = g.fen()
    const done = (m: PickedMove | null) => {
      const wait = Math.max(0, 550 - (Date.now() - t0)) // a short pause, so you see your own move land first
      setTimeout(() => {
        if (m && g.fen() === current) { const mv = g.move(m); sound(mv); setBotMood(mv.captured ? 'cheer' : g.inCheck() ? 'happy' : 'happy') }
        setThinking(false); update()
      }, wait)
    }
    if (worker.current) { worker.current.onmessage = (e: MessageEvent<PickedMove | null>) => done(e.data); worker.current.postMessage({ fen: current, ...bot.cfg }) }
    else setTimeout(() => done(bestMove(current, bot.cfg.depth, bot.cfg.mistakes, bot.cfg.budgetMs)), 30)
  }

  const play = (from: string, to: string, promotion?: string) => {
    const mv = g.move({ from, to, promotion }); sound(mv); setSel(null); setPromo(null); update()
    if (g.inCheck() && !g.isCheckmate()) setBotMood('sad')
    reply()
  }
  const onSquare = (sq: string) => {
    if (thinking || over || promo || g.turn() !== 'w') return
    if (sel) {
      const m = g.moves({ square: sel as never, verbose: true }).find((x) => x.to === sq)
      if (m) { if (m.promotion) setPromo({ from: sel, to: sq }); else play(sel, sq); return }
    }
    const p = g.get(sq as never); setSel(p && p.color === 'w' ? sq : null)
  }

  const reset = () => { worker.current?.terminate(); spawn(); game.current = new Chess(); reported.current = false; setSel(null); setThinking(false); setResigned(false); setConfirmResign(false); setPromo(null); setOutcome(null); setBotMood('happy'); setFen(game.current.fen()) }
  const undo = () => { if (thinking || over || rated) return; g.undo(); g.undo(); setSel(null); update() }

  const targets = useMemo(() => (sel ? g.moves({ square: sel as never, verbose: true }).map((m) => m.to) : []), [sel, fen]) // eslint-disable-line react-hooks/exhaustive-deps
  const hist = g.history({ verbose: true }), last = hist[hist.length - 1]
  const kingAt = (c: 'w' | 'b') => g.board().flat().find((s) => s && s.type === 'k' && s.color === c)?.square ?? null
  const checkSq = g.inCheck() ? kingAt(g.turn()) : null
  const mated = g.isCheckmate() ? kingAt(g.turn()) : null
  const captured = { w: hist.filter((m) => m.color === 'w' && m.captured).map((m) => m.captured!), b: hist.filter((m) => m.color === 'b' && m.captured).map((m) => m.captured!) }
  const lead = captured.w.reduce((n, c) => n + WORTH[c], 0) - captured.b.reduce((n, c) => n + WORTH[c], 0)
  const status = youWon ? t('you_win') : botWon ? (resigned ? t('you_resigned') : t('you_lose')) : over ? t('draw') : thinking ? t('thinking') : g.inCheck() ? t('in_check') : t('your_turn')
  const say = outcome ? loc(outcome.kind === 'win' ? bot.lose : outcome.kind === 'loss' ? bot.win : bot.hi) : thinking ? t('thinking') : loc(bot.hi)
  const tray = (list: string[]) => <span className="flex items-center h-5">{list.map((c, i) => <span key={i} className="-mr-1.5 [filter:invert(1)_contrast(1.1)] first:ml-0" style={{ display: 'inline-flex' }}><Sticker name={NAME[c]} size={18} /></span>)}</span>
  const trayW = (list: string[]) => <span className="flex items-center h-5">{list.map((c, i) => <span key={i} className="-mr-1.5" style={{ display: 'inline-flex' }}><Sticker name={NAME[c]} size={18} /></span>)}</span>

  return (
    <div className="max-w-md mx-auto px-4 py-4">
      {youWon && <Confetti count={80} />}
      <button onClick={onExit} className="inline-flex items-center gap-1 text-sm text-talimi-muted hover:text-white mb-2"><ChevronLeft size={16} />{t('choose_opponent')}</button>

      <div className="flex items-center gap-3 mb-2">
        <Mascot kind={KIND(bot)} size={64} mood={botMood} className="flex-none" />
        <div className="flex-1 min-w-0">
          <p className="font-extrabold leading-tight">{bot.name} <span className="text-talimi-yellow text-sm">{bot.elo}</span></p>
          <div className="flex items-center gap-2 text-xs text-talimi-muted"><span className="truncate">{say}</span></div>
          <div className="flex items-center gap-1">{tray(captured.w)}{lead < 0 && <span className="text-xs font-bold text-talimi-muted ml-2">+{-lead}</span>}</div>
        </div>
        {!rated && <span className="pill !py-0.5 text-xs">{t('practice')}</span>}
      </div>

      <ChessBoardView board={g.board()} selected={sel} targets={targets} last={last ? { from: last.from, to: last.to } : null} checkSquare={checkSq} matedSquare={mated} onSquare={onSquare} />

      <div className="flex items-center gap-3 mt-2">
        <TalimBot mood={youWon ? 'cheer' : botWon ? 'sad' : thinking ? 'think' : 'happy'} size={52} cap className="flex-none" />
        <div className="flex-1 min-w-0">
          <p role="status" className={`font-bold leading-tight ${g.inCheck() && !over ? 'text-red-300' : ''}`}>{status}</p>
          <div className="flex items-center gap-1">{trayW(captured.b)}{lead > 0 && <span className="text-xs font-bold text-talimi-muted ml-2">+{lead}</span>}</div>
        </div>
        <div className="text-right"><p className="text-xs text-talimi-muted">{rated ? t('rated') : t('practice')}</p><p className="font-extrabold text-talimi-yellow">{chess.rating}</p></div>
      </div>

      {hist.length > 0 && <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 text-xs" aria-label={t('moves')}>
        {hist.map((m, i) => <span key={i} className={`flex-none px-2 py-1 rounded-lg ${i === hist.length - 1 ? 'bg-talimi-yellow text-talimi-dark font-bold' : 'bg-white/5 text-talimi-muted'}`}>{i % 2 === 0 ? `${i / 2 + 1}.` : ''}{m.san}</span>)}
      </div>}

      <div className="flex gap-2 mt-4 justify-center flex-wrap">
        <button className="btn-secondary !py-2" onClick={reset}><RotateCcw size={16} />{t('new_game')}</button>
        {!rated && <button className="btn-secondary !py-2" disabled={thinking || over || hist.length < 2} onClick={undo}><Undo2 size={16} />{t('undo')}</button>}
        <button className={`btn-secondary !py-2 ${confirmResign ? '!bg-red-500/20 !border-red-400' : ''}`} disabled={over} onClick={() => (confirmResign ? setResigned(true) : setConfirmResign(true))}><Flag size={16} />{confirmResign ? t('resign_sure') : t('resign')}</button>
      </div>

      {promo && (
        <div className="fixed inset-0 z-[70] bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={t('promote')}>
          <div className="card p-5 pop"><p className="font-bold text-center mb-3">{t('promote')}</p>
            <div className="flex gap-2">{(['q', 'r', 'b', 'n'] as const).map((p) => <button key={p} onClick={() => play(promo.from, promo.to, p)} aria-label={NAME[p]} className="w-16 h-16 rounded-2xl bg-talimi-yellow/90 hover:bg-talimi-yellow flex items-center justify-center active:scale-95"><Sticker name={NAME[p]} size={48} /></button>)}</div></div>
        </div>
      )}

      {outcome && (
        <div className="fixed inset-0 z-[70] bg-black/60 flex items-end sm:items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="card p-6 w-full max-w-sm text-center pop">
            <div className="flex justify-center gap-2 items-end"><Mascot kind={KIND(bot)} size={84} mood={outcome.kind === 'win' ? 'sad' : 'cheer'} /><TalimBot mood={outcome.kind === 'win' ? 'cheer' : outcome.kind === 'loss' ? 'sad' : 'happy'} size={84} cap={outcome.kind === 'win'} /></div>
            <h2 className="text-2xl font-extrabold mt-2">{outcome.kind === 'win' ? t('you_win') : outcome.kind === 'loss' ? (resigned ? t('you_resigned') : t('you_lose')) : t('draw')}</h2>
            <p className="text-sm text-talimi-muted mt-1">“{say}” — {bot.name}</p>
            {rated ? (<>
              <p className={`text-5xl font-display font-extrabold mt-3 ${outcome.delta > 0 ? 'text-green-400' : outcome.delta < 0 ? 'text-red-400' : 'text-talimi-muted'}`}>{outcome.delta > 0 ? '+' : outcome.delta < 0 ? '−' : '±'}<CountUp to={Math.abs(outcome.delta)} ms={900} /></p>
              <p className="text-talimi-muted">{t('rating_move', { a: outcome.before, b: outcome.after })}</p>
            </>) : <p className="text-talimi-muted mt-2">{t('practice_note')}</p>}
            <div className="flex gap-3 mt-5"><button className="btn-secondary flex-1" onClick={onExit}>{t('choose_opponent')}</button><button className="btn-primary flex-1" onClick={reset}>{t('rematch')}</button></div>
          </div>
        </div>
      )}
    </div>
  )
}
