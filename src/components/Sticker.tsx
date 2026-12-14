import type { ReactNode } from 'react'

/** Talimi’s own illustrated stickers (SVG), used instead of emoji. Write them as :name: inside lesson text. */
const S: Record<string, ReactNode> = {
  apple: <><path d="M16 9c-3-2-9-1-9 6 0 6 4 11 7 11 1 0 1.5-.5 2-.5s1 .5 2 .5c3 0 7-5 7-11 0-7-6-8-9-6z" fill="#EF4444" /><path d="M16 9c0-3 1-5 4-6" stroke="#92400E" strokeWidth="2" strokeLinecap="round" fill="none" /><path d="M19 6c2-2 5-1 5-1s0 3-3 4z" fill="#22C55E" /></>,
  star: <path d="M16 3l3.8 8 8.7 1.1-6.4 6 1.7 8.7L16 22.5 8.2 26.8l1.7-8.7-6.4-6L12.2 11z" fill="#FBBF24" stroke="#D99A0B" strokeWidth="1.5" strokeLinejoin="round" />,
  dog: <><ellipse cx="16" cy="18" rx="9" ry="8.5" fill="#E2B27A" /><path d="M7.5 9c-3.500 1-4.500 7-2.500 11 2.500 1 5-1 5.500-5z" fill="#8B5E34" /><path d="M24.500 9c3.500 1 4.500 7 2.500 11-2.500 1-5-1-5.500-5z" fill="#8B5E34" /><circle cx="12.500" cy="16.500" r="1.600" fill="#0B1220" /><circle cx="19.500" cy="16.500" r="1.600" fill="#0B1220" /><ellipse cx="16" cy="21" rx="3" ry="2.200" fill="#0B1220" /></>,
  sprout: <><path d="M16 28V15" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" /><path d="M16 17c-7 1-9-4-9-8 6-1 10 1 9 8z" fill="#4ADE80" /><path d="M16 14c1-6 5-8 10-7 0 6-4 9-10 7z" fill="#22C55E" /></>,
  bird: <><ellipse cx="15" cy="18" rx="9" ry="8" fill="#60A5FA" /><circle cx="21" cy="12" r="5.500" fill="#60A5FA" /><path d="M26 11l4 2-4 2z" fill="#FBBF24" /><circle cx="22" cy="11" r="1.400" fill="#0B1220" /><path d="M8 18c3 5 9 5 11 1-4 1-8 0-11-1z" fill="#3B82F6" /><path d="M6 20l-4 3 6-1z" fill="#3B82F6" /></>,
  eye: <><path d="M2 16c4-7 9-9 14-9s10 2 14 9c-4 7-9 9-14 9S6 23 2 16z" fill="#fff" stroke="#94A3B8" strokeWidth="1.500" /><circle cx="16" cy="16" r="6" fill="#3B82F6" /><circle cx="16" cy="16" r="3" fill="#0B1220" /><circle cx="18" cy="14" r="1.200" fill="#fff" /></>,
  ear: <><path d="M11 27c-3 0-4-3-4-6 0-8 3-16 11-16 5 0 8 4 8 8 0 6-5 6-5 11 0 2-2 3-4 3z" fill="#F5B891" /><path d="M13 22c0-5 1-10 5-11 3 0 4 2 4 4" stroke="#D98B5F" strokeWidth="2" fill="none" strokeLinecap="round" /></>,
  nose: <><path d="M14 4c0 8 6 12 6 18a5 5 0 0 1-10 0c0-4 4-5 4-18z" fill="#F5B891" /><circle cx="13.500" cy="23.500" r="1.600" fill="#B45F3A" /><circle cx="18" cy="23.500" r="1.600" fill="#B45F3A" /></>,
  tongue: <><path d="M3 11q13 6 26 0c0 9-6 15-13 15S3 20 3 11z" fill="#DC2626" /><path d="M10 20q6 8 12 0z" fill="#FCA5A5" /></>,
  hand: <path d="M9 17V8a2 2 0 0 1 4 0v6V5a2 2 0 0 1 4 0v9V6a2 2 0 0 1 4 0v9V9a2 2 0 0 1 4 0v10c0 6-4 10-9 10-4 0-6-2-8-5l-4-6a2 2 0 0 1 3-2z" fill="#F5B891" stroke="#D98B5F" strokeWidth="1" />,
  cloud: <path d="M9 24a6 6 0 0 1-1-12 8 8 0 0 1 15-1 6 6 0 0 1 1 13z" fill="#E2E8F0" />,
  rain: <><path d="M9 19a5 5 0 0 1-1-10 7 7 0 0 1 14-1 5 5 0 0 1 1 11z" fill="#CBD5E1" /><path d="M10 23l-2 5M16 23l-2 5M22 23l-2 5" stroke="#3B82F6" strokeWidth="2.500" strokeLinecap="round" /></>,
  sun: <><circle cx="16" cy="16" r="6.500" fill="#FBBF24" /><path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3" stroke="#FBBF24" strokeWidth="2.500" strokeLinecap="round" /></>,
  seed: <><path d="M16 4c7 5 9 13 4 20-2 3-6 3-8 0-5-7-3-15 4-20z" fill="#A16207" /><path d="M14 9c-2 4-2 8 0 12" stroke="#FDE68A" strokeWidth="1.800" fill="none" strokeLinecap="round" /></>,
  tree: <><rect x="14" y="19" width="4" height="9" rx="1" fill="#92400E" /><circle cx="16" cy="12" r="8" fill="#22C55E" /><circle cx="10" cy="17" r="5" fill="#16A34A" /><circle cx="22" cy="17" r="5" fill="#16A34A" /></>,
  ice: <><rect x="5" y="5" width="22" height="22" rx="5" fill="#BAE6FD" /><path d="M9 11l4-3M9 17l2-2" stroke="#fff" strokeWidth="2.500" strokeLinecap="round" /></>,
  drop: <><path d="M16 3c6 8 9 12 9 17a9 9 0 0 1-18 0c0-5 3-9 9-17z" fill="#38BDF8" /><path d="M12 20a4 4 0 0 0 3 4" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" /></>,
  steam: <g stroke="#94A3B8" strokeWidth="3" fill="none" strokeLinecap="round"><path d="M9 26c-3-4 3-6 0-10s3-6 0-10" /><path d="M16 26c-3-4 3-6 0-10s3-6 0-10" /><path d="M23 26c-3-4 3-6 0-10s3-6 0-10" /></g>,
  desert: <><circle cx="22" cy="9" r="5" fill="#FBBF24" /><path d="M2 26c5-9 10-9 14-3 3-5 8-5 14 3z" fill="#F59E0B" /></>,
  snow: <path d="M16 3v26M4.700 9.500l22.600 13M4.700 22.500l22.600-13" stroke="#7DD3FC" strokeWidth="2.500" strokeLinecap="round" />,
  tri: <path d="M16 4l13 23H3z" fill="#FBBF24" stroke="#D99A0B" strokeWidth="1.500" strokeLinejoin="round" />,
  sq: <rect x="5" y="5" width="22" height="22" rx="3" fill="#3B82F6" />,
  circ: <circle cx="16" cy="16" r="12" fill="#F87171" />,
  heart: <path d="M16 28C5 20 3 14 3 10a6.500 6.500 0 0 1 13-2 6.500 6.500 0 0 1 13 2c0 4-2 10-13 18z" fill="#EF4444" />,
}

export function Sticker({ name, size = 28 }: { name: string; size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className="inline-block align-middle mx-0.5">
      {S[name]}
    </svg>
  )
}

/** Renders text, turning :name: tokens into stickers. */
export default function Rich({ text, size = 28, className = '' }: { text: string; size?: number; className?: string }) {
  return (
    <span className={className}>
      {text.split(/(:[a-z]+:)/g).map((p, i) => {
        const m = p.match(/^:([a-z]+):$/)
        return m && S[m[1]] ? <Sticker key={i} name={m[1]} size={size} /> : <span key={i}>{p}</span>
      })}
    </span>
  )
}
