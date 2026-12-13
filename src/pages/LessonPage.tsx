import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { X, Heart } from 'lucide-react'
import { getSubject, Subject } from '../data/content'
import { useProgress } from '../contexts/ProgressContext'
import TalimBot, { Mood } from '../components/TalimBot'
import Confetti from '../components/Confetti'

const CHEER = ['Great job!', 'You got it!', 'Super smart!', 'Beep boop, correct!', 'Awesome!']
const OOPS = ['Almost! Let’s try the next one.', 'Mistakes help us learn.', 'No worries, keep going!']
const pick = (a: string[]) => a[Math.floor(Math.random() * a.length)]

export default function LessonPage() {
  const { subject: sid, lessonId } = useParams()
  const navigate = useNavigate()
  const { complete } = useProgress()
  const subject = getSubject(sid as Subject)
  const lesson = subject
    ? ([1, 2, 3, 4] as const).flatMap((g) => subject.units[g].flatMap((u) => u.lessons)).find((l) => l.id === lessonId)
    : undefined
  const quiz = lesson?.quiz

  const [i, setI] = useState(0)
  const [hearts, setHearts] = useState(3)
  const [correct, setCorrect] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [say, setSay] = useState<{ mood: Mood; text: string }>({ mood: 'happy', text: 'Take your time. I’m here to help!' })
  const [result, setResult] = useState<null | { win: boolean; xp: number }>(null)

  const order = useMemo(() => (quiz ? quiz.map((q) => q.options.map((_, k) => k).sort(() => Math.random() - 0.5)) : []), [quiz])

  if (!lesson || !quiz) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <TalimBot mood="think" size={110} />
        <p className="mt-4 text-talimi-muted">This lesson isn’t ready yet.</p>
        <Link to="/dashboard" className="btn-primary mt-6">Back to courses</Link>
      </div>
    )
  }

  const q = quiz[i]
  const isLast = i + 1 >= quiz.length
  const back = `/subject/${sid}${lessonId?.startsWith('m2') || lessonId?.startsWith('s2') ? '?grade=2' : ''}`

  const finish = async (win: boolean, ok: number) => {
    const xp = win ? Math.max(5, Math.round(lesson.xp * (ok / quiz.length))) : 0
    const earned = win ? await complete(lesson.id, xp, Math.round((ok / quiz.length) * 100)) : 0
    setResult({ win, xp: earned })
  }

  const onCheck = () => {
    if (checked) {
      if (hearts < 1) return finish(false, correct)
      if (isLast) return finish(true, correct)
      setI(i + 1); setPicked(null); setChecked(false); setSay({ mood: 'happy', text: 'Next question!' })
      return
    }
    if (picked === null) return
    const good = picked === q.answer
    setChecked(true)
    if (good) { setCorrect(correct + 1); setSay({ mood: 'cheer', text: pick(CHEER) }) }
    else { setHearts(hearts - 1); setSay({ mood: 'sad', text: pick(OOPS) }) }
  }

  if (result) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        {result.win && <Confetti />}
        <div className="pop"><TalimBot mood={result.win ? 'cheer' : 'sad'} size={170} /></div>
        <h1 className="text-3xl font-extrabold mt-4">{result.win ? 'Lesson complete!' : 'Out of hearts'}</h1>
        <p className="text-talimi-muted mt-2 max-w-xs">
          {result.win ? `${correct} of ${quiz.length} correct. ${result.xp > 0 ? `+${result.xp} XP earned.` : 'No new XP for a replay, but great practice!'}` : 'That’s okay. Try this lesson again. I believe in you!'}
        </p>
        <div className="mt-8 flex gap-3">
          <button className="btn-secondary" onClick={() => navigate(0)}>Try again</button>
          <button className="btn-primary" onClick={() => navigate(back)}>Continue</button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col max-w-xl mx-auto w-full px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center gap-4">
        <Link to={back} aria-label="Quit lesson" className="p-2 rounded-xl hover:bg-white/5 text-talimi-muted"><X /></Link>
        <div className="flex-1 h-4 rounded-full bg-white/10 overflow-hidden" role="progressbar" aria-valuemin={0} aria-valuemax={quiz.length} aria-valuenow={i}>
          <div className="h-full bg-talimi-mint transition-all" style={{ width: `${(i / quiz.length) * 100}%` }} />
        </div>
        <span className="flex items-center gap-1 font-bold text-red-400"><Heart size={18} fill="currentColor" />{hearts}</span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-6 py-6">
        <div className="flex items-center gap-3">
          <TalimBot mood={say.mood} size={80} />
          <p className="card !rounded-2xl px-4 py-2 text-sm font-semibold">{say.text}</p>
        </div>
        <h1 className="text-3xl font-extrabold">{q.q}</h1>
        <div className="space-y-3">
          {order[i].map((k) => {
            const state = checked ? (k === q.answer ? 'right' : k === picked ? 'wrong' : '') : k === picked ? 'sel' : ''
            return (
              <button key={k} disabled={checked} onClick={() => setPicked(k)}
                className={`w-full text-left text-lg font-bold rounded-2xl border-2 px-5 py-4 transition card ${
                  state === 'right' ? '!border-green-400 !bg-green-500/20' : state === 'wrong' ? '!border-red-400 !bg-red-500/20' : state === 'sel' ? '!border-talimi-accent !bg-talimi-accent/15' : 'hover:bg-white/5'}`}>
                {q.options[k]}
              </button>
            )
          })}
        </div>
      </div>

      <button className="btn-primary w-full text-lg" disabled={picked === null} onClick={onCheck}>
        {!checked ? 'Check' : hearts < 1 || isLast ? 'Finish' : 'Continue'}
      </button>
    </div>
  )
}
