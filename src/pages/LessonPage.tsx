import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { X, Heart, PlayCircle, Lightbulb, Volume2, Check, X as Cross } from 'lucide-react'
import { getSubject, gradeOfLesson } from '../data/content'
import { useProgress } from '../contexts/ProgressContext'
import { useContent } from '../contexts/ContentContext'
import { useLang } from '../i18n'
import { beep } from '../lib/sound'
import { noteLessonTime } from '../lib/stats'
import TalimBot, { Mood } from '../components/TalimBot'
import Confetti from '../components/Confetti'
import Burst from '../components/Burst'
import CountUp from '../components/CountUp'
import Rich from '../components/Sticker'
import Mascot from '../components/Mascot'
import ChessBoard from '../components/ChessBoard'

const pick = (a: string[]) => a[Math.floor(Math.random() * a.length)]
const VOICE: Record<string, string> = { kk: 'kk-KZ', ru: 'ru-RU', en: 'en-US', tr: 'tr-TR' }
const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window
function speak(text: string, lang: string) {
  if (!canSpeak) return
  try {
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text.replace(/:[a-z]+:/g, ' '))
    u.lang = VOICE[lang] || 'en-US'; u.rate = 0.9
    window.speechSynthesis.speak(u)
  } catch { /* speech not available */ }
}

export default function LessonPage() {
  const { subject: sid, lessonId } = useParams()
  const navigate = useNavigate()
  const { complete } = useProgress()
  const { t, list, lang, loc } = useLang()
  useContent() // re-render when teacher lessons load
  const subject = getSubject(sid)
  const lesson = subject
    ? Object.values(subject.units).flat().flatMap((u) => u.lessons).find((l) => l.id === lessonId)
    : undefined
  const quiz = lesson?.quiz

  const [phase, setPhase] = useState<'learn' | 'quiz'>('learn')
  const [i, setI] = useState(0)
  const [hearts, setHearts] = useState(3)
  const [correct, setCorrect] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [hidden, setHidden] = useState<number[]>([])
  const [hintUsed, setHintUsed] = useState(false)
  const [missed, setMissed] = useState<number[]>([])
  const [say, setSay] = useState<{ mood: Mood; text: string }>({ mood: 'happy', text: t('take_time') })
  const [result, setResult] = useState<null | { win: boolean; xp: number }>(null)

  const order = useMemo(() => (quiz ? quiz.map((q) => q.options.en.map((_, k) => k).sort(() => Math.random() - 0.5)) : []), [quiz])
  const back = `/subject/${sid}?grade=${subject ? gradeOfLesson(subject, lessonId ?? '') : 1}`

  if (!lesson || !quiz) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <TalimBot mood="think" size={110} />
        <p className="mt-4 text-talimi-muted">{t('not_ready')}</p>
        <Link to="/dashboard" className="btn-primary mt-6">{t('subj_back')}</Link>
      </div>
    )
  }

  if (phase === 'learn') {
    return (
      <div className="min-h-screen flex flex-col max-w-xl mx-auto w-full px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center gap-3">
          <Link to={back} aria-label={t('quit')} className="p-2 rounded-xl hover:bg-white/5 text-talimi-muted"><X /></Link>
          <p className="font-bold text-talimi-muted">{t('learn_title')}</p>
        </div>
        <div className="flex-1 flex flex-col justify-center gap-6 py-6">
          <div className="flex items-center gap-3">
            {subject && <Mascot kind={subject.id} size={64} className="flex-none" />}
            <h1 className="text-3xl font-extrabold">{loc(lesson.title)}</h1>
          </div>
          {lesson.visual && <div className="card py-8 text-center text-5xl md:text-6xl font-display font-extrabold tracking-wide break-words px-3" aria-hidden="true"><Rich text={lesson.visual} size={64} /></div>}
          <div className="flex items-start gap-3">
            <TalimBot mood="happy" size={72} className="flex-none" />
            <p className="card !rounded-2xl px-4 py-3 text-lg leading-snug">{lesson.learn ? loc(lesson.learn) : loc(lesson.description!)}</p>
          </div>
          {lesson.demo === 'chess' && <ChessBoard start={lessonId === 'c-knight' ? 'knight' : lessonId === 'c-pawn' ? 'pawn' : lessonId === 'c-rook' ? 'bishop' : 'rook'} />}
          {canSpeak && lesson.learn && (
            <button className="btn-secondary self-start !py-2 text-sm" onClick={() => speak(loc(lesson.learn!), lang)}><Volume2 size={16} />{t('listen')}</button>
          )}
          {lesson.video && (
            <div>
              <p className="flex items-center gap-2 font-bold mb-2"><PlayCircle size={18} />{t('watch')}</p>
              <div className="aspect-video rounded-2xl overflow-hidden border border-white/10">
                <iframe className="w-full h-full" src={`https://www.youtube-nocookie.com/embed/${lesson.video}`} title={loc(lesson.title)} loading="lazy" allowFullScreen />
              </div>
            </div>
          )}
        </div>
        <button className="btn-primary w-full text-lg" onClick={() => setPhase('quiz')}>{t('start_quiz')}</button>
      </div>
    )
  }

  const q = quiz[i]
  const isLast = i + 1 >= quiz.length
  const opts = q.options[lang]?.length === q.options.en.length ? q.options[lang] : q.options.en

  const finish = async (win: boolean, ok: number) => {
    const xp = win ? Math.max(5, Math.round(lesson.xp * (ok / quiz.length))) : 0
    const earned = win ? await complete(lesson.id, xp, Math.round((ok / quiz.length) * 100)) : 0
    if (win) noteLessonTime()
    beep(win ? 'win' : 'bad')
    setResult({ win, xp: earned })
  }

  const onHint = () => {
    const wrong = q.options.en.map((_, k) => k).filter((k) => k !== q.answer && k !== picked)
    if (!wrong.length) return
    setHidden([wrong[Math.floor(Math.random() * wrong.length)]]); setHintUsed(true)
  }

  const onCheck = () => {
    if (checked) {
      if (hearts < 1) return finish(false, correct)
      if (isLast) return finish(true, correct)
      setI(i + 1); setPicked(null); setChecked(false); setHidden([]); setSay({ mood: 'happy', text: t('next_q') })
      return
    }
    if (picked === null) return
    const good = picked === q.answer
    setChecked(true); beep(good ? 'ok' : 'bad')
    if (good) { setCorrect(correct + 1); setSay({ mood: 'cheer', text: pick(list('cheers')) }) }
    else { setHearts(hearts - 1); setMissed([...missed, i]); setSay({ mood: 'sad', text: pick(list('oops')) }) }
  }

  if (result) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        {result.win && <Confetti />}
        <div className="pop"><TalimBot mood={result.win ? 'cheer' : 'sad'} size={170} cap={result.win} /></div>
        <h1 className="text-3xl font-extrabold mt-4">{result.win ? t('done_title') : t('hearts_out')}</h1>
        {result.win && result.xp > 0 && <p className="text-5xl font-display font-extrabold text-talimi-yellow mt-3 fade-up">+<CountUp to={result.xp} /> XP</p>}
        <p className="text-talimi-muted mt-2 max-w-xs">
          {result.win ? `${t('correct_of', { n: correct, m: quiz.length })} ${result.xp > 0 ? t('xp_earned', { n: result.xp }) : t('no_xp')}` : t('hearts_text')}
        </p>
        {missed.length > 0 && (
          <div className="card mt-6 p-4 text-left w-full max-w-sm">
            <p className="font-bold mb-2">{t('review')}</p>
            <ul className="space-y-2 text-sm">
              {missed.map((m) => {
                const mq = quiz[m]; const mo = mq.options[lang]?.length === mq.options.en.length ? mq.options[lang] : mq.options.en
                return <li key={m}><Rich text={mq.q[lang] || mq.q.en} size={20} /><br /><span className="text-green-400 font-bold">{t('right_answer')}: <Rich text={mo[mq.answer]} size={18} /></span></li>
              })}
            </ul>
          </div>
        )}
        <div className="mt-8 flex gap-3">
          <button className="btn-secondary" onClick={() => navigate(0)}>{t('again')}</button>
          <button className="btn-primary" onClick={() => navigate(back)}>{t('cont')}</button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col max-w-xl mx-auto w-full px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center gap-4">
        <Link to={back} aria-label={t('quit')} className="p-2 rounded-xl hover:bg-white/5 text-talimi-muted"><X /></Link>
        <div className="flex-1 h-4 rounded-full bg-white/10 overflow-hidden" role="progressbar" aria-valuemin={0} aria-valuemax={quiz.length} aria-valuenow={i}>
          <div className="h-full bg-talimi-mint transition-all" style={{ width: `${(i / quiz.length) * 100}%` }} />
        </div>
        <span key={hearts} className="heart-pop flex items-center gap-1 font-bold text-red-400"><Heart size={18} fill="currentColor" />{hearts}</span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-6 py-6">
        <div className="flex items-center gap-3">
          <div key={`${i}-${checked}`} className={`flex-none ${checked ? (say.mood === 'cheer' ? 'bot-jump' : say.mood === 'sad' ? 'bot-shake' : '') : ''}`}>
            <TalimBot mood={say.mood} size={80} />
          </div>
          <p className="card !rounded-2xl px-4 py-2 text-sm font-semibold">{say.text}</p>
        </div>
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-3xl font-extrabold"><Rich text={q.q[lang] || q.q.en} size={36} /></h1>
          {canSpeak && <button aria-label={t('listen')} className="p-2 rounded-xl text-talimi-muted hover:text-white hover:bg-white/5 flex-shrink-0" onClick={() => speak(q.q[lang] || q.q.en, lang)}><Volume2 size={20} /></button>}
        </div>
        <div className="space-y-3">
          {order[i].map((k) => {
            const state = checked ? (k === q.answer ? 'right' : k === picked ? 'wrong' : '') : k === picked ? 'sel' : ''
            return (
              <button key={k} disabled={checked || hidden.includes(k)} onClick={() => setPicked(k)}
                className={`relative w-full text-left text-lg font-bold rounded-2xl border-2 px-5 py-4 transition card ${
                  state === 'right' ? `!border-green-400 !bg-green-500/20 ${picked === q.answer ? 'anim-correct' : ''}` : state === 'wrong' ? '!border-red-400 !bg-red-500/20 anim-wrong' : state === 'sel' ? '!border-talimi-accent !bg-talimi-accent/15' : 'hover:bg-white/5'} ${hidden.includes(k) ? 'opacity-20 line-through' : ''}`}>
                <span className="flex items-center justify-between gap-2">
                  <span><Rich text={opts[k]} size={26} /></span>
                  {state === 'right' && <Check className="pop text-green-400 flex-none" size={22} />}
                  {state === 'wrong' && <Cross className="pop text-red-400 flex-none" size={22} />}
                </span>
                {state === 'right' && picked === q.answer && <Burst />}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex gap-3">
        <button className="btn-secondary" disabled={hintUsed || checked} onClick={onHint} aria-label={t('hint')}><Lightbulb size={20} />{t('hint')}</button>
        <button className="btn-primary flex-1 text-lg" disabled={picked === null} onClick={onCheck}>
          {!checked ? t('check') : hearts < 1 || isLast ? t('finish') : t('cont')}
        </button>
      </div>
    </div>
  )
}
