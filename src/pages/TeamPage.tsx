import { useState } from 'react'
import Mascot, { MASCOTS, MascotKind } from '../components/Mascot'
import TalimBot from '../components/TalimBot'
import type { Mood } from '../components/mascotParts'
import { useLang } from '../i18n'

const KINDS = Object.keys(MASCOTS) as MascotKind[]
const MOODS: Mood[] = ['happy', 'cheer', 'think', 'sad']

/** Meet the Talimi team: tap a character to change its mood. */
export default function TeamPage() {
  const { loc, t } = useLang()
  const [moods, setMoods] = useState<Record<string, Mood>>({})
  const next = (k: string) => setMoods((m) => ({ ...m, [k]: MOODS[(MOODS.indexOf(m[k] ?? 'happy') + 1) % MOODS.length] }))
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold">{t('team_title')}</h1>
      <p className="text-talimi-muted mb-6">{t('team_sub')}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        <button onClick={() => next('talimbot')} className="card card-hover p-4 text-center fade-up">
          <TalimBot mood={moods.talimbot ?? 'happy'} size={130} cap float className="mx-auto" />
          <p className="font-extrabold mt-1">TalimBot</p><p className="text-xs text-talimi-muted">Talimi</p>
        </button>
        {KINDS.map((k, i) => (
          <button key={k} onClick={() => next(k)} className="card card-hover p-4 text-center fade-up" style={{ animationDelay: `${(i + 1) * 40}ms` }}>
            <Mascot kind={k} mood={moods[k] ?? 'happy'} size={130} className="mx-auto" />
            <p className="font-extrabold mt-1">{MASCOTS[k].name}</p><p className="text-xs text-talimi-muted">{loc(MASCOTS[k].say)}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
