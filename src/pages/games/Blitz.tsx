import { useEffect, useMemo, useRef, useState } from 'react'
import { Timer, Flame } from 'lucide-react'
import GameShell from './GameShell'
import TalimBot from '../../components/TalimBot'
import Rich from '../../components/Sticker'
import { useLang } from '../../i18n'
import { subjects, Subject, Grade } from '../../data/content'
import { pool, QItem } from '../../lib/questions'
import { useProgress } from '../../contexts/ProgressContext'
import { beep } from '../../lib/sound'
import { setMax, useStats } from '../../lib/stats'

const SECONDS = 60
const clamp = (n: number) => Math.min(11, Math.max(1, n)) as Grade

export default function Blitz() {
  const { t, lang, loc } = useLang()
  const { profile } = useProgress()
  const { blitzBest } = useStats()
  const [subject, setSubject] = useState<Subject | 'all'>('all')
  const [phase, setPhase] = useState<'idle' | 'run' | 'over'>('idle')
  const [left, setLeft] = useState(SECONDS)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [item, setItem] = useState<QItem | null>(null)
  const [picked, setPicked] = useState<number | null>(null)
  const scoreRef = useRef(0)

  const items = useMemo(() => {
    const g = profile.grade ?? 5
    const near = pool(subject === 'all' ? 'all' : [subject], [clamp(g - 1), clamp(g), clamp(g + 1)])
    return near.length >= 12 ? near : pool(subject === 'all' ? 'all' : [subject])
  }, [subject, profile.grade])
  const nextItem = () => setItem(items[Math.floor(Math.random() * items.length)] ?? null)
  const order = useMemo(() => (item ? item.quiz.options.en.map((_, k) => k).sort(() => Math.random() - 0.5) : []), [item])

  useEffect(() => { if (phase !== 'run') return; const id = setInterval(() => setLeft((l) => l - 1), 1000); return () => clearInterval(id) }, [phase])
  useEffect(() => { if (phase === 'run' && left <= 0) { setPhase('over'); beep('win'); setMax('blitzBest', scoreRef.current) } }, [left, phase])

  const start = () => { scoreRef.current = 0; setScore(0); setStreak(0); setLeft(SECONDS); setPicked(null); nextItem(); setPhase('run') }
  const answer = (k: number) => {
    if (picked !== null || !item) return
    setPicked(k); const good = k === item.quiz.answer
    if (good) { scoreRef.current += 1; setScore(scoreRef.current); setStreak((s) => s + 1) } else setStreak(0)
    beep(good ? 'ok' : 'bad')
    setTimeout(() => { setPicked(null); nextItem() }, good ? 450 : 800)
  }
  const opts = item ? (item.quiz.options[lang]?.length === item.quiz.options.en.length ? item.quiz.options[lang] : item.quiz.options.en) : []

  return (
    <GameShell title={t('g_blitz')}>
      {phase === 'idle' && (<div className="text-center">
        <TalimBot mood="think" size={96} float />
        <p className="text-talimi-muted mt-2">{t('g_blitz_d')}</p>
        <div className="flex gap-2 flex-wrap justify-center my-4">
          {(['all', ...subjects.map((s) => s.id)] as (Subject | 'all')[]).map((s) => (
            <button key={s} aria-pressed={subject === s} onClick={() => setSubject(s)} className={`px-3 py-2 rounded-xl text-sm font-bold ${subject === s ? 'bg-talimi-yellow text-talimi-dark' : 'card !rounded-xl text-talimi-muted'}`}>
              {s === 'all' ? t('all_subjects') : loc(subjects.find((x) => x.id === s)!.name)}</button>))}
        </div>
        {blitzBest > 0 && <p className="mb-3 font-bold text-talimi-yellow">{t('best')}: {blitzBest}</p>}
        <button className="btn-primary text-lg" onClick={start}>{t('blitz_start')}</button>
      </div>)}

      {phase === 'run' && item && (<>
        <div className="flex justify-between font-bold mb-1"><span className="flex items-center gap-1"><Timer size={18} />{left}s</span>
          <span className="flex items-center gap-1 text-orange-400"><Flame size={16} />{t('streak_n', { n: streak })}</span><span>{t('play_score')}: {score}</span></div>
        <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-5"><div className="h-full bg-talimi-yellow transition-all duration-1000 ease-linear" style={{ width: `${(left / SECONDS) * 100}%` }} /></div>
        <h2 className="text-2xl font-extrabold mb-4"><Rich text={item.quiz.q[lang] || item.quiz.q.en} size={30} /></h2>
        <div className="space-y-2.5">
          {order.map((k) => {
            const right = k === item.quiz.answer, state = picked === null ? '' : right ? 'right' : k === picked ? 'wrong' : ''
            return <button key={k} onClick={() => answer(k)} disabled={picked !== null}
              className={`w-full text-left text-lg font-bold rounded-2xl border-2 px-5 py-3.5 card ${state === 'right' ? '!border-green-400 !bg-green-500/20 anim-correct' : state === 'wrong' ? '!border-red-400 !bg-red-500/20 anim-wrong' : 'hover:bg-white/5'}`}><Rich text={opts[k]} size={24} /></button>
          })}
        </div>
      </>)}

      {phase === 'over' && (<div className="text-center"><TalimBot mood="cheer" size={96} /><p className="text-xl font-bold mt-2">{t('play_over')}</p>
        <p className="text-5xl font-display font-extrabold text-talimi-yellow my-3 pop">{score}</p><p className="text-talimi-muted">{t('best')}: {Math.max(blitzBest, score)}</p>
        <button className="btn-primary mt-5" onClick={start}>{t('play_again')}</button></div>)}
    </GameShell>
  )
}
