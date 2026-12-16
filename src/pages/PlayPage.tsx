import { Link, Navigate, useParams } from 'react-router-dom'
import { Calculator, Puzzle, Brain, Crown, Target, Sparkles } from 'lucide-react'
import TalimBot from '../components/TalimBot'
import Mascot from '../components/Mascot'
import { useLang, Key } from '../i18n'
import { useStats } from '../lib/stats'
import QuickMath from './games/QuickMath'
import Memory from './games/Memory'
import Blitz from './games/Blitz'
import ChessPlay from './games/ChessPlay'
import Puzzles from './games/Puzzles'

const GAMES = [
  { id: 'math', title: 'g_math', desc: 'g_math_d', Icon: Calculator, color: '#F97316', mascot: 'math' as const },
  { id: 'memory', title: 'g_memory', desc: 'g_memory_d', Icon: Puzzle, color: '#A78BFA', mascot: 'logic' as const },
  { id: 'blitz', title: 'g_blitz', desc: 'g_blitz_d', Icon: Brain, color: '#34D399', mascot: 'science' as const },
  { id: 'chess', title: 'g_chess', desc: 'g_chess_d', Icon: Crown, color: '#E2E8F0', mascot: 'chess' as const },
  { id: 'puzzles', title: 'g_puzzles', desc: 'g_puzzles_d', Icon: Target, color: '#FBBF24', mascot: 'chess' as const },
]
const SCREENS: Record<string, () => JSX.Element> = { math: QuickMath, memory: Memory, blitz: Blitz, chess: ChessPlay, puzzles: Puzzles }

export default function PlayPage() {
  const { game } = useParams()
  const { t } = useLang()
  const s = useStats()
  if (game) { const Screen = SCREENS[game]; return Screen ? <Screen /> : <Navigate to="/play" replace /> }

  const best: Record<string, string> = { math: s.quickBest ? `${t('best')}: ${s.quickBest}` : '', memory: s.memoryBestMoves ? `${t('best')}: ${s.memoryBestMoves} ${t('moves')}` : '', blitz: s.blitzBest ? `${t('best')}: ${s.blitzBest}` : '', chess: s.chessWins ? `${s.chessWins} ✓` : '', puzzles: s.puzzles ? t('solved_n', { n: s.puzzles }) : '' }
  const today = GAMES[new Date().getDate() % GAMES.length]

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="card p-5 flex items-center gap-5 mb-6">
        <TalimBot mood="cheer" size={88} float cap className="flex-none" />
        <div><h1 className="text-3xl font-extrabold">{t('games_title')}</h1><p className="text-talimi-muted">{t('games_sub')}</p></div>
      </div>

      <Link to={`/play/${today.id}`} className="card card-hover p-5 mb-6 flex items-center gap-4 !border-talimi-yellow/60 relative overflow-hidden fade-up">
        <Sparkles className="absolute right-4 top-4 text-talimi-yellow/60" />
        <Mascot kind={today.mascot} size={72} className="flex-none" />
        <div className="min-w-0"><p className="text-xs font-bold uppercase tracking-wide text-talimi-yellow">{t('game_day')}</p>
          <p className="text-2xl font-extrabold">{t(today.title as Key)}</p><p className="text-sm text-talimi-muted">{t(today.desc as Key)}</p></div>
      </Link>

      <div className="grid sm:grid-cols-2 gap-4">
        {GAMES.map(({ id, title, desc, Icon, color }, i) => (
          <Link key={id} to={`/play/${id}`} className="card card-hover p-5 flex items-center gap-4 fade-up" style={{ animationDelay: `${i * 70}ms` }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-none text-talimi-dark" style={{ background: color }}><Icon size={28} /></div>
            <div className="min-w-0 flex-1"><p className="text-lg font-extrabold">{t(title as Key)}</p><p className="text-sm text-talimi-muted">{t(desc as Key)}</p>
              {best[id] && <p className="text-xs font-bold text-talimi-yellow mt-1">{best[id]}</p>}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
