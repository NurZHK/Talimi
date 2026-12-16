import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Flame, Zap, Volume2, VolumeX, BookOpen, Gamepad2, MessageCircle, Trophy, Menu, X, LogOut, LogIn } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useProgress } from '../contexts/ProgressContext'
import { useContent } from '../contexts/ContentContext'
import { useLang, LANGS, Lang, Key } from '../i18n'
import { isSoundOn, setSound } from '../lib/sound'
import Logo from './Logo'

const links: { to: string; label: Key; Icon: typeof BookOpen }[] = [
  { to: '/dashboard', label: 'nav_learn', Icon: BookOpen },
  { to: '/play', label: 'nav_play', Icon: Gamepad2 },
  { to: '/posts', label: 'nav_posts', Icon: MessageCircle },
  { to: '/leaderboard', label: 'nav_board', Icon: Trophy },
]

export default function Navbar() {
  const { user, signOut } = useAuth()
  const { xp, streak } = useProgress()
  const { isAdmin } = useContent()
  const { t, lang, setLang } = useLang()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [sheet, setSheet] = useState(false)
  const [sound, setSoundState] = useState(isSoundOn())
  useEffect(() => setSheet(false), [pathname])

  const desk = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-xl text-sm font-bold transition ${isActive ? 'bg-white/10 text-white' : 'text-talimi-muted hover:text-white'}`
  const toggleSound = () => { setSound(!sound); setSoundState(!sound) }
  const stats = (
    <>
      <span className="flex items-center gap-1 text-sm font-bold text-orange-400"><Flame size={16} />{streak}</span>
      <span className="flex items-center gap-1 text-sm font-bold text-talimi-yellow"><Zap size={16} />{xp}</span>
    </>
  )
  const langPicker = (
    <select aria-label={t('language')} value={lang} onChange={(e) => setLang(e.target.value as Lang)} className="input !w-auto !py-1.5 !px-3 !rounded-xl font-bold">
      {LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
    </select>
  )

  return (
    <>
      {/* Top bar */}
      <nav className="sticky top-0 z-40 glass border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Talimi"><Logo size={38} /></Link>
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => <NavLink key={l.to} to={l.to} className={desk}>{t(l.label)}</NavLink>)}
            <NavLink to="/achievements" className={desk}>{t('nav_ach')}</NavLink>
            {isAdmin && <NavLink to="/admin" className={desk}>Admin</NavLink>}
          </div>
          <div className="flex items-center gap-3">
            {stats}
            <div className="hidden md:flex items-center gap-2">
              <button aria-label={t('sound')} aria-pressed={sound} className="p-2 rounded-xl text-talimi-muted hover:text-white hover:bg-white/5" onClick={toggleSound}>
                {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
              {langPicker}
              {user
                ? <button onClick={() => signOut()} className="btn-secondary !py-2 !px-4 text-sm">{t('sign_out')}</button>
                : <button onClick={() => navigate('/auth')} className="btn-primary !py-2 !px-4 text-sm">{t('sign_in')}</button>}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile island */}
      {sheet && <button aria-label={t('menu')} className="md:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setSheet(false)} />}
      {sheet && (
        <div className="md:hidden fixed left-4 right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] z-50 card p-4 space-y-3 shadow-2xl pop">
          <div className="flex items-center justify-between">
            <span className="font-bold">{t('language')}</span>{langPicker}
          </div>
          <div className="flex items-center justify-between">
            <span className="font-bold">{t('sound')}</span>
            <button aria-pressed={sound} onClick={toggleSound} className="btn-secondary !py-2 !px-4">{sound ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
          </div>
          <NavLink to="/achievements" className="btn-secondary w-full">{t('nav_ach')}</NavLink>
          {isAdmin && <NavLink to="/admin" className="btn-secondary w-full">Admin</NavLink>}
          {user
            ? <button onClick={() => { signOut(); setSheet(false) }} className="btn-secondary w-full"><LogOut size={18} />{t('sign_out')}</button>
            : <button onClick={() => navigate('/auth')} className="btn-primary w-full"><LogIn size={18} />{t('sign_in')}</button>}
        </div>
      )}
      <nav aria-label="Main" className="md:hidden fixed left-1/2 -translate-x-1/2 bottom-[max(1rem,env(safe-area-inset-bottom,0px))] z-50 flex items-center gap-1 p-1.5 rounded-full bg-talimi-card/90 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,.5)]">
        {links.map(({ to, label, Icon }) => (
          <NavLink key={to} to={to} aria-label={t(label)}
            className={({ isActive }) => `flex items-center gap-2 rounded-full h-12 transition-all duration-300 ${isActive ? 'bg-talimi-yellow text-talimi-dark px-4 font-extrabold' : 'w-12 justify-center text-talimi-muted active:scale-90'}`}>
            {({ isActive }) => (<><Icon size={22} />{isActive && <span className="text-sm">{t(label)}</span>}</>)}
          </NavLink>
        ))}
        <button aria-label={t('menu')} aria-expanded={sheet} onClick={() => setSheet(!sheet)}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition ${sheet ? 'bg-white/15 text-white' : 'text-talimi-muted'}`}>
          {sheet ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
    </>
  )
}
