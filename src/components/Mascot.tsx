import type { Loc } from '../i18n'
import type { Subject } from '../data/content'

export type MascotKind = Subject
type Mood = 'happy' | 'cheer' | 'sad'

export const MASCOTS: Record<MascotKind, { name: string; say: Partial<Loc> }> = {
  math: { name: 'Numi', say: { en: 'Numbers are my friends! Let’s count together.', kk: 'Сандар — менің достарым! Бірге санайық.', ru: 'Числа — мои друзья! Давай считать вместе.' } },
  science: { name: 'Atomi', say: { en: 'Everything is made of atoms. Let’s explore!', kk: 'Бәрі атомнан тұрады. Бірге зерттейік!', ru: 'Всё состоит из атомов. Давай исследовать!' } },
  language: { name: 'Lexi', say: { en: 'Every new word is a new superpower!', kk: 'Әр жаңа сөз — жаңа қуат!', ru: 'Каждое новое слово — это суперсила!' } },
  ict: { name: 'Bytey', say: { en: 'Ready to think like a computer? Beep!', kk: 'Компьютерше ойлауға дайынсың ба? Бип!', ru: 'Готов мыслить как компьютер? Бип!' } },
  geography: { name: 'Globi', say: { en: 'The whole world is waiting. Let’s explore!', kk: 'Бүкіл әлем күтіп тұр. Бірге зерттейік!', ru: 'Весь мир ждёт. Давай исследовать!' } },
  history: { name: 'Chrono', say: { en: 'Every old story explains today. Tick-tock!', kk: 'Әр ескі оқиға бүгінді түсіндіреді. Тық-тық!', ru: 'Каждая старая история объясняет сегодняшний день. Тик-так!' } },
  kazakh: { name: 'Dombi', say: { en: 'Let’s play the music of our language!', kk: 'Тіліміздің әуенін ойнайық!', ru: 'Давай сыграем музыку нашего языка!' } },
  logic: { name: 'Puzzy', say: { en: 'Every puzzle has a pattern. Find it!', kk: 'Әр жұмбақтың заңдылығы бар. Тауып көр!', ru: 'У каждой головоломки есть закономерность. Найди её!' } },
  chess: { name: 'Rookie', say: { en: 'Think ahead, then move. Good luck!', kk: 'Алдымен ойла, сосын жүр. Сәт!', ru: 'Сначала подумай, потом ходи. Удачи!' } },
}

const INK = '#0B1220'

function Face({ mood, y = 60, gap = 14, ink = INK }: { mood: Mood; y?: number; gap?: number; ink?: string }) {
  const l = 60 - gap, r = 60 + gap
  return (
    <>
      {mood === 'cheer'
        ? <path d={`M${l - 6} ${y}q6-9 12 0M${r - 6} ${y}q6-9 12 0`} stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" />
        : <><circle cx={l} cy={y} r="5" fill={ink} /><circle cx={r} cy={y} r="5" fill={ink} /></>}
      <path d={mood === 'sad' ? `M${l + 2} ${y + 20}q${gap - 2}-9 ${gap * 2 - 4} 0` : `M${l} ${y + 12}q${gap} 12 ${gap * 2} 0`} stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" />
    </>
  )
}

/** Subject mascots. TalimBot stays as the main guide; these friends join him in each subject. */
export default function Mascot({ kind, mood = 'happy', size = 96, className = '' }: { kind: MascotKind; mood?: Mood; size?: number; className?: string }) {
  let body: JSX.Element
  if (kind === 'math') {
    body = (<>
      <rect x="20" y="22" width="80" height="80" rx="24" fill="#F97316" /><rect x="20" y="22" width="80" height="80" rx="24" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="3" />
      <path d="M60 8v14M52 14h16" stroke="#F97316" strokeWidth="4" strokeLinecap="round" /><circle cx="60" cy="8" r="5" fill="#FBBF24" />
      <Face mood={mood} y={56} /><text x="60" y="94" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="sans-serif">+ − × ÷</text>
    </>)
  } else if (kind === 'science') {
    body = (<>
      <ellipse cx="60" cy="62" rx="52" ry="16" fill="none" stroke="#065F46" strokeWidth="4" transform="rotate(-20 60 62)" opacity=".5" />
      <circle cx="60" cy="62" r="38" fill="#34D399" /><circle cx="60" cy="62" r="38" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="3" />
      <circle cx="104" cy="44" r="6" fill="#FBBF24" />
      <rect x="22" y="48" width="76" height="8" rx="4" fill="#065F46" /><circle cx="46" cy="52" r="12" fill="#fff" stroke="#065F46" strokeWidth="4" /><circle cx="74" cy="52" r="12" fill="#fff" stroke="#065F46" strokeWidth="4" />
      {mood === 'cheer' ? <path d="M40 54q6-9 12 0M68 54q6-9 12 0" stroke={INK} strokeWidth="3.500" fill="none" strokeLinecap="round" /> : <><circle cx="46" cy="53" r="4.500" fill={INK} /><circle cx="74" cy="53" r="4.500" fill={INK} /></>}
      <path d={mood === 'sad' ? 'M50 84q10-8 20 0' : 'M48 78q12 12 24 0'} stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
    </>)
  } else if (kind === 'language') {
    body = (<>
      <path d="M36 88L28 110l26-18z" fill="#A78BFA" /><rect x="14" y="20" width="92" height="74" rx="28" fill="#A78BFA" /><rect x="14" y="20" width="92" height="74" rx="28" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="3" />
      <text x="60" y="44" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff" fontFamily="sans-serif">Aa Әә Яя</text>
      <Face mood={mood} y={62} gap={16} ink="#2E1065" />
    </>)
  } else if (kind === 'ict') {
    body = (<>
      <g fill="#0891B2">{[34, 50, 66, 82].map((p) => <g key={p}><rect x={p} y="10" width="8" height="14" rx="2" /><rect x={p} y="98" width="8" height="14" rx="2" /><rect x="8" y={p + 4} width="14" height="8" rx="2" /><rect x="98" y={p + 4} width="14" height="8" rx="2" /></g>)}</g>
      <rect x="20" y="20" width="80" height="82" rx="18" fill="#22D3EE" /><rect x="30" y="30" width="60" height="62" rx="12" fill={INK} />
      {mood === 'cheer' ? <path d="M40 58q6-9 12 0M68 58q6-9 12 0" stroke="#4ADE80" strokeWidth="4.500" fill="none" strokeLinecap="round" /> : <><rect x="39" y="50" width="12" height="12" rx="3" fill="#4ADE80" /><rect x="69" y="50" width="12" height="12" rx="3" fill="#4ADE80" /></>}
      <path d={mood === 'sad' ? 'M46 82q14-10 28 0' : 'M46 74q14 12 28 0'} stroke="#4ADE80" strokeWidth="4" fill="none" strokeLinecap="round" />
    </>)
  } else if (kind === 'geography') {
    body = (<>
      <circle cx="60" cy="66" r="40" fill="#38BDF8" /><circle cx="60" cy="66" r="40" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="3" />
      <path d="M32 54q8-16 24-9 7 7-2 13-11 6-22-4z" fill="#4ADE80" /><path d="M70 70q14-8 21 5-2 15-17 15-9-4-4-20z" fill="#4ADE80" />
      <ellipse cx="60" cy="32" rx="36" ry="8" fill="#B45309" /><path d="M42 32q0-20 18-20t18 20z" fill="#D97706" /><rect x="42" y="26" width="36" height="5" fill="#78350F" />
      <Face mood={mood} y={68} />
    </>)
  } else if (kind === 'history') {
    body = (<>
      <path d="M42 22q18-16 36 0" stroke="#B45309" strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="60" cy="66" r="42" fill="#FDE68A" stroke="#B45309" strokeWidth="6" />
      <g stroke="#B45309" strokeWidth="3" strokeLinecap="round">{Array.from({ length: 12 }, (_, i) => { const a = (i * 30 * Math.PI) / 180, x1 = 60 + Math.sin(a) * 31, y1 = 66 - Math.cos(a) * 31, x2 = 60 + Math.sin(a) * 36, y2 = 66 - Math.cos(a) * 36; return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} /> })}</g>
      <path d="M60 66V46M60 66l10 6" stroke="#B45309" strokeWidth="4" strokeLinecap="round" opacity=".55" />
      <Face mood={mood} y={70} gap={13} />
    </>)
  } else if (kind === 'kazakh') {
    body = (<>
      <rect x="54" y="8" width="12" height="52" rx="5" fill="#92400E" /><rect x="49" y="2" width="22" height="14" rx="5" fill="#78350F" />
      <ellipse cx="60" cy="84" rx="36" ry="30" fill="#B45309" /><ellipse cx="60" cy="84" rx="36" ry="30" fill="none" stroke="#FDE68A" strokeOpacity=".4" strokeWidth="3" />
      <path d="M58 16V70M62 16V70" stroke="#FDE68A" strokeWidth="1.500" />
      <Face mood={mood} y={80} ink="#FDE68A" />
    </>)
  } else if (kind === 'logic') {
    body = (<>
      <circle cx="60" cy="28" r="12" fill="#F472B6" /><circle cx="102" cy="70" r="12" fill="#F472B6" />
      <rect x="24" y="30" width="78" height="78" rx="14" fill="#F472B6" /><rect x="24" y="30" width="78" height="78" rx="14" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="3" />
      <circle cx="24" cy="70" r="12" fill="#0B1220" />
      <Face mood={mood} y={68} />
    </>)
  } else {
    body = (<>
      <path d="M28 18h12v12h10V18h20v12h10V18h12v34l-10 8v34h10v12H28V94h10V60l-10-8z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="3" strokeLinejoin="round" />
      <Face mood={mood} y={66} gap={11} />
    </>)
  }
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label={MASCOTS[kind].name} className={className}>
      <ellipse cx="60" cy="114" rx="28" ry="4" fill="#000" opacity=".2" />
      {body}
    </svg>
  )
}
