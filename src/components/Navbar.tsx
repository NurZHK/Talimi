import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Logo from './Logo'
import { Menu, X, User } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" onClick={() => setOpen(false)}>
          <Logo size={36} />
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-talimi-muted">
          <Link to="/dashboard" className="hover:text-white transition">Dashboard</Link>
          <Link to="/#subjects" className="hover:text-white transition">Subjects</Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <button
                onClick={() => signOut()}
                className="text-sm text-talimi-muted hover:text-white transition"
              >
                Sign out
              </button>
              <div className="w-9 h-9 rounded-full bg-talimi-accent/20 flex items-center justify-center">
                <User size={18} className="text-talimi-accent" />
              </div>
            </>
          ) : (
            <button
              onClick={() => navigate('/auth')}
              className="btn-primary text-sm py-2 px-4"
            >
              Start Learning
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-xl hover:bg-white/5"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/5 px-4 py-4 space-y-3 bg-talimi-card">
          <Link
            to="/dashboard"
            onClick={() => setOpen(false)}
            className="block py-2 text-talimi-muted hover:text-white"
          >
            Dashboard
          </Link>
          {user ? (
            <button
              onClick={() => { signOut(); setOpen(false) }}
              className="block w-full text-left py-2 text-talimi-muted hover:text-white"
            >
              Sign out
            </button>
          ) : (
            <button
              onClick={() => { navigate('/auth'); setOpen(false) }}
              className="btn-primary w-full text-sm"
            >
              Start Learning
            </button>
          )}
        </div>
      )}
    </nav>
  )
}
