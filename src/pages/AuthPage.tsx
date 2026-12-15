import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Logo from '../components/Logo'
import { useLang } from '../i18n'
import { useProgress } from '../contexts/ProgressContext'
import ProfileFields, { validBirth } from '../components/ProfileFields'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signInWithEmail, signUpWithEmail } = useAuth()
  const navigate = useNavigate()
  const { t } = useLang()
  const { saveProfile } = useProgress()
  const [birth, setBirth] = useState('')
  const [grade, setGrade] = useState(0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!isLogin && (!validBirth(birth) || grade < 1)) { setError(t('age_error')); return }
    setLoading(true)

    const { error } = isLogin
      ? await signInWithEmail(email, password)
      : await signUpWithEmail(email, password, { birth_date: birth, grade })

    setLoading(false)

    if (error) {
      setError(error.message || t('auth_error'))
    } else {
      if (!isLogin) await saveProfile(grade, birth)
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Logo size={48} className="justify-center mb-4" />
          <h1 className="text-2xl font-bold mb-1">
            {isLogin ? t('auth_welcome') : t('auth_create')}
          </h1>
          <p className="text-talimi-muted text-sm">
            {isLogin ? t('auth_welcome_sub') : t('auth_create_sub')}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-talimi-card border border-white/10 rounded-3xl p-6 space-y-4">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-sm rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm text-talimi-muted mb-1.5">{t('auth_email')}</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-talimi-navy border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-talimi-accent"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm text-talimi-muted mb-1.5">{t('auth_pass')}</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-talimi-navy border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-talimi-accent"
              placeholder="••••••••"
            />
          </div>

          {!isLogin && <ProfileFields birth={birth} grade={grade} onBirth={setBirth} onGrade={setGrade} />}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:opacity-60"
          >
            {loading ? t('auth_wait') : isLogin ? t('sign_in') : t('auth_create')}
          </button>

          <p className="text-center text-sm text-talimi-muted pt-2">
            {isLogin ? t('auth_no_acc') : t('auth_has_acc')}
            {' '}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-talimi-yellow font-medium hover:underline"
            >
              {isLogin ? t('auth_signup') : t('sign_in')}
            </button>
          </p>
        </form>

      </div>
    </div>
  )
}
