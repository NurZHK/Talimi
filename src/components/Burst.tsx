import { useMemo, CSSProperties } from 'react'

const COLORS = ['#FBBF24', '#34D399', '#60A5FA', '#F97316', '#A78BFA']

/** A small ring of sparks, shown on a correct answer. */
export default function Burst() {
  const bits = useMemo(() => Array.from({ length: 12 }, (_, i) => ({ a: (i / 12) * 360 + Math.random() * 15, d: 34 + Math.random() * 26, c: COLORS[i % COLORS.length] })), [])
  return (
    <span aria-hidden="true" className="absolute inset-0 pointer-events-none">
      {bits.map((b, i) => <span key={i} className="burst-dot" style={{ '--a': `${b.a}deg`, '--d': `${b.d}px`, background: b.c } as CSSProperties} />)}
    </span>
  )
}
