import { Link } from 'react-router-dom'
import { subjects } from '../data/content'
import { Calculator, FlaskConical, Monitor, Flame, Globe, BookOpen } from 'lucide-react'

const iconMap: Record<string, any> = {
  Calculator,
  FlaskConical,
  Monitor
}

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-talimi-blue/20 to-transparent" />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-talimi-card border border-white/10 rounded-full px-4 py-1.5 text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-talimi-yellow animate-pulse" />
              <span className="text-talimi-muted">Beta • Kazakh first</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Learn{' '}
              <span className="text-talimi-yellow">Math, Science & ICT</span>
              <br />
              the smart way
            </h1>
            <p className="text-lg text-talimi-muted mb-8 leading-relaxed">
              Talimi brings gamified learning to elementary school.
              Daily streaks, community, and curricula for grades 1–4.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/auth" className="btn-primary text-base">
                Start free →
              </Link>
              <Link to="/dashboard" className="btn-secondary text-base">
                View dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Streak preview */}
      <section className="max-w-6xl mx-auto px-4 -mt-6 mb-16">
        <div className="bg-talimi-card border border-white/10 rounded-3xl p-5 md:p-7 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-talimi-yellow flex items-center justify-center shadow-glow-yellow">
                  <Flame className="text-talimi-dark" size={28} />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-talimi-dark text-talimi-yellow text-xs font-bold px-2 py-0.5 rounded-full border border-talimi-yellow">
                  12
                </div>
              </div>
              <div>
                <p className="text-sm text-talimi-muted">Current streak</p>
                <p className="text-xl font-bold">12 days <span className="text-talimi-yellow">on fire</span></p>
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {['M','T','W','T','F','S','S'].map((d, i) => (
                <div
                  key={i}
                  className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-medium
                    ${i === 2 ? 'bg-talimi-yellow text-talimi-dark font-bold' : 'bg-talimi-navy border border-white/5'}`}
                >
                  {d}
                </div>
              ))}
            </div>

            <div className="text-left sm:text-right">
              <p className="text-sm text-talimi-muted">XP this week</p>
              <p className="text-xl font-bold text-talimi-accent">1,240 XP</p>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section id="subjects" className="max-w-6xl mx-auto px-4 mb-20">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-1">Choose your path</h2>
          <p className="text-talimi-muted">Grades 1–4 • American & European aligned</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjects.map((subject) => {
            const Icon = iconMap[subject.icon] || Calculator
            const colorMap: Record<string, string> = {
              blue: 'bg-blue-500/20 text-blue-300',
              emerald: 'bg-emerald-500/20 text-emerald-300',
              purple: 'bg-purple-500/20 text-purple-300'
            }
            return (
              <Link
                key={subject.id}
                to={`/subject/${subject.id}`}
                className="card-hover bg-talimi-card border border-white/10 rounded-3xl p-6 block"
              >
                <div className={`w-12 h-12 rounded-2xl ${colorMap[subject.color]} flex items-center justify-center mb-4`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-bold mb-1">{subject.name.en}</h3>
                <p className="text-sm text-talimi-muted mb-4">
                  Grades 1–4 • Interactive lessons
                </p>
                <span className="text-talimi-yellow font-semibold text-sm">Explore →</span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 mb-20">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Why Talimi</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="text-center p-5">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-talimi-yellow/20 flex items-center justify-center mb-3">
              <Flame size={22} className="text-talimi-yellow" />
            </div>
            <h3 className="font-bold mb-1">Daily Streaks</h3>
            <p className="text-sm text-talimi-muted">Build real habits with streak tracking.</p>
          </div>
          <div className="text-center p-5">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-talimi-accent/20 flex items-center justify-center mb-3">
              <Globe size={22} className="text-talimi-accent" />
            </div>
            <h3 className="font-bold mb-1">4 Languages</h3>
            <p className="text-sm text-talimi-muted">Kazakh, Russian, English & Turkish.</p>
          </div>
          <div className="text-center p-5">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-purple-500/20 flex items-center justify-center mb-3">
              <BookOpen size={22} className="text-purple-300" />
            </div>
            <h3 className="font-bold mb-1">Grades 1–4</h3>
            <p className="text-sm text-talimi-muted">Structured content for elementary school.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 mb-20">
        <div className="bg-gradient-to-r from-talimi-blue to-talimi-navy border border-white/10 rounded-3xl p-8 md:p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready to start your streak?</h2>
          <p className="text-talimi-muted mb-6 max-w-md mx-auto">Join the first learners. Free while in beta.</p>
          <Link to="/auth" className="btn-primary inline-block">
            Create free account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-talimi-muted">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">Talimi</span>
            <span>© 2026</span>
          </div>
          <a href="https://github.com/NurZHK/Talimi" className="hover:text-white transition">
            GitHub
          </a>
        </div>
      </footer>
    </div>
  )
}
