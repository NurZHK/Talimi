import { useMemo } from 'react'

const COLORS = ['#FBBF24', '#3B82F6', '#34D399', '#F97316', '#60A5FA']

/** A short burst of falling confetti for finished lessons. Hidden when reduced motion is on. */
export default function Confetti({ count = 40 }: { count?: number }) {
  const bits = useMemo(
    () => Array.from({ length: count }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 0.8,
      duration: 2.2 + Math.random() * 1.8,
      color: COLORS[i % COLORS.length],
    })),
    [count],
  )
  return (
    <div aria-hidden="true">
      {bits.map((b, i) => (
        <span key={i} className="confetti" style={{ left: `${b.left}%`, background: b.color, animationDelay: `${b.delay}s`, animationDuration: `${b.duration}s` }} />
      ))}
    </div>
  )
}
