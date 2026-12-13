import { Link } from 'react-router-dom'
import { Flame, Zap, Lock, Calculator, FlaskConical } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useProgress } from '../contexts/ProgressContext'
import { subjects } from '../data/content'
import { badges } from '../data/badges'
import { iconMap } from '../components/icons'
import TalimBot from '../components/TalimBot'

const FACTS = [
  'Octopuses have three hearts.',
  'A day on Venus is longer than its year.',
  'Bananas are berries, but strawberries are not.',
  'Honey almost never goes bad.',
  'Your brain gets stronger every time you practice.',
]
const GOAL = 1 // lessons per day

export default function Dashboard() {
  const { user } = useAuth()
  const stats = useProgress()
  const fact = FACTS[new Date().getDate() % FACTS.length]
  const courses = [
    { subject: 'math', grade: 1, Icon: Calculator }, { subject: 'math', grade: 2, Icon: Calculator },
    { subject: 'science', grade: 1, Icon: FlaskConical }, { subject: 'science', grade: 2, Icon: FlaskConical },
  ] as const

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="card p-6 flex items-center gap-5 mb-6">
        <TalimBot mood="happy" size={88} float />
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">{user ? 'Welcome back!' : 'Hi, explorer!'}</h1>
          <p className="text-talimi-muted text-sm">
            {user ? user.email : <>You’re learning as a guest. <Link to="/auth" className="text-talimi-yellow underline">Sign in</Link> to save progress.</>}
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Stat icon={<Flame className="text-orange-400" />} label="Streak" value={`${stats.streak} days`} />
        <Stat icon={<Zap className="text-talimi-yellow" />} label="Total XP" value={String(stats.xp)} />
        <div className="card p-5">
          <p className="text-sm text-talimi-muted">Today’s goal</p>
          <p className="font-bold text-lg">{Math.min(stats.lessons, GOAL)} / {GOAL} lesson</p>
          <div className="h-2 rounded-full bg-white/10 mt-2 overflow-hidden"><div className="h-full bg-talimi-mint" style={{ width: `${Math.min(stats.lessons, GOAL) / GOAL * 100}%` }} /></div>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-3">Courses</h2>
      <div className="grid sm:grid-cols-2 gap-3 mb-8">
        {courses.map(({ subject, grade, Icon }) => {
          const lessons = subjects.find((s) => s.id === subject)!.units[grade].flatMap((u) => u.lessons)
          const done = lessons.filter((l) => stats.ids.has(l.id)).length
          return (
            <Link key={subject + grade} to={`/subject/${subject}?grade=${grade}`} className="card card-hover p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-talimi-accent/15 flex items-center justify-center"><Icon className="text-talimi-bot" size={24} /></div>
              <div className="flex-1 min-w-0">
                <p className="font-bold capitalize">{subject} (Grade {grade})</p>
                <div className="h-2 rounded-full bg-white/10 mt-2 overflow-hidden"><div className="h-full bg-talimi-yellow" style={{ width: `${done / lessons.length * 100}%` }} /></div>
                <p className="text-xs text-talimi-muted mt-1">{done} of {lessons.length} lessons</p>
              </div>
            </Link>
          )
        })}
      </div>

      <h2 className="text-xl font-bold mb-3">Badges</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
        {badges.map((b) => {
          const Icon = iconMap[b.icon]; const got = b.test(stats)
          return (
            <div key={b.key} className={`card p-4 text-center ${got ? '' : 'opacity-40'}`} title={b.hint}>
              <div className={`mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2 ${got ? 'bg-talimi-yellow text-talimi-dark' : 'bg-white/10'}`}>
                {got ? <Icon size={24} /> : <Lock size={20} />}
              </div>
              <p className="text-sm font-bold">{b.name}</p>
              <p className="text-xs text-talimi-muted">{b.hint}</p>
            </div>
          )
        })}
      </div>

      <div className="card p-5 flex items-center gap-4 border-dashed border-talimi-yellow/40">
        <TalimBot mood="think" size={56} />
        <div><p className="font-bold">TalimBot’s fun fact</p><p className="text-sm text-talimi-muted">{fact}</p></div>
      </div>
    </div>
  )
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="card p-5 flex items-center gap-4">
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">{icon}</div>
      <div><p className="text-sm text-talimi-muted">{label}</p><p className="text-xl font-bold">{value}</p></div>
    </div>
  )
}
