import { useEffect, useState } from 'react'
import { Trophy } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import TalimBot from '../components/TalimBot'
import { useLang } from '../i18n'

interface Row { id: string; full_name: string | null; xp: number; streak: number }
const SAMPLE: Row[] = [
  { id: 'a', full_name: 'Aiya', xp: 320, streak: 7 }, { id: 'b', full_name: 'Dani', xp: 240, streak: 4 }, { id: 'c', full_name: 'Timur', xp: 180, streak: 2 },
]

export default function Leaderboard() {
  const { user, configured } = useAuth()
  const { t } = useLang()
  const [rows, setRows] = useState<Row[]>([])
  const [sample, setSample] = useState(false)

  useEffect(() => {
    if (!configured) { setRows(SAMPLE); setSample(true); return }
    supabase.from('profiles').select('id, full_name, xp, streak').order('xp', { ascending: false }).limit(20)
      .then(({ data, error }) => { if (error || !data) { setRows(SAMPLE); setSample(true) } else setRows(data as Row[]) })
  }, [configured])

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <TalimBot mood="cheer" size={64} />
        <div><h1 className="text-2xl md:text-3xl font-bold">{t('board_title')}</h1><p className="text-sm text-talimi-muted">{t('board_sub')}</p></div>
      </div>
      {sample && <p className="card p-3 mb-4 text-sm text-talimi-muted">{t('board_sample')}</p>}
      <ol className="space-y-2">
        {rows.map((r, i) => (
          <li key={r.id} className={`card p-4 flex items-center gap-4 ${r.id === user?.id ? '!border-talimi-yellow' : ''}`}>
            <span className="w-8 text-center font-display text-xl font-extrabold">{i < 3 ? <Trophy className={['text-talimi-yellow', 'text-slate-300', 'text-orange-400'][i]} size={22} /> : i + 1}</span>
            <span className="flex-1 font-bold truncate">{r.full_name || t('student')}</span>
            <span className="text-sm text-talimi-muted">{t('day_streak', { n: r.streak })}</span>
            <span className="font-bold text-talimi-yellow">{r.xp} XP</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
