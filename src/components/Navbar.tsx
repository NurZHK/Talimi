import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Menu, X, Flame, Zap } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useProgress } from '../contexts/ProgressContext'
import Logo from './Logo'

const links = [
  { to: '/dashboard', label: 'Learn' },
  { to: '/posts', label: 'Posts' },
  { to: '/leaderboard', label: 'Leaderboard' },
]

export default function Navbar() {
  const { user, signOut } = useAuth()
  const { xp, streak } = useProgress()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const cls = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-xl text-sm font-bold transition ${isActive ? 'bg-white/10 text-white' : 'text-talimi-muted hover:text-white'}`

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link to="/" onClick={() => setOpen(false)} aria-label="Talimi home"><Logo size={36} /></Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => <NavLink key={l.to} to={l.to} className={cls}>{l.label}</NavLink>)}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <span className="flex items-center gap-1 text-sm font-bold text-orange-400"><Flame size={16} />{streak}</span>
          <span className="flex items-center gap-1 text-sm font-bold text-talimi-yellow"><Zap size={16} />{xp}</span>
          {user ? (
            <button onClick={() => signOut()} className="btn-secondary !py-2 !px-4 text-sm">Sign out</button>
          ) : (
            <button onClick={() => navigate('/auth')} className="btn-primary !py-2 !px-4 text-sm">Sign in</button>
          )}
        </div>

        <button className="md:hidden p-2 rounded-xl hover:bg-white/5" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/5 px-4 py-4 space-y-1 bg-talimi-card">
          <div className="flex gap-4 pb-2 text-sm font-bold">
            <span className="flex items-center gap-1 text-orange-400"><Flame size={16} />{streak}</span>
            <span className="flex items-center gap-1 text-talimi-yellow"><Zap size={16} />{xp} XP</span>
          </div>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className={(p) => `block ${cls(p)}`}>{l.label}</NavLink>
          ))}
          {user ? (
            <button onClick={() => { signOut(); setOpen(false) }} className="block w-full text-left px-3 py-2 text-talimi-muted">Sign out</button>
          ) : (
            <button onClick={() => { navigate('/auth'); setOpen(false) }} className="btn-primary w-full text-sm mt-2">Sign in</button>
          )}
        </div>
      )}
    </nav>
  )
}
