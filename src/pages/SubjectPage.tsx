import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { getSubject, Grade } from '../data/content'
import { Calculator, FlaskConical, Monitor, ChevronLeft, Clock } from 'lucide-react'

const iconMap: Record<string, any> = {
  Calculator,
  FlaskConical,
  Monitor
}

export default function SubjectPage() {
  const { id } = useParams<{ id: string }>()
  const subject = getSubject(id as any)
  const [grade, setGrade] = useState<Grade>(1)

  if (!subject) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <p className="text-talimi-muted">Subject not found</p>
        <Link to="/" className="text-talimi-yellow mt-4 inline-block">← Back home</Link>
      </div>
    )
  }

  const Icon = iconMap[subject.icon]
  const units = subject.units[grade] || []

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/dashboard" className="inline-flex items-center gap-1 text-sm text-talimi-muted hover:text-white mb-6">
        <ChevronLeft size={16} /> Back
      </Link>

      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">
          <Icon size={28} className="text-talimi-accent" />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">{subject.name.en}</h1>
          <p className="text-talimi-muted text-sm">Elementary • Grades 1–4</p>
        </div>
      </div>

      {/* Grade selector */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
        {([1, 2, 3, 4] as Grade[]).map((g) => (
          <button
            key={g}
            onClick={() => setGrade(g)}
            className={`flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-medium transition
              ${grade === g
                ? 'bg-talimi-yellow text-talimi-dark'
                : 'bg-talimi-card border border-white/10 text-talimi-muted hover:text-white'}`}
          >
            Grade {g}
          </button>
        ))}
      </div>

      {/* Units & Lessons */}
      <div className="space-y-8">
        {units.length === 0 ? (
          <p className="text-talimi-muted">Content coming soon for this grade.</p>
        ) : (
          units.map((unit) => (
            <div key={unit.id}>
              <h2 className="text-lg font-bold mb-3">{unit.title.en}</h2>
              <div className="space-y-3">
                {unit.lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="bg-talimi-card border border-white/10 rounded-2xl p-4 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="font-medium truncate">{lesson.title.en}</p>
                      <p className="text-xs text-talimi-muted mt-0.5 line-clamp-1">{lesson.description.en}</p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <div className="hidden sm:flex items-center gap-1 text-xs text-talimi-muted">
                        <Clock size={12} />
                        {lesson.durationMinutes}m
                      </div>
                      <span className="text-xs font-medium bg-talimi-accent/20 text-talimi-accent px-2.5 py-1 rounded-full">
                        {lesson.xp} XP
                      </span>
                      <button className="btn-primary text-xs py-2 px-4">
                        Start
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
