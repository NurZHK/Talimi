import { useEffect, useState } from 'react'
import { Sticker } from '../../components/Sticker'
import GameShell from './GameShell'
import TalimBot from '../../components/TalimBot'
import Confetti from '../../components/Confetti'
import { useLang } from '../../i18n'
import { beep } from '../../lib/sound'
import { bump, setBestMoves, useStats } from '../../lib/stats'

const NAMES = ['apple', 'star', 'dog', 'sprout', 'bird', 'eye', 'sun', 'tree', 'drop', 'heart', 'cloud', 'seed']
interface Card { id: number; name: string; open: boolean; done: boolean }
const deal = (pairs: number): Card[] => NAMES.slice().sort(() => Math.random() - 0.5).slice(0, pairs).flatMap((name) => [name, name]).sort(() => Math.random() - 0.5).map((name, id) => ({ id, name, open: false, done: false }))

export default function Memory() {
  const { t } = useLang()
  const { memoryBestMoves } = useStats()
  const [pairs, setPairs] = useState(6)
  const [cards, setCards] = useState<Card[]>(() => deal(6))
  const [moves, setMoves] = useState(0)
  const [busy, setBusy] = useState(false)
  const won = cards.every((c) => c.done)

  const restart = (p = pairs) => { setPairs(p); setCards(deal(p)); setMoves(0); setBusy(false) }
  useEffect(() => { if (won && moves > 0) { bump('memoryWins'); setBestMoves(moves); beep('win') } }, [won])

  const flip = (id: number) => {
    if (busy) return
    const c = cards.find((x) => x.id === id)!
    if (c.open || c.done) return
    const next = cards.map((x) => (x.id === id ? { ...x, open: true } : x))
    const open = next.filter((x) => x.open && !x.done)
    setCards(next); beep('ok')
    if (open.length === 2) {
      setMoves((m) => m + 1); setBusy(true)
      const match = open[0].name === open[1].name
      setTimeout(() => { setCards((cs) => cs.map((x) => (x.open && !x.done ? { ...x, open: false, done: match } : x))); setBusy(false) }, match ? 450 : 850)
    }
  }

  return (
    <GameShell title={t('g_memory')}>
      {won && <Confetti count={60} />}
      <div className="flex gap-2 mb-4">
        {[6, 10].map((p) => <button key={p} aria-pressed={pairs === p} onClick={() => restart(p)} className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-bold ${pairs === p ? 'bg-talimi-yellow text-talimi-dark' : 'card !rounded-xl text-talimi-muted'}`}>{p} {t('pairs')}</button>)}
      </div>
      <div className="flex items-center justify-between mb-3 text-sm font-bold">
        <span>{t('moves')}: {moves}</span>{memoryBestMoves > 0 && <span className="text-talimi-yellow">{t('best')}: {memoryBestMoves}</span>}
        <TalimBot mood={won ? 'cheer' : 'happy'} size={44} />
      </div>
      <div className={`grid gap-2 ${pairs === 6 ? 'grid-cols-3' : 'grid-cols-4'}`}>
        {cards.map((c) => (
          <button key={c.id} onClick={() => flip(c.id)} aria-label={c.open || c.done ? c.name : '?'}
            className={`aspect-square rounded-2xl border-2 flex items-center justify-center transition-all duration-300 ${c.done ? 'border-green-400 bg-green-500/15 anim-correct' : c.open ? 'border-talimi-accent bg-talimi-card' : 'border-white/10 bg-talimi-blue hover:bg-white/10'}`}
            style={{ transform: c.open || c.done ? 'rotateY(0)' : 'rotateY(180deg)' }}>
            {(c.open || c.done) ? <Sticker name={c.name} size={44} /> : <span className="text-2xl font-extrabold text-talimi-muted" style={{ transform: 'rotateY(180deg)' }}>?</span>}
          </button>
        ))}
      </div>
      {won && <div className="text-center mt-5 fade-up"><p className="font-bold text-xl mb-3">{t('moves')}: {moves}</p><button className="btn-primary" onClick={() => restart()}>{t('play_again')}</button></div>}
    </GameShell>
  )
}
