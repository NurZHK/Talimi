interface LogoProps {
  size?: number
  className?: string
  showText?: boolean
}

export default function Logo({ size = 40, className = '', showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" className="drop-shadow-lg">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B82F6" />
            <stop offset="1" stopColor="#60A5FA" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="13" fill="url(#logo-g)" />
        <line x1="24" y1="6" x2="24" y2="12" stroke="#0B1220" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="24" cy="6" r="3.2" fill="#FBBF24" />
        <rect x="8" y="12" width="32" height="26" rx="10" fill="#0B1220" />
        <circle cx="18" cy="24" r="3.6" fill="#FBBF24" />
        <circle cx="30" cy="24" r="3.6" fill="#FBBF24" />
        <path d="M18 31q6 5 12 0" stroke="#FBBF24" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
      {showText && <span className="font-display text-2xl font-extrabold tracking-tight">Talimi</span>}
    </div>
  )
}
