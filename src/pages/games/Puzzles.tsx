import { useMemo, useState } from 'react'
import { Chess } from 'chess.js'
import { Lightbulb } from 'lucide-react'
import ChessBoardView from '../../components/ChessBoardView'
import GameShell from './GameShell'
import TalimBot from '../../components/TalimBot'
import Mascot from '../../components/Mascot'
import Burst from '../../components/Burst'
import { useLang } from '../../i18n'
import { puzzles } from '../../data/puzzles'
import { bump } from '../../lib/stats'
import { beep } from '../../lib/sound'

const KEY = 'talimi_puzzles_done'
const done0 = (): string[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] } }

export default function Puzzles() {
  const { t } = useLang()
  const [done, setDone] = useState<string[]>(done0)
  const order = useMemo(() => [...puzzles].sort((a, b) => Number(done0().includes(a.id)) - Number(done0().includes(b.id)) || Math.random() - 0.5), [])
  const [i, setI] = useState(0)
  const [game, setGame] = useState(() => new Chess(order[0].fen))
  const [sel, setSel] = useState<string | null>(null)
  const [msg, setMsg] = useState<'ok' | 'bad' | null>(null)
  const [hint, setHint] = useState<string | null>(null)
  const [, tick] = useState(0)

  const p = order[i % order.length]
  const black = p.fen.split(' ')[1] === 'b'
  const targets = sel ? game.moves({ square: sel as never, verbose: true }).map((m) => m.to) : []

  const load = (n: number) => { setI(n); setGame(new Chess(order[n % order.length].fen)); setSel(null); setMsg(null); setHint(null) }
  const onSquare = (sq: string) => {
    if (msg === 'ok') return
    const own = black ? 'b' : 'w'
    if (sel) {
      const m = game.moves({ square: sel as never, verbose: true }).find((x) => x.to === sq)
      if (m) {
        game.move({ from: sel, to: sq, promotion: 'q' })
        if (game.isCheckmate()) {
          setMsg('ok'); beep('win')
          if (!done.includes(p.id)) { const nd = [...done, p.id]; setDone(nd); try { localStorage.setItem(KEY, JSON.stringify(nd)) } catch { /* ignore */ } bump('puzzles') }
        } else { setMsg('bad'); beep('bad'); const back = new Chess(p.fen); setTimeout(() => { setGame(back); setMsg(null) }, 900) }
        setSel(null); tick((x) => x + 1); return
      }
    }
    const pc = game.get(sq as never); setSel(pc && pc.color === own ? sq : null)
  }
  const showHint = () => { const mate = game.moves({ verbose: true }).find((m) => { game.move(m); const ok = game.isCheckmate(); game.undo(); return ok }); if (mate) setHint(mate.from) }

  return (
    <GameShell title={t('g_puzzles')} wide>
      <div className="flex items-center gap-3 mb-3">
        <Mascot kind="chess" size={56} mood={msg === 'ok' ? 'cheer' : msg === 'bad' ? 'sad' : 'happy'} className="flex-none" />
        <p role="status" className={`card !rounded-2xl px-4 py-2 font-bold flex-1 relative ${msg === 'ok' ? '!border-green-400 text-green-300 anim-correct' : msg === 'bad' ? '!border-red-400 text-red-300 anim-wrong' : ''}`}>
          {msg === 'ok' ? t('puz_solved') : msg === 'bad' ? t('puz_wrong') : black ? t('puz_black') : t('puz_find')}{msg === 'ok' && <Burst />}
        </p>
        <TalimBot mood={msg === 'ok' ? 'cheer' : msg === 'bad' ? 'sad' : 'think'} size={52} className="flex-none" />
      </div>
      <ChessBoardView board={game.board()} selected={sel} targets={targets} hint={hint} flip={black} onSquare={onSquare} />
      <div className="flex items-center gap-2 mt-4 justify-center flex-wrap">
        <span className="pill">{t('solved_n', { n: done.length })} / {puzzles.length}</span>
        <button className="btn-secondary !py-2" disabled={msg === 'ok'} onClick={showHint}><Lightbulb size={16} />{t('hint')}</button>
        {msg === 'ok' && <button className="btn-primary !py-2" onClick={() => load(i + 1)}>{t('puz_next')}</button>}
      </div>
    </GameShell>
  )
}
