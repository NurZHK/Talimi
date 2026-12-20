import { useId, ReactNode } from 'react'

export type Mood = 'happy' | 'cheer' | 'sad' | 'think'
export const INK = '#14263D'

/** Unique gradient ids per instance, so many mascots can sit on one page without clashing. */
export function useIds() { const id = useId().replace(/:/g, ''); return (n: string) => `${n}${id}` }

export function Grad({ id, a, b, x2 = 0, y2 = 1 }: { id: string; a: string; b: string; x2?: number; y2?: number }) {
  return <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
}

/** Soft white highlight, the thing that makes flat shapes look hand-shaded. */
export const Shine = ({ cx, cy, rx, ry, rot = -25, o = 0.4 }: { cx: number; cy: number; rx: number; ry: number; rot?: number; o?: number }) =>
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" opacity={o} transform={`rotate(${rot} ${cx} ${cy})`} />

export const Shadow = () => <ellipse cx="80" cy="152" rx="38" ry="6" fill="#000" opacity=".22" />

/** Glossy cartoon eyes with a pupil and a sparkle. Cheering closes them into happy arcs. */
export function Eyes({ mood, x = 80, y, gap, r = 9 }: { mood: Mood; x?: number; y: number; gap: number; r?: number }) {
  const l = x - gap / 2, rt = x + gap / 2
  if (mood === 'cheer') return <path d={`M${l - r} ${y + 3}q${r} -${r * 1.5} ${r * 2} 0M${rt - r} ${y + 3}q${r} -${r * 1.5} ${r * 2} 0`} stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
  const look = mood === 'think' ? { dx: r * 0.35, dy: -r * 0.3 } : mood === 'sad' ? { dx: 0, dy: r * 0.35 } : { dx: 0, dy: 0 }
  return (
    <g className="bot-eye">
      {[l, rt].map((cx, i) => (
        <g key={i}>
          <ellipse cx={cx} cy={y} rx={r} ry={r * 1.15} fill="#fff" stroke={INK} strokeWidth="2.6" />
          <circle cx={cx + look.dx} cy={y + look.dy + 1} r={r * 0.58} fill={INK} />
          <circle cx={cx + look.dx + r * 0.2} cy={y + look.dy - r * 0.2} r={r * 0.22} fill="#fff" />
        </g>
      ))}
    </g>
  )
}

export function Brows({ mood, x = 80, y, gap, w = 11 }: { mood: Mood; x?: number; y: number; gap: number; w?: number }) {
  const l = x - gap / 2, r = x + gap / 2
  const d = mood === 'sad' ? `M${l - w} ${y + 3}l${w * 1.8} -5M${r + w} ${y + 3}l-${w * 1.8} -5`
    : mood === 'think' ? `M${l - w} ${y + 4}q${w} -4 ${w * 2} 0M${r - w} ${y - 4}q${w} -7 ${w * 2} -2`
    : mood === 'cheer' ? `M${l - w} ${y - 4}q${w} -7 ${w * 2} 0M${r - w} ${y - 4}q${w} -7 ${w * 2} 0`
    : `M${l - w} ${y}q${w} -5 ${w * 2} -1M${r - w} ${y - 1}q${w} -4 ${w * 2} 1`
  return <path d={d} stroke={INK} strokeWidth="3.4" fill="none" strokeLinecap="round" />
}

export function Mouth({ mood, x = 80, y }: { mood: Mood; x?: number; y: number }) {
  if (mood === 'sad') return <path d={`M${x - 9} ${y + 6}q9 -9 18 0`} stroke={INK} strokeWidth="3.6" fill="none" strokeLinecap="round" />
  if (mood === 'think') return <path d={`M${x - 8} ${y + 2}q8 4 16 -3`} stroke={INK} strokeWidth="3.6" fill="none" strokeLinecap="round" />
  const big = mood === 'cheer'
  const w = big ? 15 : 11, h = big ? 18 : 13
  return (
    <g>
      <path d={`M${x - w} ${y}q${w} ${h} ${w * 2} 0z`} fill="#7A1F2B" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d={`M${x - w * 0.55} ${y + h * 0.5}q${w * 0.55} ${h * 0.4} ${w * 1.1} 0q-${w * 0.55} -${h * 0.18} -${w * 1.1} 0z`} fill="#FF8FA3" />
    </g>
  )
}

export const Blush = ({ x = 80, y, gap }: { x?: number; y: number; gap: number }) =>
  <g fill="#FF8FA3" opacity=".6"><ellipse cx={x - gap / 2 - 4} cy={y} rx="7" ry="4.5" /><ellipse cx={x + gap / 2 + 4} cy={y} rx="7" ry="4.5" /></g>

/** Rounded arms with little hands. They wave when happy, go up when cheering and droop when sad. */
export function Arm({ side, mood, color, sx, sy, len = 28 }: { side: 'l' | 'r'; mood: Mood; color: string; sx: number; sy: number; len?: number }) {
  const d = side === 'l' ? -1 : 1
  let ex: number, ey: number, cx: number, cy: number
  if (mood === 'cheer') { ex = sx + d * 12; ey = sy - len * 1.2; cx = sx + d * 22; cy = sy - len * 0.4 }
  else if (mood === 'sad') { ex = sx + d * 4; ey = sy + len; cx = sx + d * 8; cy = sy + len * 0.5 }
  else if (mood === 'think' && side === 'r') { ex = sx - d * 10; ey = sy - len * 0.35; cx = sx + d * 16; cy = sy + 2 }
  else { ex = sx + d * len * 0.75; ey = sy + len * 0.78; cx = sx + d * len * 0.7; cy = sy + len * 0.15 }
  const path = `M${sx} ${sy}Q${cx} ${cy} ${ex} ${ey}`
  return (
    <g className={side === 'r' && mood === 'happy' ? 'arm-wave' : ''} style={{ transformOrigin: `${sx}px ${sy}px` }}>
      <path d={path} stroke={INK} strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d={path} stroke={color} strokeWidth="7.4" strokeLinecap="round" fill="none" />
      <circle cx={ex} cy={ey} r="6.6" fill={color} stroke={INK} strokeWidth="2.6" />
    </g>
  )
}

export const Foot = ({ cx, cy = 146, color }: { cx: number; cy?: number; color: string }) =>
  <ellipse cx={cx} cy={cy} rx="14" ry="7" fill={color} stroke={INK} strokeWidth="3" />

/** Everything on a character's face in one go. */
export function Face({ mood, x = 80, eyeY, gap, mouthY, r = 9, brows = true }: { mood: Mood; x?: number; eyeY: number; gap: number; mouthY: number; r?: number; brows?: boolean }) {
  return <g><Blush x={x} y={mouthY - 2} gap={gap + 8} />{brows && <Brows mood={mood} x={x} y={eyeY - r - 6} gap={gap} />}<Eyes mood={mood} x={x} y={eyeY} gap={gap} r={r} /><Mouth mood={mood} x={x} y={mouthY} /></g>
}

export function Sparkle({ x, y, s = 6, c = '#FFE27A' }: { x: number; y: number; s?: number; c?: string }) {
  return <path d={`M${x} ${y - s}L${x + s * 0.3} ${y - s * 0.3}L${x + s} ${y}L${x + s * 0.3} ${y + s * 0.3}L${x} ${y + s}L${x - s * 0.3} ${y + s * 0.3}L${x - s} ${y}L${x - s * 0.3} ${y - s * 0.3}Z`} fill={c} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
}

export function Svg({ size, label, className = '', children }: { size: number; label: string; className?: string; children: ReactNode }) {
  return <svg viewBox="0 0 160 160" width={size} height={size} role="img" aria-label={label} className={`mascot ${className}`}>{children}</svg>
}
