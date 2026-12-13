import { Link } from 'react-router-dom'
import { Flame, Trophy, MessageCircle, Medal, Languages, Sparkles, Calculator, FlaskConical, Monitor, ChevronRight } from 'lucide-react'
import TalimBot from '../components/TalimBot'
import { subjects } from '../data/content'

const iconMap: Record<string, any> = { Calculator, FlaskConical, Monitor }
const features = [
  { icon: Flame, title: 'Daily streaks', text: 'Learn a little every day and watch your streak grow.' },
  { icon: Medal, title: 'Badges', text: 'Unlock badges for streaks, XP and finished courses.' },
  { icon: MessageCircle, title: 'Community posts', text: 'Share what you learned and cheer on other students.' },
  { icon: Trophy, title: 'Leaderboard', text: 'See who earned the most XP this week.' },
  { icon: Languages, title: 'Four languages', text: 'Kazakh, Russian, English and Turkish content.' },
  { icon: Sparkles, title: 'Works without an account', text: 'Try lessons right away. Sign in to save progress everywhere.' },
]

export default function Home() {
  return (
    <div>
      <section className="max-w-6xl mx-auto px-4 pt-12 pb-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.05]">Learn smarter. Stay consistent. Grow together.</h1>
          <p className="mt-5 text-talimi-muted text-lg max-w-md">
            Short Math and Science lessons for Grades 1–4. TalimBot cheers you on, one question at a time.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/subject/math" className="btn-primary">Try a lesson</Link>
            <Link to="/auth" className="btn-secondary">Create account</Link>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 -m-8 rounded-full bg-talimi-accent/20 blur-3xl" aria-hidden="true" />
            <TalimBot mood="cheer" size={280} float className="relative" />
          </div>
        </div>
      </section>

      <section id="subjects" className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Pick a subject</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {subjects.map((s) => {
            const Icon = iconMap[s.icon]
            const live = s.id !== 'ict'
            return (
              <Link key={s.id} to={`/subject/${s.id}`} className="card card-hover p-6 block">
                <div className="w-12 h-12 rounded-2xl bg-talimi-accent/15 flex items-center justify-center mb-4">
                  <Icon className="text-talimi-bot" size={26} />
                </div>
                <h3 className="text-xl font-bold">{s.name.en}</h3>
                <p className="text-sm text-talimi-muted mt-1">
                  {live ? 'Grade 1 and Grade 2 lessons are ready' : 'Lessons coming soon'}
                </p>
                <span className="mt-4 inline-flex items-center text-sm font-bold text-talimi-yellow">Open <ChevronRight size={16} /></span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-20">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Everything in one place</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-5">
              <Icon className="text-talimi-yellow mb-3" size={24} />
              <h3 className="font-bold text-lg">{title}</h3>
              <p className="text-sm text-talimi-muted mt-1">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/5 py-8 text-center text-sm text-talimi-muted">
        Made by NurZHK · Talimi
      </footer>
    </div>
  )
}
