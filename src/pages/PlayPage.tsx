import { useCallback, useEffect, useRef, useState } from 'react'
import { Timer } from 'lucide-react'
import TalimBot from '../components/TalimBot'
import { useLang } from '../i18n'
import { beep } from '../lib/sound'

const SECONDS = 30
const BEST_KEY = 'talimi_best_quick'
const rnd = (n: number) => Math.floor(Math.random() * n)

function makeSum() {
  const plus = Math.random() < 0.6
  const a = rnd(15) + 2, b = rnd(a - 1) + 1
  const text = plus ? `${a} + ${b}` : `${a} − ${b}`
  const answer = plus ? a + b : a - b
  const set = new Set<number>([answer])
  while (set.size < 4) { const v = answer + rnd(7) - 3; if (v >= 0) set.add(v) }
  return { text, answer, options: [...set].sort(() => Math.random() - 0.5) }
}

export default function PlayPage() {
  const { t } = useLang()
  const [phase, setPhase] = useState<'idle' | 'run' | 'over'>('idle')
  const [left, setLeft] = useState(SECONDS)
  const [score, setScore] = useState(0)
  const [sum, setSum] = useState(makeSum)
  const [flash, setFlash] = useState<'ok' | 'bad' | ''>('')
  const [best, setBest] = useState(() => { try { return Number(localStorage.getItem(BEST_KEY)) || 0 } catch { return 0 } })
  const scoreRef = useRef(0)

  useEffect(() => {
    if (phase !== 'run') return
    const id = setInterval(() => setLeft((l) => l - 1), 1000)
    return () => clearInterval(id)
  }, [phase])

  useEffect(() => {
    if (phase === 'run' && left <= 0) {
      setPhase('over'); beep('win')
      if (scoreRef.current > best) { setBest(scoreRef.current); try { localStorage.setItem(BEST_KEY, String(scoreRef.current)) } catch { /* ignore */ } }
    }
  }, [left, phase, best])

  const start = () => { scoreRef.current = 0; setScore(0); setLeft(SECONDS); setSum(makeSum()); setFlash(''); setPhase('run') }
  const answer = useCallback((v: number) => {
    const good = v === sum.answer
    if (good) { scoreRef.current += 1; setScore(scoreRef.current) }
    beep(good ? 'ok' : 'bad'); setFlash(good ? 'ok' : 'bad'); setSum(makeSum())
    setTimeout(() => setFlash(''), 250)
  }, [sum])

  return (
    <div className="max-w-md mx-auto px-4 py-10 text-center">
      <TalimBot mood={phase === 'over' ? 'cheer' : flash === 'bad' ? 'sad' : flash === 'ok' ? 'cheer' : 'think'} size={110} float />
      <h1 className="text-3xl font-extrabold mt-3">{t('play_title')}</h1>

      {phase === 'idle' && (<>
        <p className="text-talimi-muted mt-2">{t('play_sub')}</p>
        {best > 0 && <p className="mt-3 font-bold text-talimi-yellow">{t('play_best')}: {best}</p>}
        <button className="btn-primary mt-6 text-lg" onClick={start}>{t('play_start')}</button>
      </>)}

      {phase === 'run' && (<>
        <div className="flex justify-between mt-5 font-bold">
          <span className="flex items-center gap-1"><Timer size={18} />{left}s</span>
          <span>{t('play_score')}: {score}</span>
        </div>
        <div className="h-2 rounded-full bg-white/10 mt-2 overflow-hidden"><div className="h-full bg-talimi-yellow transition-all duration-1000 ease-linear" style={{ width: `${(left / SECONDS) * 100}%` }} /></div>
        <p className={`text-6xl font-display font-extrabold my-8 ${flash === 'ok' ? 'text-green-400' : flash === 'bad' ? 'text-red-400' : ''}`}>{sum.text} = ?</p>
        <div className="grid grid-cols-2 gap-3">
          {sum.options.map((o) => <button key={o} onClick={() => answer(o)} className="card text-3xl font-extrabold py-5 hover:bg-white/5 active:scale-95 transition">{o}</button>)}
        </div>
      </>)}

      {phase === 'over' && (<>
        <p className="text-xl font-bold mt-3">{t('play_over')}</p>
        <p className="text-5xl font-display font-extrabold text-talimi-yellow my-4">{score}</p>
        <p className="text-talimi-muted">{t('play_best')}: {Math.max(best, score)}</p>
        <button className="btn-primary mt-6" onClick={start}>{t('play_again')}</button>
      </>)}
    </div>
  )
}
