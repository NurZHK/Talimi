import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Trash2, Shield, Check } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { useContent } from '../contexts/ContentContext'
import { subjects, GRADES, SUBJECT_IDS } from '../data/content'
import TalimBot from '../components/TalimBot'

type Tri = { en: string; kk: string; ru: string }
const tri = (): Tri => ({ en: '', kk: '', ru: '' })
interface QForm { q: Tri; o: Tri; answer: number }
const newQ = (): QForm => ({ q: tri(), o: tri(), answer: 1 })
const ICONS = ['BookOpen', 'Calculator', 'FlaskConical', 'Languages', 'Cpu', 'Crown', 'Star', 'Lightbulb', 'Globe', 'Atom', 'Puzzle', 'Leaf']
const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean)
const LANG_LABEL = { en: 'English', kk: 'Қазақша', ru: 'Русский' } as const

function TriField({ label, value, onChange, area = false, rows = 3 }: { label: string; value: Tri; onChange: (v: Tri) => void; area?: boolean; rows?: number }) {
  return (
    <div>
      <p className="text-sm font-bold mb-1.5">{label}</p>
      <div className="grid gap-2">
        {(['en', 'kk', 'ru'] as const).map((k) => area
          ? <textarea key={k} className="input" rows={rows} placeholder={LANG_LABEL[k]} value={value[k]} onChange={(e) => onChange({ ...value, [k]: e.target.value })} />
          : <input key={k} className="input" placeholder={LANG_LABEL[k]} value={value[k]} onChange={(e) => onChange({ ...value, [k]: e.target.value })} />)}
      </div>
    </div>
  )
}

export default function AdminPage() {
  const { user } = useAuth()
  const { isAdmin, adminChecked, lessonRows, abstracts, refresh } = useContent()
  const [tab, setTab] = useState<'lesson' | 'abstract' | 'manage'>('lesson')
  const [subject, setSubject] = useState('math')
  const [grade, setGrade] = useState(1)
  const [title, setTitle] = useState<Tri>(tri())
  const [learn, setLearn] = useState<Tri>(tri())
  const [visual, setVisual] = useState('')
  const [video, setVideo] = useState('')
  const [icon, setIcon] = useState('BookOpen')
  const [xp, setXp] = useState(30)
  const [qs, setQs] = useState<QForm[]>([newQ()])
  const [body, setBody] = useState<Tri>(tri())
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const [confirmId, setConfirmId] = useState('')

  if (!adminChecked) return <div className="max-w-xl mx-auto px-4 py-16 text-center text-talimi-muted">…</div>
  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <TalimBot mood="think" size={110} />
        <p className="mt-4 font-bold">Admins only</p>
        <p className="text-sm text-talimi-muted mt-1">{user ? 'This account is not an admin. If this is the owner account, run supabase/RUN_ME.sql in the Supabase SQL Editor.' : 'Sign in with the admin account.'}</p>
        <Link to={user ? '/dashboard' : '/auth'} className="btn-primary mt-6">{user ? 'Back' : 'Sign in'}</Link>
      </div>
    )
  }

  const done = (ok: boolean, text: string) => { setMsg({ ok, text }); setBusy(false) }
  const fill = (t: Tri): Tri => ({ en: t.en.trim(), kk: t.kk.trim() || t.en.trim(), ru: t.ru.trim() || t.en.trim() })

  const saveLesson = async () => {
    setMsg(null)
    if (!title.en.trim()) return done(false, 'Please write the English title.')
    const quiz: any[] = []
    for (const [i, f] of qs.entries()) {
      const en = lines(f.o.en)
      if (!f.q.en.trim() || en.length < 2) return done(false, `Question ${i + 1}: write the English question and at least 2 options (one per line).`)
      if (f.answer < 1 || f.answer > en.length) return done(false, `Question ${i + 1}: the correct answer number must be between 1 and ${en.length}.`)
      const kk = lines(f.o.kk), ru = lines(f.o.ru)
      quiz.push({ q: fill(f.q), options: { en, kk: kk.length === en.length ? kk : en, ru: ru.length === en.length ? ru : en }, answer: f.answer - 1 })
    }
    if (video.trim() && !/^[A-Za-z0-9_-]{11}$/.test(video.trim())) return done(false, 'The YouTube id is the 11 characters after v= in the link.')
    setBusy(true)
    const { error } = await supabase.from('custom_lessons').insert({
      subject, grade, title: fill(title), learn: learn.en.trim() ? fill(learn) : null, visual: visual.trim() || null,
      video: video.trim() || null, icon, xp, quiz, created_by: user!.id,
    })
    if (error) return done(false, error.message)
    await refresh(); setTitle(tri()); setLearn(tri()); setVisual(''); setVideo(''); setQs([newQ()])
    done(true, 'Lesson saved. It is now on the lesson path.')
  }

  const saveAbstract = async () => {
    setMsg(null)
    if (!title.en.trim() || !body.en.trim()) return done(false, 'Write the English title and text.')
    setBusy(true)
    const { error } = await supabase.from('abstracts').insert({ subject, grade, title: fill(title), body: fill(body), created_by: user!.id })
    if (error) return done(false, error.message)
    await refresh(); setTitle(tri()); setBody(tri())
    done(true, 'Abstract saved. Students see it under “Study notes”.')
  }

  const remove = async (table: 'custom_lessons' | 'abstracts', id: string) => {
    if (confirmId !== id) { setConfirmId(id); return }
    const { error } = await supabase.from(table).delete().eq('id', id)
    setConfirmId(''); if (error) setMsg({ ok: false, text: error.message }); else await refresh()
  }

  const subjectName = (id: string) => subjects.find((s) => s.id === id)?.name.en ?? id
  const common = (
    <div className="grid grid-cols-2 gap-3">
      <label className="text-sm font-bold">Subject
        <select className="input mt-1.5" value={subject} onChange={(e) => setSubject(e.target.value)}>{SUBJECT_IDS.map((s) => <option key={s} value={s}>{subjectName(s)}</option>)}</select></label>
      <label className="text-sm font-bold">Grade
        <select className="input mt-1.5" value={grade} onChange={(e) => setGrade(Number(e.target.value))}>{GRADES.map((g) => <option key={g} value={g}>{g}</option>)}</select></label>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-talimi-yellow text-talimi-dark flex items-center justify-center"><Shield /></div>
        <div><h1 className="text-2xl md:text-3xl font-bold">Admin mode</h1><p className="text-sm text-talimi-muted">Add lessons and abstracts. Only English is required.</p></div>
      </div>

      <div className="flex gap-2 mb-6" role="tablist">
        {([['lesson', 'New lesson'], ['abstract', 'New abstract'], ['manage', `Manage (${lessonRows.length + abstracts.length})`]] as const).map(([k, label]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => { setTab(k); setMsg(null) }}
            className={`px-4 py-2.5 rounded-2xl text-sm font-bold ${tab === k ? 'bg-talimi-yellow text-talimi-dark' : 'card !rounded-2xl text-talimi-muted'}`}>{label}</button>
        ))}
      </div>

      {msg && <p role="status" className={`card p-3 mb-4 text-sm font-bold fade-up ${msg.ok ? '!border-green-400 text-green-400' : '!border-red-400 text-red-400'}`}>{msg.ok && <Check size={16} className="inline mr-1" />}{msg.text}</p>}

      {tab === 'lesson' && (
        <div className="space-y-5">
          {common}
          <TriField label="Lesson title" value={title} onChange={setTitle} />
          <TriField label="Explanation shown before the quiz (optional)" value={learn} onChange={setLearn} area rows={3} />
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm font-bold">Big line (optional)<input className="input mt-1.5" placeholder="2 + 3 = 5   or   :apple::apple:" value={visual} onChange={(e) => setVisual(e.target.value)} /></label>
            <label className="text-sm font-bold">YouTube id (optional)<input className="input mt-1.5" placeholder="11 characters" value={video} onChange={(e) => setVideo(e.target.value)} /></label>
            <label className="text-sm font-bold">Icon<select className="input mt-1.5" value={icon} onChange={(e) => setIcon(e.target.value)}>{ICONS.map((i) => <option key={i}>{i}</option>)}</select></label>
            <label className="text-sm font-bold">XP<input type="number" min={5} max={100} className="input mt-1.5" value={xp} onChange={(e) => setXp(Number(e.target.value))} /></label>
          </div>

          <h2 className="text-lg font-bold pt-2">Questions</h2>
          {qs.map((f, i) => (
            <div key={i} className="card p-4 space-y-3 fade-up">
              <div className="flex justify-between items-center"><p className="font-bold">Question {i + 1}</p>
                {qs.length > 1 && <button className="text-talimi-muted hover:text-red-400" aria-label="Remove question" onClick={() => setQs(qs.filter((_, j) => j !== i))}><Trash2 size={18} /></button>}</div>
              <TriField label="Question" value={f.q} onChange={(v) => setQs(qs.map((x, j) => j === i ? { ...x, q: v } : x))} />
              <TriField label="Options (one per line, same order in every language)" value={f.o} onChange={(v) => setQs(qs.map((x, j) => j === i ? { ...x, o: v } : x))} area rows={4} />
              <label className="text-sm font-bold block">Correct option number (1 = first line)
                <input type="number" min={1} className="input mt-1.5 !w-28" value={f.answer} onChange={(e) => setQs(qs.map((x, j) => j === i ? { ...x, answer: Number(e.target.value) } : x))} /></label>
            </div>
          ))}
          <button className="btn-secondary" onClick={() => setQs([...qs, newQ()])}><Plus size={18} />Add question</button>
          <div><button className="btn-primary w-full" disabled={busy} onClick={saveLesson}>{busy ? '…' : 'Save lesson'}</button></div>
        </div>
      )}

      {tab === 'abstract' && (
        <div className="space-y-5">
          {common}
          <TriField label="Title" value={title} onChange={setTitle} />
          <TriField label="Text (a short study note)" value={body} onChange={setBody} area rows={7} />
          <button className="btn-primary w-full" disabled={busy} onClick={saveAbstract}>{busy ? '…' : 'Save abstract'}</button>
        </div>
      )}

      {tab === 'manage' && (
        <div className="space-y-6">
          <section><h2 className="font-bold mb-2">Lessons</h2>
            {lessonRows.length === 0 && <p className="text-sm text-talimi-muted">No lessons yet.</p>}
            <div className="space-y-2">{lessonRows.map((r) => (
              <div key={r.id} className="card p-3 flex items-center gap-3">
                <div className="flex-1 min-w-0"><p className="font-bold truncate">{r.title.en}</p><p className="text-xs text-talimi-muted">{subjectName(r.subject)} · grade {r.grade}</p></div>
                <button onClick={() => remove('custom_lessons', r.id)} className={`px-3 py-1.5 rounded-xl text-sm font-bold ${confirmId === r.id ? 'bg-red-500 text-white' : 'text-talimi-muted hover:text-red-400'}`}>{confirmId === r.id ? 'Tap again to delete' : <Trash2 size={16} />}</button>
              </div>))}</div></section>
          <section><h2 className="font-bold mb-2">Abstracts</h2>
            {abstracts.length === 0 && <p className="text-sm text-talimi-muted">No abstracts yet.</p>}
            <div className="space-y-2">{abstracts.map((r) => (
              <div key={r.id} className="card p-3 flex items-center gap-3">
                <div className="flex-1 min-w-0"><p className="font-bold truncate">{r.title.en}</p><p className="text-xs text-talimi-muted">{subjectName(r.subject)} · grade {r.grade}</p></div>
                <button onClick={() => remove('abstracts', r.id)} className={`px-3 py-1.5 rounded-xl text-sm font-bold ${confirmId === r.id ? 'bg-red-500 text-white' : 'text-talimi-muted hover:text-red-400'}`}>{confirmId === r.id ? 'Tap again to delete' : <Trash2 size={16} />}</button>
              </div>))}</div></section>
        </div>
      )}
    </div>
  )
}
