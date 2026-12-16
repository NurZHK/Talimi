import { useState } from 'react'
import { Lock } from 'lucide-react'
import { useAchievements } from '../contexts/AchievementsContext'
import { CATS, Cat, TIER_COLOR } from '../data/achievements'
import { iconMap } from '../components/icons'
import { useLang, Key } from '../i18n'
import TalimBot from '../components/TalimBot'

export default function AchievementsPage() {
  const { items, unlockedCount, total } = useAchievements()
  const { t, loc } = useLang()
  const [cat, setCat] = useState<Cat | 'all'>('all')
  const shown = items.filter((i) => cat === 'all' || i.cat === cat)
  const pct = Math.round((unlockedCount / total) * 100), R = 38, C = 2 * Math.PI * R

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="card p-5 flex items-center gap-5 mb-6">
        <div className="relative w-24 h-24 flex-none">
          <svg viewBox="0 0 100 100" className="-rotate-90" aria-hidden="true">
            <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="10" />
            <circle cx="50" cy="50" r={R} fill="none" stroke="#FBBF24" strokeWidth="10" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - unlockedCount / total)} style={{ transition: 'stroke-dashoffset .8s ease' }} />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-display text-xl font-extrabold">{pct}%</span>
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl md:text-3xl font-bold">{t('ach_title')}</h1>
          <p className="text-talimi-muted">{t('ach_sub', { n: unlockedCount, m: total })}</p>
        </div>
        <TalimBot mood="cheer" size={72} cap float className="flex-none hidden sm:block" />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-4" role="tablist">
        {(['all', ...CATS] as const).map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-bold transition ${cat === c ? 'bg-talimi-yellow text-talimi-dark' : 'card !rounded-xl text-talimi-muted hover:text-white'}`}>
            {c === 'all' ? t('ach_all') : t(`cat_${c}` as Key)}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {shown.map((a, idx) => {
          const Icon = iconMap[a.icon] || iconMap.Star, color = TIER_COLOR[a.tier]
          const p = Math.min(1, a.current / a.target)
          return (
            <div key={a.key} className={`card p-4 flex items-center gap-4 fade-up ${a.unlocked ? '' : 'opacity-70'}`} style={{ animationDelay: `${Math.min(idx, 12) * 40}ms`, borderColor: a.unlocked ? color : undefined }}>
              <div className="w-14 h-14 rounded-full flex items-center justify-center flex-none" style={a.unlocked ? { background: color, color: '#0B1220' } : { background: 'rgba(255,255,255,.08)' }}>
                {a.unlocked ? <Icon size={28} /> : <Lock size={22} className="text-talimi-muted" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-extrabold leading-tight">{loc(a.name)}</p>
                <p className="text-sm text-talimi-muted">{loc(a.desc)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full transition-all duration-700" style={{ width: `${a.unlocked ? 100 : p * 100}%`, background: a.unlocked ? color : '#60A5FA' }} /></div>
                  <span className="text-xs font-bold text-talimi-muted w-14 text-right">{a.unlocked ? '✓' : `${Math.min(a.current, a.target)}/${a.target}`}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
