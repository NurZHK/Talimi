import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { X, Timer, Check, X as Cross } from 'lucide-react'
import { getSubject, Grade } from '../data/content'
import { mixedSet, EXAM_PASS, examKey } from '../lib/questions'
import { useProgress } from '../contexts/ProgressContext'
import { useLang } from '../i18n'
import { beep } from '../lib/sound'
import Rich from '../components/Sticker'
import TalimBot from '../components/TalimBot'
import Mascot from '../components/Mascot'
import Confetti from '../components/Confetti'
import CountUp from '../components/CountUp'
import Burst from '../components/Burst'

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** A final exam (timed, answers revealed at the end) or, with `practice`, a mixed quiz with instant feedback. */
export default function ExamPage({ practice = false }: { practice?: boolean }) {
  const { subject: sid, grade: g } = useParams()
  const { complete } = useProgress()
  const { t, lang, loc } = useLang()
  const subject = getSubject(sid)
  const grade = (Number(g) || 1) as Grade

  const [round, setRound] = useState(0)
  const items = useMemo(() => (subject ? mixedSet(subject.id, grade, practice ? 8 : 12) : []), [subject, grade, practice, round])
  const orders = useMemo(() => items.map((x) => x.quiz.options.en.map((_, k) => k).sort(() => Math.random() - 0.5)), [items])
  const minutes = Math.max(2, Math.ceil(items.length * 1.5))

  const [phase, setPhase] = useState<'intro' | 'run' | 'result'>('intro')
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>([])
  const [left, setLeft] = useState(minutes * 60)
  const [ask, setAsk] = useState(false)
  const [res, setRes] = useState({ correct: 0, pct: 0, xp: 0 })
  const finished = useRef(false)

  const start = () => { finished.current = false; setAnswers(items.map(() => null)); setIdx(0); setLeft(minutes * 60); setAsk(false); setPhase('run') }
  const submit = async (list = answers) => {
    if (finished.current) return; finished.current = true
    const correct = list.filter((a, i) => a === items[i].quiz.answer).length
    const pct = Math.round((correct / items.length) * 100), passed = pct >= EXAM_PASS
    let xp = 0
    if (!practice && passed && subject) xp = await complete(examKey(subject.id, grade), 60, pct)
    beep(passed ? 'win' : 'bad'); setRes({ correct, pct, xp }); setAsk(false); setPhase('result')
  }
  useEffect(() => {
    if (phase !== 'run' || practice) return
    const id = setInterval(() => setLeft((l) => l - 1), 1000)
    return () => clearInterval(id)
  }, [phase, practice])
  useEffect(() => { if (phase === 'run' && !practice && left <= 0) submit() }, [left, phase, practice])

  if (!subject || !items.length) {
    return <div className="max-w-md mx-auto px-4 py-20 text-center"><TalimBot mood="think" size={110} /><p className="mt-4 text-talimi-muted">{t('exam_no_q')}</p><Link to="/dashboard" className="btn-primary mt-6">{t('subj_back')}</Link></div>
  }
  const back = `/subject/${subject.id}?grade=${grade}`
  const title = practice ? t('mixed_quiz') : t('exam_title')
  const optsOf = (i: number) => { const o = items[i].quiz.options; return o[lang]?.length === o.en.length ? o[lang] : o.en }
  const passed = res.pct >= EXAM_PASS

  if (phase === 'intro') return (
    <div className="max-w-md mx-auto px-4 py-10 text-center min-h-screen flex flex-col justify-center">
      <div className="flex justify-center items-end gap-2"><Mascot kind={subject.id} size={110} /><TalimBot mood="happy" size={80} /></div>
      <h1 className="text-3xl font-extrabold mt-4">{title}</h1>
      <p className="text-talimi-muted mt-1">{loc(subject.name)}{!subject.gradeless && ` · ${t('grade', { n: grade })}`}</p>
      <p className="mt-4 font-bold">{practice ? t('mixed_sub') : t('exam_info', { n: items.length, m: minutes })}</p>
      <div className="mt-8 flex gap-3 justify-center"><Link to={back} className="btn-secondary">{t('prev')}</Link><button className="btn-primary" onClick={start}>{t('exam_start')}</button></div>
    </div>
  )

  if (phase === 'result') return (
    <div className="max-w-md mx-auto px-4 py-10 text-center">
      {passed && <Confetti count={70} />}
      <div className="pop flex justify-center"><TalimBot mood={passed ? 'cheer' : 'sad'} size={130} cap={passed} /></div>
      <h1 className="text-3xl font-extrabold mt-3">{practice ? t('practice_done') : passed ? t('exam_passed') : t('exam_failed')}</h1>
      <p className="text-6xl font-display font-extrabold mt-3" style={{ color: passed ? '#4ADE80' : '#F87171' }}><CountUp to={res.pct} />%</p>
      <p className="text-talimi-muted">{t('correct_of', { n: res.correct, m: items.length })}{res.xp > 0 && ` ${t('xp_earned', { n: res.xp })}`}</p>
      {items.some((x, i) => answers[i] !== x.quiz.answer) && (
        <div className="card p-4 mt-5 text-left"><p className="font-bold mb-2">{t('review')}</p>
          <ul className="space-y-2 text-sm">{items.map((x, i) => answers[i] === x.quiz.answer ? null : (
            <li key={i}><Rich text={x.quiz.q[lang] || x.quiz.q.en} size={18} /><br /><span className="text-green-400 font-bold">{t('right_answer')}: <Rich text={optsOf(i)[x.quiz.answer]} size={16} /></span></li>))}</ul></div>)}
      <div className="mt-6 flex gap-3 justify-center"><Link to={back} className="btn-secondary">{t('cont')}</Link><button className="btn-primary" onClick={() => { setRound((r) => r + 1); setPhase('intro') }}>{t('retake')}</button></div>
    </div>
  )

  const q = items[idx].quiz, picked = answers[idx], locked = practice && picked !== null
  const answeredN = answers.filter((a) => a !== null).length
  return (
    <div className="min-h-screen flex flex-col max-w-xl mx-auto w-full px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center gap-3">
        <Link to={back} aria-label={t('quit')} className="p-2 rounded-xl hover:bg-white/5 text-talimi-muted"><X /></Link>
        <div className="flex-1 h-3 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-talimi-mint transition-all" style={{ width: `${(answeredN / items.length) * 100}%` }} /></div>
        {!practice && <span className={`flex items-center gap-1 font-bold tabular-nums ${left < 60 ? 'text-red-400' : ''}`} aria-label={t('time_left')}><Timer size={16} />{mmss(Math.max(0, left))}</span>}
      </div>
      {!practice && <div className="flex gap-1.5 flex-wrap justify-center mt-3">{items.map((_, i) => (
        <button key={i} onClick={() => setIdx(i)} aria-label={`${i + 1}`} className={`w-8 h-8 rounded-lg text-xs font-bold ${i === idx ? 'bg-talimi-yellow text-talimi-dark' : answers[i] !== null ? 'bg-talimi-accent/40' : 'card !rounded-lg text-talimi-muted'}`}>{i + 1}</button>))}</div>}

      <div className="flex-1 flex flex-col justify-center gap-5 py-5" key={idx}>
        <p className="text-sm font-bold text-talimi-muted fade-up">{idx + 1} / {items.length}</p>
        <h1 className="text-2xl md:text-3xl font-extrabold fade-up"><Rich text={q.q[lang] || q.q.en} size={34} /></h1>
        <div className="space-y-3">
          {orders[idx].map((k) => {
            const state = locked ? (k === q.answer ? 'right' : k === picked ? 'wrong' : '') : k === picked ? 'sel' : ''
            return (
              <button key={k} disabled={locked} onClick={() => { const a = [...answers]; a[idx] = k; setAnswers(a); beep(practice ? (k === q.answer ? 'ok' : 'bad') : 'ok') }}
                className={`relative w-full text-left text-lg font-bold rounded-2xl border-2 px-5 py-4 card ${state === 'right' ? `!border-green-400 !bg-green-500/20 ${picked === q.answer ? 'anim-correct' : ''}` : state === 'wrong' ? '!border-red-400 !bg-red-500/20 anim-wrong' : state === 'sel' ? '!border-talimi-accent !bg-talimi-accent/15' : 'hover:bg-white/5'}`}>
                <span className="flex items-center justify-between gap-2"><span><Rich text={optsOf(idx)[k]} size={26} /></span>
                  {state === 'right' && <Check className="pop text-green-400 flex-none" size={22} />}{state === 'wrong' && <Cross className="pop text-red-400 flex-none" size={22} />}</span>
                {state === 'right' && picked === q.answer && <Burst />}
              </button>)
          })}
        </div>
      </div>

      <div className="flex gap-3">
        {!practice && <button className="btn-secondary" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>{t('prev')}</button>}
        {idx < items.length - 1
          ? <button className="btn-primary flex-1" disabled={practice && picked === null} onClick={() => setIdx(idx + 1)}>{t('next')}</button>
          : <button className="btn-primary flex-1" disabled={practice && picked === null} onClick={() => (practice || answeredN === items.length ? submit() : setAsk(true))}>{t('submit')}</button>}
      </div>
      {!practice && <p className="text-center text-xs text-talimi-muted mt-2">{t('answered', { n: answeredN, m: items.length })}</p>}

      {ask && <div className="fixed inset-0 z-[70] bg-black/60 flex items-end sm:items-center justify-center p-4" role="dialog" aria-modal="true">
        <div className="card p-5 w-full max-w-sm pop"><p className="font-bold mb-4">{t('unanswered')}</p>
          <div className="flex gap-3"><button className="btn-secondary flex-1" onClick={() => setAsk(false)}>{t('submit_no')}</button><button className="btn-primary flex-1" onClick={() => submit()}>{t('submit_yes')}</button></div></div></div>}
    </div>
  )
}
