interface LogoProps {
  size?: number
  className?: string
  showText?: boolean
}

export default function Logo({ size = 40, className = '', showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        {/* Background rounded square */}
        <rect width="48" height="48" rx="12" fill="url(#grad)" />
        
        {/* Abstract T + knowledge spark */}
        <path
          d="M14 14h20v5.5H27.5v16H20.5V19.5H14V14z"
          fill="#0B1220"
        />
        
        {/* Small accent spark */}
        <circle cx="36" cy="14" r="3.5" fill="#FBBF24" />
        <circle cx="36" cy="14" r="1.5" fill="#0B1220" />
        
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B82F6" />
            <stop offset="1" stopColor="#FBBF24" />
          </linearGradient>
        </defs>
      </svg>
      
      {showText && (
        <span className="text-xl font-bold tracking-tight">Talimi</span>
      )}
    </div>
  )
}
