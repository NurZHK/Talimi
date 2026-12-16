import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Flame, Zap, Gamepad2, Award } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useProgress } from '../contexts/ProgressContext'
import { subjects, GRADES, Grade, lessonsFor } from '../data/content'
import { levelOf } from '../data/badges'
import { useAchievements } from '../contexts/AchievementsContext'
import { TIER_COLOR } from '../data/achievements'
import { iconMap } from '../components/icons'
import { useContent } from '../contexts/ContentContext'
import { useLang } from '../i18n'
import TalimBot from '../components/TalimBot'
import Mascot from '../components/Mascot'
import Confetti from '../components/Confetti'
import ProfileFields, { validBirth, isBirthdayToday } from '../components/ProfileFields'

const GOAL = 1 // lessons per day

export default function Dashboard() {
  const { user } = useAuth()
  const stats = useProgress()
  const ach = useAchievements()
  const { profile, saveProfile } = stats
  const { t, list, loc } = useLang()
  useContent() // re-render when teacher lessons load
  const [viewGrade, setViewGrade] = useState<number | null>(null)
  const [birth, setBirth] = useState('')
  const [grade, setGrade] = useState(0)
  const [err, setErr] = useState('')

  const facts = list('facts')
  const fact = facts[new Date().getDate() % facts.length]
  const { level, into } = levelOf(stats.xp)
  const current = (viewGrade ?? profile.grade ?? 1) as Grade
  const birthday = isBirthdayToday(profile.birth)

  const submit = async () => {
    if (!validBirth(birth) || grade < 1) { setErr(t('age_error')); return }
    setErr(''); await saveProfile(grade, birth)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {birthday && <Confetti count={70} />}
      <div className="card p-6 flex items-center gap-5 mb-6">
        <TalimBot mood={birthday ? 'cheer' : 'happy'} size={88} float cap className="flex-none" />
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl md:text-3xl font-bold">{birthday ? t('bday_hello') : user ? t('dash_welcome') : t('dash_hi')}</h1>
          <p className="text-talimi-muted text-sm truncate">
            {birthday ? t('bday_text') : user ? user.email : <>{t('dash_guest')} <Link to="/auth" className="text-talimi-yellow underline">{t('dash_signin')}</Link> {t('dash_tosave')}</>}
          </p>
          <div className="mt-3 max-w-xs">
            <div className="flex justify-between text-xs font-bold mb-1"><span>{t('level', { n: level })}</span><span className="text-talimi-muted">{into} / 100 XP</span></div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-talimi-yellow transition-all" style={{ width: `${into}%` }} /></div>
          </div>
        </div>
      </div>

      {!profile.grade && (
        <div className="card p-5 mb-6 !border-talimi-yellow/50">
          <h2 className="text-xl font-bold">{t('profile_title')}</h2>
          <p className="text-sm text-talimi-muted mb-4">{t('profile_text')}</p>
          <div className="max-w-sm"><ProfileFields birth={birth} grade={grade} onBirth={setBirth} onGrade={setGrade} /></div>
          {err && <p className="text-sm text-red-400 mt-2">{err}</p>}
          <button className="btn-primary mt-4" onClick={submit}>{t('save')}</button>
        </div>
      )}

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Stat icon={<Flame className="text-orange-400" />} label={t('streak')} value={t('days', { n: stats.streak })} />
        <Stat icon={<Zap className="text-talimi-yellow" />} label={t('total_xp')} value={String(stats.xp)} />
        <div className="card p-5">
          <p className="text-sm text-talimi-muted">{t('goal')}</p>
          <p className="font-bold text-lg">{t('goal_val', { n: Math.min(stats.lessons, GOAL), m: GOAL })}</p>
          <div className="h-2 rounded-full bg-white/10 mt-2 overflow-hidden"><div className="h-full bg-talimi-mint" style={{ width: `${Math.min(stats.lessons, GOAL) / GOAL * 100}%` }} /></div>
        </div>
      </div>

      <Link to="/play" className="card card-hover p-5 mb-8 flex items-center gap-4 !border-talimi-yellow/40">
        <div className="w-12 h-12 rounded-2xl bg-talimi-yellow text-talimi-dark flex items-center justify-center"><Gamepad2 /></div>
        <div><p className="font-bold">{t('play_title')}</p><p className="text-sm text-talimi-muted">{t('play_sub')}</p></div>
      </Link>

      <div className="flex items-end justify-between gap-3 flex-wrap mb-3">
        <h2 className="text-xl font-bold">{t('subjects_for_grade')} · {t('grade', { n: current })}</h2>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-3" role="tablist" aria-label={t('browse_grades')}>
        {GRADES.map((g) => (
          <button key={g} role="tab" aria-selected={g === current} onClick={() => setViewGrade(g)}
            className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-bold transition ${g === current ? 'bg-talimi-yellow text-talimi-dark' : 'card !rounded-xl text-talimi-muted hover:text-white'}`}>
            {g}{g === profile.grade && ' ★'}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
        {subjects.map((sub, idx) => {
          const lessons = lessonsFor(sub, current)
          const done = lessons.filter((l) => stats.ids.has(l.id)).length
          const Icon = iconMap[sub.icon]
          return (
            <Link key={sub.id} to={`/subject/${sub.id}?grade=${current}`} className="card card-hover p-5 flex items-center gap-4 fade-up" style={{ animationDelay: `${idx * 70}ms` }}>
              <Mascot kind={sub.id} size={56} className="flex-none" />
              <div className="flex-1 min-w-0">
                <p className="font-bold flex items-center gap-1.5">{Icon && <Icon size={16} className="text-talimi-bot" />}{loc(sub.name)}</p>
                <div className="h-2 rounded-full bg-white/10 mt-2 overflow-hidden"><div className="h-full bg-talimi-yellow" style={{ width: `${lessons.length ? done / lessons.length * 100 : 0}%` }} /></div>
                <p className="text-xs text-talimi-muted mt-1">{lessons.length ? t('lessons_of', { n: done, m: lessons.length }) : t('coming_soon')}</p>
              </div>
            </Link>
          )
        })}
      </div>

      <Link to="/achievements" className="card card-hover p-5 mb-8 block">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h2 className="text-xl font-bold flex items-center gap-2"><Award size={22} className="text-talimi-yellow" />{t('ach_title')}</h2>
          <span className="text-sm font-bold text-talimi-muted">{t('ach_sub', { n: ach.unlockedCount, m: ach.total })}</span>
        </div>
        <div className="h-2.5 rounded-full bg-white/10 overflow-hidden mb-4"><div className="h-full bg-talimi-yellow transition-all duration-700" style={{ width: `${(ach.unlockedCount / ach.total) * 100}%` }} /></div>
        <div className="flex gap-2 flex-wrap">
          {ach.items.filter((i) => i.unlocked).slice(-8).map((i) => { const Icon = iconMap[i.icon] || iconMap.Star; return <span key={i.key} title={loc(i.name)} className="w-11 h-11 rounded-full flex items-center justify-center text-talimi-dark" style={{ background: TIER_COLOR[i.tier] }}><Icon size={22} /></span> })}
          {ach.unlockedCount === 0 && <p className="text-sm text-talimi-muted">{loc(ach.items[0].desc)}</p>}
        </div>
      </Link>

      <div className="card p-5 flex items-center gap-4 border-dashed border-talimi-yellow/40">
        <TalimBot mood="think" size={56} className="flex-none" />
        <div><p className="font-bold">{t('fact_title')}</p><p className="text-sm text-talimi-muted">{fact}</p></div>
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
