interface LogoProps {
  size?: number
  className?: string
  showText?: boolean
}

/** Talimi logo: a robot in a graduation cap. "Тәлім" means education in Kazakh. */
export default function Logo({ size = 40, className = '', showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className="drop-shadow-lg">
        <defs><linearGradient id="logo-g" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse"><stop stopColor="#3B82F6"/><stop offset="1" stopColor="#1E3A8A"/></linearGradient></defs>
        <rect width="64" height="64" rx="18" fill="url(#logo-g)"/>
        <rect x="12" y="30" width="40" height="24" rx="11" fill="#60A5FA"/>
        <rect x="16" y="34" width="32" height="16" rx="8" fill="#0B1220"/>
        <circle cx="25" cy="42" r="3.4" fill="#FBBF24"/><circle cx="39" cy="42" r="3.4" fill="#FBBF24"/>
        <path d="M27 47q5 3.5 10 0" stroke="#FBBF24" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
        <path d="M20 25v6q12 6 24 0v-6z" fill="#FBBF24"/>
        <path d="M32 9 58 20 32 31 6 20z" fill="#FFFFFF"/>
        <path d="M32 12.5 52 20 32 27.5 12 20z" fill="#E2E8F0"/>
        <path d="M54 21v11" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round"/><circle cx="54" cy="34" r="3" fill="#FBBF24"/>
      </svg>
      {showText && <span className="font-display text-2xl font-extrabold tracking-tight">Talimi</span>}
    </div>
  )
}
