import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { Session, User } from '@supabase/supabase-js'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

type AuthContextType = {
  session: Session | null
  user: User | null
  loading: boolean
  configured: boolean
  signInWithEmail: (email: string, password: string) => Promise<{ error: any }>
  signUpWithEmail: (email: string, password: string, meta?: Record<string, string | number>) => Promise<{ error: any }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let subscription: { unsubscribe: () => void } | null = null

    const init = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        setSession(session)
        setUser(session?.user ?? null)

        const { data } = supabase.auth.onAuthStateChange((_event, session) => {
          setSession(session)
          setUser(session?.user ?? null)
          setLoading(false)
        })
        subscription = data.subscription
      } catch (e) {
        console.warn('Supabase auth init failed (key may be missing):', e)
      } finally {
        setLoading(false)
      }
    }

    init()

    return () => {
      subscription?.unsubscribe()
    }
  }, [])

  const signInWithEmail = async (email: string, password: string) => {
    if (!isSupabaseConfigured) {
      return { error: { message: 'Supabase is not configured. Add VITE_SUPABASE_ANON_KEY.' } }
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return { error }
  }

  const signUpWithEmail = async (email: string, password: string, meta?: Record<string, string | number>) => {
    if (!isSupabaseConfigured) {
      return { error: { message: 'Supabase is not configured. Add VITE_SUPABASE_ANON_KEY.' } }
    }
    // Send the confirmation link back to the site the student signed up on (works for any website you host Talimi on).
    // The address must also be allowed in Supabase: Authentication → URL Configuration → Redirect URLs.
    const emailRedirectTo = (import.meta.env.VITE_SITE_URL as string | undefined) || `${window.location.origin}${import.meta.env.BASE_URL}`
    const { data, error } = await supabase.auth.signUp({ email, password, options: { data: meta, emailRedirectTo } })
    if (error) return { error }
    if (!data.session) {
      // No session means Supabase still wants email confirmation. Try signing in; if it refuses, explain the setting.
      const r = await supabase.auth.signInWithPassword({ email, password })
      if (r.error) return { error: { message: 'Supabase still requires email confirmation. Turn off “Confirm email” in Authentication → Providers → Email.' } }
    }
    return { error: null }
  }

  const signOut = async () => {
    try {
      await supabase.auth.signOut()
    } catch {
      // ignore
    }
  }

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        loading,
        configured: isSupabaseConfigured,
        signInWithEmail,
        signUpWithEmail,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
