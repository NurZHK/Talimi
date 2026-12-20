import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Trash2, Send, Plus, X } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { useLang, Key } from '../i18n'
import TalimBot from '../components/TalimBot'
import Mascot, { MascotKind } from '../components/Mascot'
import Rich, { Sticker } from '../components/Sticker'
import { bump } from '../lib/stats'
import { beep } from '../lib/sound'

const TOPICS: { tag: string; kind: MascotKind | null }[] = [
  { tag: 'Math', kind: 'math' }, { tag: 'Science', kind: 'science' }, { tag: 'Language', kind: 'language' }, { tag: 'ICT', kind: 'ict' }, { tag: 'Chess', kind: 'chess' },
  { tag: 'Geography', kind: 'geography' }, { tag: 'History', kind: 'history' }, { tag: 'Kazakh', kind: 'kazakh' }, { tag: 'Logic', kind: 'logic' }, { tag: 'Other', kind: null },
]
const STICKERS = ['star', 'heart', 'apple', 'sun', 'tree', 'dog', 'bird', 'drop', 'cloud', 'sprout', 'pawn', 'knight', 'queen', 'king']
const MAX = 200
const DEMO = [
  { id: 'd1', body: 'I finished Counting and got every question right! :star:', tag: 'Math', created_at: new Date().toISOString(), user_id: 'x', profiles: { full_name: 'Aiya' }, post_likes: [{ user_id: 'a' }, { user_id: 'b' }] },
  { id: 'd2', body: 'Ice is a solid and steam is a gas. Science is cool. :drop:', tag: 'Science', created_at: new Date().toISOString(), user_id: 'y', profiles: { full_name: 'Dani' }, post_likes: [{ user_id: 'a' }] },
]

function ago(iso: string, lang: string, justNow: string) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000)
  if (s < 60) return justNow
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' })
  if (s < 3600) return rtf.format(-Math.round(s / 60), 'minute')
  if (s < 86400) return rtf.format(-Math.round(s / 3600), 'hour')
  return rtf.format(-Math.round(s / 86400), 'day')
}

export default function PostsPage() {
  const { user, configured } = useAuth()
  const { t, lang } = useLang()
  const [posts, setPosts] = useState<any[]>([])
  const [offline, setOffline] = useState(false)
  const [open, setOpen] = useState(false)
  const [body, setBody] = useState('')
  const [tag, setTag] = useState('Other')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const [freshId, setFreshId] = useState('')
  const area = useRef<HTMLTextAreaElement>(null)

  const load = useCallback(async () => {
    if (!configured) { setPosts(DEMO); setOffline(true); return }
    const { data, error } = await supabase.from('posts').select('id, body, tag, created_at, user_id, profiles(full_name, username), post_likes(user_id)').order('created_at', { ascending: false }).limit(50)
    if (error) { setPosts(DEMO); setOffline(true); return }
    setOffline(false); setPosts(data ?? [])
  }, [configured])
  useEffect(() => { load() }, [load])
  useEffect(() => { if (open) setTimeout(() => area.current?.focus(), 80) }, [open])

  const publish = async () => {
    const text = body.trim()
    if (!text || !user || busy) return
    setBusy(true); setMsg('')
    const { data, error } = await supabase.from('posts').insert({ body: text, tag, user_id: user.id }).select('id, body, tag, created_at, user_id, profiles(full_name, username), post_likes(user_id)').single()
    setBusy(false)
    if (error || !data) { setMsg(t('post_failed')); beep('bad'); return }
    bump('posts'); beep('win')
    setPosts((p) => [data, ...p]); setFreshId(data.id); setBody(''); setTag('Other'); setOpen(false)
  }
  const addSticker = (name: string) => {
    const el = area.current, token = `:${name}:`
    if (body.length + token.length > MAX) return
    const at = el?.selectionStart ?? body.length
    setBody(body.slice(0, at) + token + body.slice(at))
    setTimeout(() => { el?.focus(); el?.setSelectionRange(at + token.length, at + token.length) }, 0)
  }
  const like = async (p: any) => {
    if (!user || offline) return
    const mine = p.post_likes.some((l: any) => l.user_id === user.id)
    setPosts((all) => all.map((x) => x.id === p.id ? { ...x, post_likes: mine ? x.post_likes.filter((l: any) => l.user_id !== user.id) : [...x.post_likes, { user_id: user.id }] } : x)) // instant
    if (mine) await supabase.from('post_likes').delete().eq('post_id', p.id).eq('user_id', user.id)
    else await supabase.from('post_likes').insert({ post_id: p.id, user_id: user.id })
  }
  const remove = async (id: string) => { setPosts((p) => p.filter((x) => x.id !== id)); await supabase.from('posts').delete().eq('id', id) }

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <TalimBot mood="happy" size={72} className="flex-none" />
        <div><h1 className="text-2xl md:text-3xl font-bold">{t('posts_title')}</h1><p className="text-sm text-talimi-muted">{t('posts_sub')}</p></div>
      </div>
      {offline && <p className="card p-3 mb-4 text-sm text-talimi-muted">{t('posts_sample')}</p>}

      {posts.length === 0 && <div className="text-center py-10"><TalimBot mood="think" size={110} className="mx-auto" /><p className="text-talimi-muted mt-2">{t('no_posts')}</p></div>}

      <div className="space-y-3">
        {posts.map((p) => {
          const name = p.profiles?.username || p.profiles?.full_name || t('student')
          const liked = Boolean(user && p.post_likes.some((l: any) => l.user_id === user.id))
          const topic = TOPICS.find((x) => x.tag === p.tag) ?? TOPICS[TOPICS.length - 1]
          return (
            <article key={p.id} className={`card p-4 ${p.id === freshId ? 'fade-up !border-talimi-yellow/60' : ''}`}>
              <header className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-talimi-accent/20 flex items-center justify-center font-bold flex-none">{name[0]?.toUpperCase()}</div>
                <div className="min-w-0 flex-1"><p className="font-bold leading-tight truncate">{name}</p><p className="text-xs text-talimi-muted">{ago(p.created_at, lang, t('just_now'))}</p></div>
                <span className="flex items-center gap-1.5 text-xs font-bold bg-white/5 rounded-full pl-1 pr-2.5 py-0.5">{topic.kind ? <Mascot kind={topic.kind} size={22} /> : <TalimBot size={22} />}{t(`topic_${p.tag}` as Key)}</span>
              </header>
              <p className="mb-3 break-words text-[15px] leading-relaxed"><Rich text={p.body} size={22} /></p>
              <div className="flex items-center justify-between">
                <button onClick={() => like(p)} aria-pressed={liked} className={`flex items-center gap-1.5 text-sm font-bold px-3 py-1 rounded-full border transition active:scale-90 ${liked ? 'border-red-400 text-red-400 bg-red-500/10' : 'border-white/15 text-talimi-muted'}`}>
                  <span key={String(liked)} className={liked ? 'heart-pop inline-flex' : 'inline-flex'}><Heart size={14} fill={liked ? 'currentColor' : 'none'} /></span>{p.post_likes.length}
                </button>
                {user && p.user_id === user.id && !offline && <button onClick={() => remove(p.id)} className="text-talimi-muted hover:text-red-400 p-1" aria-label={t('del')}><Trash2 size={16} /></button>}
              </div>
            </article>
          )
        })}
      </div>

      <button onClick={() => setOpen(true)} aria-label={t('new_post')} className="fixed right-4 bottom-[calc(5.75rem+env(safe-area-inset-bottom,0px))] md:bottom-8 z-40 btn-primary !rounded-full !px-5 !py-3.5 shadow-2xl"><Plus size={22} /><span className="font-extrabold">{t('new_post')}</span></button>

      {open && (
        <div className="fixed inset-0 z-[70] bg-black/60 flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-label={t('new_post')} onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="card w-full max-w-lg !rounded-b-none sm:!rounded-3xl p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pop">
            <div className="flex items-center justify-between mb-3"><h2 className="text-xl font-extrabold">{t('new_post')}</h2><button onClick={() => setOpen(false)} aria-label={t('quit')} className="p-1 text-talimi-muted hover:text-white"><X /></button></div>
            {!user || offline ? (
              <div className="text-center py-4"><TalimBot mood="happy" size={90} className="mx-auto" cap /><p className="font-bold mt-2">{t('post_sign')}</p>
                {!offline && <Link to="/auth" onClick={() => setOpen(false)} className="btn-primary mt-4">{t('sign_in')}</Link>}</div>
            ) : (<>
              <div className="flex gap-2 overflow-x-auto pb-2 mb-2" role="group" aria-label={t('topic_label')}>
                {TOPICS.map(({ tag: g, kind }) => (
                  <button key={g} aria-pressed={tag === g} onClick={() => setTag(g)} className={`flex-none flex items-center gap-1.5 text-sm font-bold rounded-full pl-1.5 pr-3 py-1 transition ${tag === g ? 'bg-talimi-yellow text-talimi-dark' : 'bg-white/5 text-talimi-muted'}`}>
                    {kind ? <Mascot kind={kind} size={24} /> : <TalimBot size={24} />}{t(`topic_${g}` as Key)}</button>
                ))}
              </div>
              <textarea ref={area} className="input" rows={4} maxLength={MAX} value={body} onChange={(e) => setBody(e.target.value)} placeholder={t('posts_ph')} aria-label={t('new_post')} />
              <div className="flex gap-1.5 overflow-x-auto py-2" aria-label={t('stickers')}>
                {STICKERS.map((s) => <button key={s} onClick={() => addSticker(s)} aria-label={s} className="flex-none w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 active:scale-90 flex items-center justify-center"><Sticker name={s} size={26} /></button>)}
              </div>
              {body.trim() && <p className="text-sm bg-white/5 rounded-xl p-3 mb-2 break-words"><Rich text={body} size={22} /></p>}
              {msg && <p role="alert" className="text-sm text-red-400 mb-2">{msg}</p>}
              <div className="flex items-center justify-between gap-3">
                <span className={`text-sm font-bold ${body.length > MAX - 20 ? 'text-orange-400' : 'text-talimi-muted'}`}>{body.length}/{MAX}</span>
                <button className="btn-primary" onClick={publish} disabled={!body.trim() || busy}><Send size={16} />{busy ? '…' : t('post_btn')}</button>
              </div>
            </>)}
          </div>
        </div>
      )}
    </div>
  )
}
