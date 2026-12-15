import { createClient, SupabaseClient } from '@supabase/supabase-js'

// Your Supabase project (fitopykcipqwohuuupcf)
const FALLBACK_URL = 'https://fitopykcipqwohuuupcf.supabase.co'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || FALLBACK_URL
// The publishable key (formerly "anon key") is meant to be public; Row Level Security protects the data.
const FALLBACK_KEY = 'sb_publishable_1Nz5HMTWhLq9TbVUxVZsvQ_DAn6Su6a'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || FALLBACK_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

// createClient throws if URL is empty — always pass a valid URL
// Auth will only work once VITE_SUPABASE_ANON_KEY is set (GitHub Secret or .env)
export const supabase: SupabaseClient = createClient(
  supabaseUrl,
  supabaseAnonKey || 'public-anon-key-not-set'
)

export type Profile = {
  id: string
  username: string | null
  full_name: string | null
  avatar_url: string | null
  streak: number
  xp: number
  language: 'kk' | 'ru' | 'en' | 'tr'
  grade: number | null
  birth_date: string | null
  created_at: string
}
