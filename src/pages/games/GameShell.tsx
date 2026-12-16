import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { ReactNode } from 'react'
import { useLang } from '../../i18n'

export default function GameShell({ title, children, wide = false }: { title: string; children: ReactNode; wide?: boolean }) {
  const { t } = useLang()
  return (
    <div className={`${wide ? 'max-w-2xl' : 'max-w-md'} mx-auto px-4 py-6`}>
      <Link to="/play" className="inline-flex items-center gap-1 text-sm text-talimi-muted hover:text-white mb-3"><ChevronLeft size={16} />{t('back_games')}</Link>
      <h1 className="text-3xl font-extrabold mb-4">{title}</h1>
      {children}
    </div>
  )
}
