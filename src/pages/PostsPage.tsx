import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Trash2, Send } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import TalimBot from '../components/TalimBot'
import { bump } from '../lib/stats'
import { useLang, Key } from '../i18n'

const TAGS = ['Math', 'Science', 'Language', 'ICT', 'Chess', 'Other']
const DEMO = [
  { id: 'd1', body: 'I finished Counting and got every question right!', tag: 'Math', created_at: new Date().toISOString(), user_id: 'x', profiles: { full_name: 'Aiya' }, post_likes: [{ user_id: 'a' }, { user_id: 'b' }] },
  { id: 'd2', body: 'Ice is a solid and steam is a gas. Science is cool.', tag: 'Science', created_at: new Date().toISOString(), user_id: 'y', profiles: { full_name: 'Dani' }, post_likes: [{ user_id: 'a' }] },
]

export default function PostsPage() {
  const { user, configured } = useAuth()
  const { t } = useLang()
  const [posts, setPosts] = useState<any[]>([])
  const [offline, setOffline] = useState(false)
  const [body, setBody] = useState('')
  const [tag, setTag] = useState('Other')
  const [msg, setMsg] = useState('')

  const load = useCallback(async () => {
    if (!configured) { setPosts(DEMO); setOffline(true); return }
    const { data, error } = await supabase
      .from('posts')
      .select('id, body, tag, created_at, user_id, profiles(full_name, username), post_likes(user_id)')
      .order('created_at', { ascending: false }).limit(50)
    if (error) { setPosts(DEMO); setOffline(true); return }
    setOffline(false); setPosts(data ?? [])
  }, [configured])
  useEffect(() => { load() }, [load])

  const publish = async () => {
    const text = body.trim()
    if (!text || !user) return
    const { error } = await supabase.from('posts').insert({ body: text, tag, user_id: user.id })
    if (error) { setMsg(error.message); return }
    bump('posts'); setBody(''); setMsg(''); load()
  }
  const like = async (p: any) => {
    if (!user || offline) return
    const mine = p.post_likes.some((l: any) => l.user_id === user.id)
    if (mine) await supabase.from('post_likes').delete().eq('post_id', p.id).eq('user_id', user.id)
    else await supabase.from('post_likes').insert({ post_id: p.id, user_id: user.id })
    load()
  }
  const remove = async (id: string) => { await supabase.from('posts').delete().eq('id', id); load() }

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <TalimBot mood="happy" size={64} />
        <div><h1 className="text-2xl md:text-3xl font-bold">{t('posts_title')}</h1><p className="text-sm text-talimi-muted">{t('posts_sub')}</p></div>
      </div>

      {offline && <p className="card p-3 mb-4 text-sm text-talimi-muted">{t('posts_sample')}</p>}

      {user && !offline ? (
        <div className="card p-4 mb-6">
          <textarea className="input" rows={3} maxLength={200} value={body} onChange={(e) => setBody(e.target.value)} placeholder={t('posts_ph')} aria-label="New post" />
          <div className="flex items-center justify-between gap-3 mt-3">
            <select className="input !w-auto" value={tag} onChange={(e) => setTag(e.target.value)} aria-label="Topic">{TAGS.map((x) => <option key={x} value={x}>{t(('topic_' + x) as Key)}</option>)}</select>
            <button className="btn-primary !py-2" onClick={publish} disabled={!body.trim()}><Send size={16} />{t('post_btn')}</button>
          </div>
          {msg && <p className="text-sm text-red-400 mt-2">{msg}</p>}
        </div>
      ) : (
        <p className="card p-4 mb-6 text-sm">
          <Link to="/auth" className="text-talimi-yellow font-bold underline">{t('sign_in')}</Link> {t('posts_signin_end')}
        </p>
      )}

      <div className="space-y-3">
        {posts.map((p) => {
          const name = p.profiles?.username || p.profiles?.full_name || t('student')
          const liked = Boolean(user && p.post_likes.some((l: any) => l.user_id === user.id))
          return (
            <article key={p.id} className="card p-4">
              <header className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-full bg-talimi-accent/20 flex items-center justify-center font-bold">{name[0]?.toUpperCase()}</div>
                <div><p className="font-bold leading-tight">{name}</p><p className="text-xs text-talimi-muted">{t(('topic_' + p.tag) as Key)}</p></div>
              </header>
              <p className="mb-3 break-words">{p.body}</p>
              <div className="flex items-center justify-between">
                <button onClick={() => like(p)} aria-pressed={liked} className={`flex items-center gap-1.5 text-sm font-bold px-3 py-1 rounded-full border ${liked ? 'border-red-400 text-red-400' : 'border-white/15 text-talimi-muted'}`}>
                  <Heart size={14} fill={liked ? 'currentColor' : 'none'} />{p.post_likes.length}
                </button>
                {user && p.user_id === user.id && !offline && (
                  <button onClick={() => remove(p.id)} className="text-talimi-muted hover:text-red-400 p-1" aria-label={t('del')}><Trash2 size={16} /></button>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
