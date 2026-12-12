import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { subjects } from '../data/content'
import { Flame, Calculator, FlaskConical, Monitor, ChevronRight } from 'lucide-react'

const iconMap: Record<string, any> = {
  Calculator,
  FlaskConical,
  Monitor
}

export default function Dashboard() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-talimi-yellow border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-1">
          {user ? `Welcome back` : 'Your learning dashboard'}
        </h1>
        <p className="text-talimi-muted text-sm">
          {user ? user.email : 'Sign in to save your progress'}
        </p>
      </div>

      {/* Streak + XP */}
      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        <div className="bg-talimi-card border border-white/10 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-talimi-yellow flex items-center justify-center shadow-glow-yellow">
            <Flame className="text-talimi-dark" size={24} />
          </div>
          <div>
            <p className="text-sm text-talimi-muted">Streak</p>
            <p className="text-2xl font-bold">12 days</p>
          </div>
        </div>
        <div className="bg-talimi-card border border-white/10 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-talimi-accent/20 flex items-center justify-center">
            <span className="text-talimi-accent font-bold text-lg">XP</span>
          </div>
          <div>
            <p className="text-sm text-talimi-muted">Total XP</p>
            <p className="text-2xl font-bold">1,240</p>
          </div>
        </div>
      </div>

      {/* Continue learning */}
      <h2 className="text-lg font-bold mb-4">Continue learning</h2>
      <div className="space-y-3 mb-10">
        {subjects.map((subject) => {
          const Icon = iconMap[subject.icon]
          return (
            <Link
              key={subject.id}
              to={`/subject/${subject.id}`}
              className="flex items-center justify-between bg-talimi-card border border-white/10 rounded-2xl p-4 hover:border-talimi-accent/40 transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <Icon size={20} className="text-talimi-accent" />
                </div>
                <div>
                  <p className="font-medium">{subject.name.en}</p>
                  <p className="text-xs text-talimi-muted">Grades 1–4</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-talimi-muted" />
            </Link>
          )
        })}
      </div>

      {!user && (
        <div className="bg-talimi-navy/60 border border-dashed border-white/20 rounded-2xl p-6 text-center">
          <p className="text-talimi-muted mb-4">Sign in to save streaks and progress across devices</p>
          <Link to="/auth" className="btn-primary inline-block text-sm">
            Sign in / Sign up
          </Link>
        </div>
      )}
    </div>
  )
}
