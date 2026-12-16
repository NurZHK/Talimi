import { useParams, Link, useSearchParams } from 'react-router-dom'
import { ChevronLeft, Check, Lock, Clock, Star, ExternalLink, GraduationCap, Shuffle } from 'lucide-react'
import { getSubject, GRADES, Grade, lessonsFor } from '../data/content'
import { examKey, EXAM_PASS, questionCount } from '../lib/questions'
import { resources } from '../data/resources'
import { useProgress } from '../contexts/ProgressContext'
import { iconMap } from '../components/icons'
import { useLang } from '../i18n'
import { useContent } from '../contexts/ContentContext'
import TalimBot from '../components/TalimBot'
import Mascot, { MASCOTS } from '../components/Mascot'

export default function SubjectPage() {
  const { id } = useParams<{ id: string }>()
  const [params, setParams] = useSearchParams()
  const { ids, scores, profile } = useProgress()
  const { t, loc } = useLang()
  const { abstracts } = useContent()
  const subject = getSubject(id)
  const grade = (Number(params.get('grade')) || profile.grade || 1) as Grade

  if (!subject) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <p className="text-talimi-muted">{t('subj_nf')}</p>
        <Link to="/dashboard" className="text-talimi-yellow mt-4 inline-block">{t('subj_back')}</Link>
      </div>
    )
  }

  const mascot = MASCOTS[subject.id]
  const units = subject.units[grade] || []
  const flat = lessonsFor(subject, grade)
  const nextId = flat.find((l) => l.quiz && !ids.has(l.id))?.id
  const playable = flat.filter((l) => l.quiz?.length)
  const examOpen = playable.length > 0 && playable.every((l) => ids.has(l.id))
  const examDone = ids.has(examKey(subject.id, grade))
  const examN = Math.min(12, questionCount(subject.id, grade))
  const notes = abstracts.filter((a) => a.subject === subject.id && (subject.gradeless || a.grade === grade))
  const links = resources.filter((r) => r.subjects.includes(subject.id) && grade >= r.from && grade <= r.to)

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <Link to="/dashboard" className="inline-flex items-center gap-1 text-sm text-talimi-muted hover:text-white mb-6"><ChevronLeft size={16} /> {t('courses')}</Link>

      <div className="card p-4 flex items-center gap-4 mb-4">
        <Mascot kind={subject.id} size={84} className="flex-none" />
        <div className="min-w-0">
          <h1 className="text-2xl md:text-3xl font-bold">{loc(subject.name)}{!subject.gradeless && ` (${t('grade', { n: grade })})`}</h1>
          <p className="text-talimi-muted text-sm">{subject.gradeless ? t('chess_note') : flat.length ? t('lessons_of', { n: flat.filter((l) => ids.has(l.id)).length, m: flat.length }) : t('coming_soon')}</p>
        </div>
      </div>
      <div className="flex items-start gap-3 mb-6">
        <TalimBot mood="happy" size={52} className="flex-none" cap />
        <p className="card !rounded-2xl px-4 py-2 text-sm"><b>{mascot.name}:</b> {loc(mascot.say)} <span className="text-talimi-muted">{t('with_talimi')}</span></p>
      </div>

      {!subject.gradeless && (
        <div className="flex gap-2 mb-8 overflow-x-auto pb-1" role="tablist" aria-label={t('grade_label')}>
          {GRADES.map((g) => (
            <button key={g} role="tab" aria-selected={grade === g} onClick={() => setParams({ grade: String(g) })}
              className={`flex-shrink-0 px-4 py-2.5 rounded-2xl text-sm font-bold transition ${grade === g ? 'bg-talimi-yellow text-talimi-dark' : 'card !rounded-2xl text-talimi-muted hover:text-white'}`}>
              {t('grade', { n: g })}
            </button>
          ))}
        </div>
      )}

      {units.length === 0 ? <p className="text-talimi-muted">{t('subj_soon')}</p> : (
        <div className="flex flex-col items-center">
          {units.map((u) => (
            <section key={u.id} className="w-full flex flex-col items-center">
              <h2 className="w-full text-center text-sm font-bold text-talimi-muted border-t border-white/10 pt-4 mb-6">{loc(u.title)}</h2>
              {u.lessons.map((l, i) => {
                const LIcon = iconMap[l.icon || 'BookOpen'] || iconMap.BookOpen
                const done = ids.has(l.id)
                const prev = flat[flat.indexOf(l) - 1]
                const open = Boolean(l.quiz) && (l.id.startsWith('c_') || !prev || ids.has(prev.id))
                const current = l.id === nextId
                const offset = [0, -44, 0, 44][i % 4]
                const node = (
                  <div className="flex flex-col items-center mb-10" style={{ transform: `translateX(${offset}px)` }}>
                    <div className="relative">
                      {current && <div className="absolute -top-14 left-1/2 -translate-x-1/2"><TalimBot mood="cheer" size={52} float /></div>}
                      <div className={`w-20 h-20 rounded-full flex items-center justify-center transition active:translate-y-1 ${
                        done ? 'bg-talimi-mint text-talimi-dark shadow-[0_6px_0_#059669]'
                          : open ? 'bg-talimi-yellow text-talimi-dark shadow-[0_6px_0_#D99A0B]'
                          : 'bg-talimi-blue/60 text-talimi-muted shadow-[0_6px_0_#0F1C2E]'}`}>
                        {done ? <Check size={34} strokeWidth={3} /> : open ? <LIcon size={32} /> : <Lock size={26} />}
                      </div>
                    </div>
                    <p className="mt-3 text-sm font-bold text-center max-w-[150px]">{loc(l.title)}</p>
                    {done && (
                      <span className="flex gap-0.5 mt-0.5" aria-hidden="true">
                        {[33, 66, 100].map((n) => <Star key={n} size={14} className={(scores[l.id] ?? 100) >= n ? 'text-talimi-yellow' : 'text-white/20'} fill="currentColor" />)}
                      </span>
                    )}
                    <p className="text-xs text-talimi-muted flex items-center gap-1"><Clock size={11} />{t('min', { n: l.durationMinutes })} · {t('xp', { n: l.xp })}</p>
                  </div>
                )
                return open
                  ? <Link key={l.id} to={`/lesson/${subject.id}/${l.id}`} aria-label={loc(l.title)}>{node}</Link>
                  : <div key={l.id} aria-disabled="true">{node}</div>
              })}
            </section>
          ))}
        </div>
      )}

      {playable.length > 0 && (
        <section className="mt-2 grid gap-3">
          <Link to={`/quiz/${subject.id}/${grade}`} className="card card-hover p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-talimi-accent/20 text-talimi-bot flex items-center justify-center flex-none"><Shuffle size={24} /></div>
            <div><p className="font-bold">{t('mixed_quiz')}</p><p className="text-sm text-talimi-muted">{t('mixed_sub')}</p></div>
          </Link>
          {examOpen ? (
            <Link to={`/exam/${subject.id}/${grade}`} className={`card card-hover p-4 flex items-center gap-4 ${examDone ? '!border-green-400' : '!border-talimi-yellow/60'}`}>
              <div className="w-12 h-12 rounded-2xl bg-talimi-yellow text-talimi-dark flex items-center justify-center flex-none">{examDone ? <Check size={26} strokeWidth={3} /> : <GraduationCap size={26} />}</div>
              <div><p className="font-bold">{t('exam_title')}{examDone && ` · ${scores[examKey(subject.id, grade)] ?? EXAM_PASS}%`}</p><p className="text-sm text-talimi-muted">{t('exam_info', { n: examN, m: Math.max(2, Math.ceil(examN * 1.5)) })}</p></div>
            </Link>
          ) : (
            <div className="card p-4 flex items-center gap-4 opacity-60" aria-disabled="true">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-none"><Lock size={22} /></div>
              <div><p className="font-bold">{t('exam_title')}</p><p className="text-sm text-talimi-muted">{t('exam_locked')}</p></div>
            </div>
          )}
        </section>
      )}

      {notes.length > 0 && (
        <section className="mt-6">
          <h2 className="text-xl font-bold mb-3">{t('notes_title')}</h2>
          <div className="space-y-2">
            {notes.map((n) => (
              <details key={n.id} className="card p-4 group">
                <summary className="font-bold cursor-pointer list-none flex justify-between gap-3">{loc(n.title)}<span className="text-talimi-yellow group-open:rotate-45 transition-transform">+</span></summary>
                <p className="mt-3 text-sm text-talimi-muted whitespace-pre-wrap leading-relaxed">{loc(n.body)}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {links.length > 0 && (
        <section className="mt-6">
          <h2 className="text-xl font-bold">{t('resources_title')}</h2>
          <p className="text-xs text-talimi-muted mb-3">{t('resources_note')}</p>
          <div className="space-y-2">
            {links.map((r) => (
              <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="card card-hover p-4 flex items-start gap-3">
                <div className="flex-1 min-w-0"><p className="font-bold">{r.name}</p><p className="text-sm text-talimi-muted">{loc(r.desc)}</p></div>
                <ExternalLink size={18} className="text-talimi-yellow flex-none mt-1" />
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
