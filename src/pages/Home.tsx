import { Link } from 'react-router-dom'
import { Flame, Trophy, MessageCircle, Medal, Languages, Gamepad2, ChevronRight } from 'lucide-react'
import Mascot from '../components/Mascot'
import TalimBot from '../components/TalimBot'
import { subjects } from '../data/content'
import { useContent } from '../contexts/ContentContext'
import { useLang, Key } from '../i18n'

const features: { icon: any; t: Key; x: Key }[] = [
  { icon: Flame, t: 'f_streak_t', x: 'f_streak_x' }, { icon: Medal, t: 'f_badges_t', x: 'f_badges_x' },
  { icon: MessageCircle, t: 'f_posts_t', x: 'f_posts_x' }, { icon: Trophy, t: 'f_board_t', x: 'f_board_x' },
  { icon: Gamepad2, t: 'f_game_t', x: 'f_game_x' }, { icon: Languages, t: 'f_lang_t', x: 'f_lang_x' },
]

export default function Home() {
  const { t, loc } = useLang()
  useContent() // re-render when teacher lessons load
  return (
    <div>
      <section className="max-w-6xl mx-auto px-4 pt-12 pb-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.05]">{t('home_title')}</h1>
          <p className="mt-5 text-talimi-muted text-lg max-w-md">{t('home_text')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/subject/math" className="btn-primary">{t('try_lesson')}</Link>
            <Link to="/auth" className="btn-secondary">{t('create_account')}</Link>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 -m-8 rounded-full bg-talimi-accent/20 blur-3xl" aria-hidden="true" />
            <TalimBot mood="cheer" size={280} float cap className="relative" />
          </div>
        </div>
      </section>

      <section id="subjects" className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">{t('pick_subject')}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {subjects.map((s, idx) => {
            return (
              <Link key={s.id} to={`/subject/${s.id}`} className="card card-hover p-6 block fade-up" style={{ animationDelay: `${idx * 80}ms` }}>
                <Mascot kind={s.id} size={72} className="mb-3" />
                <h3 className="text-xl font-bold">{loc(s.name)}</h3>
                <p className="text-sm text-talimi-muted mt-1">{t('grades_ready')}</p>
                <span className="mt-4 inline-flex items-center text-sm font-bold text-talimi-yellow">{t('open')} <ChevronRight size={16} /></span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-20">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">{t('everything')}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map(({ icon: Icon, t: title, x }) => (
            <div key={title} className="card p-5">
              <Icon className="text-talimi-yellow mb-3" size={24} />
              <h3 className="font-bold text-lg">{t(title)}</h3>
              <p className="text-sm text-talimi-muted mt-1">{t(x)}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/5 py-8 text-center text-sm text-talimi-muted">{t('made_by')} · Talimi · <Link to="/team" className="underline hover:text-white">{t('team_title')}</Link></footer>
    </div>
  )
}
