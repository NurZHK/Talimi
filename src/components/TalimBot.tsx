export type Mood = 'happy' | 'cheer' | 'sad' | 'think'

interface Props {
  mood?: Mood
  size?: number
  float?: boolean
  cap?: boolean
  className?: string
}

/** TalimBot — the friendly Talimi robot. Moods change his eyes and mouth. */
export default function TalimBot({ mood = 'happy', size = 120, float = false, cap = false, className = '' }: Props) {
  const eyes =
    mood === 'cheer' ? (
      <path d="M36 62q7-11 14 0M70 62q7-11 14 0" stroke="#FBBF24" strokeWidth="5" fill="none" strokeLinecap="round" />
    ) : mood === 'think' ? (
      <>
        <circle className="bot-eye" cx="46" cy="60" r="7" fill="#FBBF24" />
        <circle className="bot-eye" cx="74" cy="58" r="4.5" fill="#FBBF24" />
        <path d="M66 49l16-4" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
      </>
    ) : (
      <>
        <circle className="bot-eye" cx="46" cy="60" r="7" fill="#FBBF24" />
        <circle className="bot-eye" cx="74" cy="60" r="7" fill="#FBBF24" />
      </>
    )
  const mouth =
    mood === 'sad' ? 'M50 80q10-9 20 0' : mood === 'think' ? 'M52 77h16' : 'M48 74q12 12 24 0'

  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role="img"
      aria-label="TalimBot, the Talimi robot"
      className={`${float ? 'bot-float' : ''} ${className}`}
    >
      <ellipse cx="60" cy="112" rx="28" ry="5" fill="#000" opacity=".25" />
      {!cap && (
        <>
          <line x1="60" y1="14" x2="60" y2="27" stroke="#1E3A5F" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="11" r="7" fill="#FBBF24" />
        </>
      )}
      <rect x="6" y="52" width="14" height="30" rx="7" fill="#3B82F6" />
      <rect x="100" y="52" width="14" height="30" rx="7" fill="#3B82F6" />
      <rect x="16" y="26" width="88" height="80" rx="32" fill="#60A5FA" />
      <rect x="16" y="26" width="88" height="80" rx="32" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="3" />
      <rect x="28" y="38" width="64" height="48" rx="22" fill="#0B1220" />
      {eyes}
      <path d={mouth} stroke="#FBBF24" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <circle cx="34" cy="78" r="5" fill="#F97316" opacity=".7" />
      <circle cx="86" cy="78" r="5" fill="#F97316" opacity=".7" />
      <rect x="44" y="92" width="32" height="8" rx="4" fill="#3B82F6" />
      {cap && (
        <>
          <path d="M36 22v12q24 12 48 0V22z" fill="#FBBF24" />
          <path d="M60 2 106 20 60 38 14 20z" fill="#fff" />
          <path d="M60 8 96 20 60 32 24 20z" fill="#E2E8F0" />
          <path d="M100 22v20" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" />
          <circle cx="100" cy="46" r="5" fill="#FBBF24" />
        </>
      )}
    </svg>
  )
}
