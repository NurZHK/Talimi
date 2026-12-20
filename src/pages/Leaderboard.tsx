import { useEffect, useState } from 'react'
import { Trophy } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { useChess } from '../lib/elo'
import { useLang } from '../i18n'
import TalimBot from '../components/TalimBot'
import Mascot from '../components/Mascot'

interface Row { id: string; full_name: string | null; xp: number; streak: number; chess_elo: number | null; chess_games: number }
const SAMPLE: Row[] = [
  { id: 'a', full_name: 'Aiya', xp: 320, streak: 7, chess_elo: 1210, chess_games: 18 }, { id: 'b', full_name: 'Dani', xp: 240, streak: 4, chess_elo: 980, chess_games: 9 }, { id: 'c', full_name: 'Timur', xp: 180, streak: 2, chess_elo: 860, chess_games: 5 },
]

export default function Leaderboard() {
  const { user, configured } = useAuth()
  const { t } = useLang()
  const mine = useChess()
  const [tab, setTab] = useState<'xp' | 'chess'>('xp')
  const [rows, setRows] = useState<Row[]>([])
  const [sample, setSample] = useState(false)

  useEffect(() => {
    if (!configured) { setRows(SAMPLE); setSample(true); return }
    let q = supabase.from('profiles').select('id, full_name, xp, streak, chess_elo, chess_games')
    q = tab === 'chess' ? q.not('chess_elo', 'is', null).order('chess_elo', { ascending: false }) : q.order('xp', { ascending: false })
    q.limit(20).then(({ data, error }) => { if (error || !data) { setRows(SAMPLE); setSample(true) } else { setRows(data as Row[]); setSample(false) } })
  }, [configured, tab])

  const list = sample && tab === 'chess' ? [...SAMPLE].sort((a, b) => (b.chess_elo ?? 0) - (a.chess_elo ?? 0)) : rows
  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-5">
        <TalimBot mood="cheer" size={72} cap className="flex-none" />
        <div><h1 className="text-2xl md:text-3xl font-bold">{t('board_title')}</h1><p className="text-sm text-talimi-muted">{tab === 'xp' ? t('board_sub') : t('chess_lb')}</p></div>
      </div>
      <div className="flex gap-2 mb-4" role="tablist">
        {(['xp', 'chess'] as const).map((k) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 ${tab === k ? 'bg-talimi-yellow text-talimi-dark' : 'card !rounded-xl text-talimi-muted'}`}>
            {k === 'chess' && <Mascot kind="chess" size={22} />}{k === 'xp' ? t('xp_lb') : t('chess_lb')}
          </button>
        ))}
      </div>
      {sample && <p className="card p-3 mb-4 text-sm text-talimi-muted">{t('board_sample')}</p>}
      {tab === 'chess' && !user && <p className="card p-3 mb-4 text-sm text-talimi-muted">{t('chess_lb_signin')} ({t('your_rating')}: {mine.rating})</p>}
      {list.length === 0 && <p className="text-talimi-muted text-center py-8">{t('chess_lb_empty')}</p>}
      <ol className="space-y-2">
        {list.map((r, i) => (
          <li key={r.id} className={`card p-4 flex items-center gap-4 fade-up ${r.id === user?.id ? '!border-talimi-yellow' : ''}`} style={{ animationDelay: `${Math.min(i, 10) * 40}ms` }}>
            <span className="w-8 text-center font-display text-xl font-extrabold">{i < 3 ? <Trophy className={['text-talimi-yellow', 'text-slate-300', 'text-orange-400'][i]} size={22} /> : i + 1}</span>
            <span className="flex-1 font-bold truncate">{r.full_name || t('student')}</span>
            {tab === 'xp'
              ? <><span className="text-sm text-talimi-muted">{t('day_streak', { n: r.streak })}</span><span className="font-bold text-talimi-yellow">{r.xp} XP</span></>
              : <><span className="text-sm text-talimi-muted">{t('games_n', { n: r.chess_games })}</span><span className="font-bold text-talimi-yellow">{r.chess_elo}</span></>}
          </li>
        ))}
      </ol>
    </div>
  )
}
