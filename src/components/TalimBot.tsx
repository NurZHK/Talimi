import { Svg, Grad, Shine, Shadow, Arm, Foot, INK, useIds, Mood as M } from './mascotParts'

export type Mood = M

interface Props { mood?: Mood; size?: number; float?: boolean; cap?: boolean; className?: string }

/** TalimBot, the Talimi robot: a friendly, hand-drawn-style robot with a glowing visor face and a graduation cap. */
export default function TalimBot({ mood = 'happy', size = 120, float = false, cap = false, className = '' }: Props) {
  const id = useIds()
  const glow = { filter: 'drop-shadow(0 0 3px #FFD65A)' }
  const eye = (cx: number, key: number) => mood === 'cheer'
    ? <path key={key} d={`M${cx - 9} 68q9 -13 18 0`} stroke="#FFD65A" strokeWidth="5" fill="none" strokeLinecap="round" />
    : <g key={key}><ellipse cx={cx} cy={mood === 'sad' ? 68 : 64} rx={mood === 'think' && key === 1 ? 6 : 8.5} ry={mood === 'sad' ? 8 : mood === 'think' && key === 1 ? 7 : 11} fill="#FFD65A" /><ellipse cx={cx + 2.5} cy={mood === 'sad' ? 65 : 60} rx="2.6" ry="3.6" fill="#fff" opacity=".9" /></g>
  const mouth = mood === 'sad' ? 'M68 86q12 -9 24 0' : mood === 'think' ? 'M70 84h20' : mood === 'cheer' ? 'M64 78q16 20 32 0z' : 'M67 80q13 12 26 0'
  return (
    <Svg size={size} label="TalimBot, the Talimi robot" className={`${float ? 'bot-float' : ''} ${className}`}>
      <defs>
        <Grad id={id('h')} a="#9BD0FF" b="#3B82F6" /><Grad id={id('b')} a="#5EA1FF" b="#2A62D4" />
      </defs>
      <Shadow />
      <Foot cx={64} color="#2A62D4" /><Foot cx={96} color="#2A62D4" />
      <Arm side="l" mood={mood} color="#4F8EF0" sx={54} sy={112} /><Arm side="r" mood={mood} color="#4F8EF0" sx={106} sy={112} />
      <rect x="54" y="100" width="52" height="44" rx="18" fill={`url(#${id('b')})`} stroke={INK} strokeWidth="3.5" />
      <circle cx="80" cy="123" r="9" fill="#FFD65A" stroke={INK} strokeWidth="2.6" style={glow} /><Shine cx={77} cy={120} rx={3} ry={2} o={0.8} />
      <path d="M62 108h36" stroke={INK} strokeWidth="2" opacity=".35" strokeLinecap="round" />
      {!cap && <><path d="M80 28V12" stroke={INK} strokeWidth="4.5" strokeLinecap="round" /><circle cx="80" cy="9" r="7.5" fill="#FFD65A" stroke={INK} strokeWidth="2.8" style={glow} /><Shine cx={77.5} cy={6.5} rx={2.4} ry={1.6} o={0.9} /></>}
      <circle cx="27" cy="68" r="10" fill="#2A62D4" stroke={INK} strokeWidth="3" /><circle cx="133" cy="68" r="10" fill="#2A62D4" stroke={INK} strokeWidth="3" />
      <rect x="30" y="26" width="100" height="84" rx="38" fill={`url(#${id('h')})`} stroke={INK} strokeWidth="3.6" />
      <Shine cx={56} cy={40} rx={20} ry={7} />
      <circle cx="42" cy="34" r="2.4" fill={INK} opacity=".35" /><circle cx="118" cy="34" r="2.4" fill={INK} opacity=".35" />
      <rect x="42" y="40" width="76" height="56" rx="27" fill="#0E1B2E" stroke={INK} strokeWidth="2.6" />
      <path d="M52 50q28 -10 56 0" stroke="#fff" strokeOpacity=".12" strokeWidth="5" fill="none" strokeLinecap="round" />
      <g style={glow} className="bot-eye">{eye(64, 0)}{eye(96, 1)}</g>
      {mood === 'sad' && <path d="M52 56l16 -7M108 56l-16 -7" stroke="#FFD65A" strokeWidth="3.2" strokeLinecap="round" />}
      {mood === 'think' && <path d="M88 50q8 -4 16 -1" stroke="#FFD65A" strokeWidth="3.2" fill="none" strokeLinecap="round" />}
      <path d={mouth} stroke="#FFD65A" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill={mood === 'cheer' ? '#FFD65A' : 'none'} style={glow} />
      <circle cx="48" cy="82" r="5" fill="#FF8FA3" opacity=".65" /><circle cx="112" cy="82" r="5" fill="#FF8FA3" opacity=".65" />
      {cap && (
        <g>
          <path d="M46 40v10q34 18 68 0V40z" fill="#FBBF24" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M80 6 130 26 80 46 30 26z" fill="#F8FAFC" stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
          <path d="M80 12 118 26 80 40 42 26z" fill="#DCE5F2" />
          <path d="M122 28v22" stroke={INK} strokeWidth="5" strokeLinecap="round" /><path d="M122 28v22" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="122" cy="54" r="5.5" fill="#FBBF24" stroke={INK} strokeWidth="2.6" />
        </g>
      )}
    </Svg>
  )
}
