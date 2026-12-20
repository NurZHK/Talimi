import type { ReactNode } from 'react'
import type { Loc } from '../i18n'
import type { Subject } from '../data/content'
import { Svg, Grad, Shine, Shadow, Face, Arm, Foot, Sparkle, INK, useIds, Mood } from './mascotParts'

export type MascotKind = Subject | 'pawn' | 'knight' | 'bishop' | 'queen' | 'king'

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
  pawn: { name: 'Pip', say: { en: 'Small steps, big dreams!', kk: 'Кішкентай қадам, үлкен арман!', ru: 'Маленькие шаги — большие мечты!' } },
  knight: { name: 'Nova', say: { en: 'Watch out for my jumps!', kk: 'Менің секірістерімнен сақ бол!', ru: 'Берегись моих прыжков!' } },
  bishop: { name: 'Benny', say: { en: 'I like diagonals. Do you?', kk: 'Маған диагональдар ұнайды. Саған ше?', ru: 'Я люблю диагонали. А ты?' } },
  queen: { name: 'Quinn', say: { en: 'I never miss a tactic.', kk: 'Мен тактиканы ешқашан жіберіп алмаймын.', ru: 'Я не пропускаю тактику.' } },
  king: { name: 'Khan', say: { en: 'Few have beaten me.', kk: 'Мені аз адам жеңген.', ru: 'Меня побеждали немногие.' } },
}

const STONE = { a: '#FFFFFF', b: '#C9D4E5' }

/** Subject mascots and the chess-piece bots. TalimBot is the main guide; these friends join him. */
export default function Mascot({ kind, mood = 'happy', size = 96, className = '' }: { kind: MascotKind; mood?: Mood; size?: number; className?: string }) {
  const id = useIds()
  const grad = (n: string, a: string, b: string) => <Grad id={id(n)} a={a} b={b} />
  const f = (n: string) => `url(#${id(n)})`
  let body: ReactNode

  switch (kind) {
    case 'math': body = (<>
      <defs>{grad('g', '#FFC48A', '#F97316')}</defs><Shadow />
      <Foot cx={62} color="#C2410C" /><Foot cx={98} color="#C2410C" />
      <Arm side="l" mood={mood} color="#F97316" sx={40} sy={92} /><Arm side="r" mood={mood} color="#F97316" sx={120} sy={92} />
      <g transform="rotate(-24 52 30)"><rect x="46" y="8" width="12" height="38" rx="3" fill="#FBBF24" stroke={INK} strokeWidth="2.6" /><path d="M46 46h12l-6 12z" fill="#F5D0A9" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" /><rect x="46" y="8" width="12" height="8" rx="3" fill="#F472B6" stroke={INK} strokeWidth="2.4" /></g>
      <rect x="34" y="32" width="92" height="104" rx="30" fill={f('g')} stroke={INK} strokeWidth="3.6" /><Shine cx={56} cy={52} rx={18} ry={7} />
      <g stroke={INK} strokeWidth="3.4" fill="#fff" fillOpacity=".3"><circle cx="63" cy="76" r="16" /><circle cx="97" cy="76" r="16" /></g><path d="M79 76h2" stroke={INK} strokeWidth="3.4" />
      <Face mood={mood} eyeY={76} gap={34} mouthY={100} r={7} brows={false} />
      <text x="80" y="130" textAnchor="middle" fontSize="17" fontWeight="800" fill="#7C2D12" fontFamily="'Baloo 2', sans-serif">π + −</text>
    </>); break
    case 'science': body = (<>
      <defs>{grad('g', '#9CF0B8', '#16A34A')}</defs><Shadow />
      <g opacity=".55" fill="none" stroke="#14532D" strokeWidth="3"><ellipse cx="80" cy="88" rx="68" ry="22" transform="rotate(-24 80 88)" /><ellipse cx="80" cy="88" rx="68" ry="22" transform="rotate(24 80 88)" /></g>
      <g className="orbit"><circle cx="80" cy="20" r="6" fill="#FBBF24" stroke={INK} strokeWidth="2.4" /></g>
      <Foot cx={64} color="#15803D" /><Foot cx={96} color="#15803D" />
      <Arm side="l" mood={mood} color="#22C55E" sx={36} sy={100} /><Arm side="r" mood={mood} color="#22C55E" sx={124} sy={100} />
      <circle cx="80" cy="88" r="50" fill={f('g')} stroke={INK} strokeWidth="3.6" /><Shine cx={58} cy={62} rx={16} ry={7} />
      <rect x="32" y="52" width="96" height="11" rx="5" fill="#0F766E" stroke={INK} strokeWidth="2.6" />
      <g stroke={INK} strokeWidth="3"><circle cx="62" cy="52" r="15" fill="#CFFAFE" /><circle cx="98" cy="52" r="15" fill="#CFFAFE" /></g><Shine cx={57} cy={47} rx={5} ry={3} o={0.9} /><Shine cx={93} cy={47} rx={5} ry={3} o={0.9} />
      <Face mood={mood} eyeY={92} gap={34} mouthY={110} r={8} />
    </>); break
    case 'language': body = (<>
      <defs>{grad('g', '#D8CCFF', '#7C3AED')}</defs><Shadow />
      <Foot cx={64} color="#6D28D9" /><Foot cx={96} color="#6D28D9" />
      <Arm side="l" mood={mood} color="#8B5CF6" sx={26} sy={100} /><Arm side="r" mood={mood} color="#8B5CF6" sx={134} sy={100} />
      <path d="M52 124L34 150l44-22z" fill="#7C3AED" stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
      <rect x="20" y="26" width="120" height="106" rx="40" fill={f('g')} stroke={INK} strokeWidth="3.6" /><Shine cx={50} cy={44} rx={20} ry={7} />
      <text x="80" y="54" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="'Baloo 2', sans-serif">Aa Әә Яя</text>
      <Face mood={mood} eyeY={84} gap={38} mouthY={106} r={9} />
      <Sparkle x={140} y={30} s={8} /><Sparkle x={22} y={52} s={5} c="#FFB4D6" />
    </>); break
    case 'ict': body = (<>
      <defs>{grad('g', '#7BEBFF', '#0891B2')}</defs><Shadow />
      <g fill="#0E7490" stroke={INK} strokeWidth="1.8">{[40, 58, 76, 94, 112].map((p) => <g key={p}><rect x={p} y="12" width="9" height="16" rx="2" /><rect x={p} y="132" width="9" height="16" rx="2" /><rect x="12" y={p + 6} width="16" height="9" rx="2" /><rect x="132" y={p + 6} width="16" height="9" rx="2" /></g>)}</g>
      <rect x="26" y="26" width="108" height="108" rx="22" fill={f('g')} stroke={INK} strokeWidth="3.6" /><Shine cx={52} cy={42} rx={20} ry={7} />
      <rect x="40" y="40" width="80" height="68" rx="15" fill="#0B2A3A" stroke={INK} strokeWidth="2.6" />
      <path d="M48 52h16v10M112 96H96V84" stroke="#4ADE80" strokeOpacity=".35" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {mood === 'cheer' ? <path d="M54 72q9 -13 18 0M88 72q9 -13 18 0" stroke="#4ADE80" strokeWidth="5" fill="none" strokeLinecap="round" />
        : <g className="bot-eye" style={{ filter: 'drop-shadow(0 0 3px #4ADE80)' }}><rect x="55" y="60" width="16" height="18" rx="5" fill="#4ADE80" /><rect x="89" y="60" width="16" height="18" rx="5" fill="#4ADE80" /><rect x="60" y="63" width="5" height="6" rx="2" fill="#fff" opacity=".85" /><rect x="94" y="63" width="5" height="6" rx="2" fill="#fff" opacity=".85" /></g>}
      <path d={mood === 'sad' ? 'M66 96q14 -10 28 0' : mood === 'think' ? 'M68 92h24' : 'M66 88q14 14 28 0'} stroke="#4ADE80" strokeWidth="4.4" fill="none" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 3px #4ADE80)' }} />
      <text x="80" y="128" textAnchor="middle" fontSize="15" fontWeight="800" fill="#064E5E" fontFamily="'Baloo 2', sans-serif">&lt;/&gt;</text>
    </>); break
    case 'chess': body = (<>
      <defs>{grad('g', STONE.a, STONE.b)}</defs><Shadow />
      <path d="M52 8v8M52 8l22 7-22 7" stroke={INK} strokeWidth="3" fill="#EF4444" strokeLinejoin="round" strokeLinecap="round" />
      <Arm side="l" mood={mood} color="#DDE5F2" sx={50} sy={98} /><Arm side="r" mood={mood} color="#DDE5F2" sx={110} sy={98} />
      <path d="M42 30h16v14h12V30h20v14h12V30h16v32l-12 10v38l14 10v20H40v-20l14-10V72L42 62z" fill={f('g')} stroke={INK} strokeWidth="3.6" strokeLinejoin="round" />
      <Shine cx={62} cy={50} rx={12} ry={5} /><path d="M52 124h56" stroke={INK} strokeWidth="2.4" opacity=".3" strokeLinecap="round" />
      <Face mood={mood} eyeY={84} gap={28} mouthY={104} r={8} />
    </>); break
    case 'pawn': body = (<>
      <defs>{grad('g', STONE.a, STONE.b)}</defs><Shadow />
      <Arm side="l" mood={mood} color="#DDE5F2" sx={50} sy={108} len={22} /><Arm side="r" mood={mood} color="#DDE5F2" sx={110} sy={108} len={22} />
      <path d="M58 138c0-18 4-28 10-34h24c6 6 10 16 10 34z" fill={f('g')} stroke={INK} strokeWidth="3.6" strokeLinejoin="round" />
      <ellipse cx="80" cy="106" rx="26" ry="8" fill={f('g')} stroke={INK} strokeWidth="3.4" />
      <circle cx="80" cy="64" r="34" fill={f('g')} stroke={INK} strokeWidth="3.6" /><Shine cx={64} cy={50} rx={11} ry={5} />
      <ellipse cx="80" cy="144" rx="42" ry="10" fill={f('g')} stroke={INK} strokeWidth="3.6" />
      <Face mood={mood} eyeY={64} gap={30} mouthY={80} r={8} />
    </>); break
    case 'bishop': body = (<>
      <defs>{grad('g', STONE.a, STONE.b)}</defs><Shadow />
      <Arm side="l" mood={mood} color="#DDE5F2" sx={46} sy={100} /><Arm side="r" mood={mood} color="#DDE5F2" sx={114} sy={100} />
      <path d="M80 22c24 16 38 36 38 60 0 16-9 26-22 31v8h14v18H50v-18h14v-8C51 108 42 98 42 82c0-24 14-44 38-60z" fill={f('g')} stroke={INK} strokeWidth="3.6" strokeLinejoin="round" />
      <circle cx="80" cy="16" r="9" fill={f('g')} stroke={INK} strokeWidth="3.4" /><path d="M88 40l-14 18" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="80" cy="144" rx="40" ry="10" fill={f('g')} stroke={INK} strokeWidth="3.6" /><Shine cx={62} cy={58} rx={9} ry={5} rot={-50} />
      <Face mood={mood} eyeY={78} gap={30} mouthY={96} r={8} />
    </>); break
    case 'knight': body = (<>
      <defs>{grad('g', STONE.a, STONE.b)}</defs><Shadow />
      <path d="M46 142c0-34 6-52 22-66-12 0-26-4-32-14l16-26 10-2 8-14 10 12c26 8 40 30 40 62 0 18-2 36-2 48z" fill={f('g')} stroke={INK} strokeWidth="3.6" strokeLinejoin="round" />
      <path d="M92 40c10 14 12 34 6 56M84 36c12 10 18 28 14 46" stroke={INK} strokeWidth="3" fill="none" opacity=".4" strokeLinecap="round" />
      <ellipse cx="62" cy="66" rx="8" ry="9.4" fill="#fff" stroke={INK} strokeWidth="2.6" className="bot-eye" /><circle cx="60" cy="67" r="4.6" fill={INK} /><circle cx="61.6" cy="64.6" r="1.8" fill="#fff" />
      <path d="M54 56q8 -8 16 -4" stroke={INK} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="78" r="2.6" fill={INK} /><path d={mood === 'sad' ? 'M52 92q8 -8 16 0' : 'M52 88q9 11 18 0'} stroke={INK} strokeWidth="3.6" fill="none" strokeLinecap="round" />
      <ellipse cx="78" cy="82" rx="7" ry="4.2" fill="#FF8FA3" opacity=".6" /><Shine cx={92} cy={56} rx={10} ry={5} rot={-55} />
      <ellipse cx="80" cy="144" rx="42" ry="10" fill={f('g')} stroke={INK} strokeWidth="3.6" />
    </>); break
    case 'queen': body = (<>
      <defs>{grad('g', STONE.a, STONE.b)}{grad('c', '#FFE27A', '#F59E0B')}</defs><Shadow />
      <Arm side="l" mood={mood} color="#DDE5F2" sx={48} sy={108} len={24} /><Arm side="r" mood={mood} color="#DDE5F2" sx={112} sy={108} len={24} />
      <path d="M56 138l-8-26c-4-14 4-24 14-28h36c10 4 18 14 14 28l-8 26z" fill={f('g')} stroke={INK} strokeWidth="3.6" strokeLinejoin="round" />
      <circle cx="80" cy="66" r="30" fill={f('g')} stroke={INK} strokeWidth="3.6" /><Shine cx={66} cy={54} rx={10} ry={5} />
      <path d="M52 44l8-24 10 14 10-20 10 20 10-14 8 24z" fill={f('c')} stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
      <g fill="#FFE27A" stroke={INK} strokeWidth="2.4"><circle cx="60" cy="20" r="4.6" /><circle cx="80" cy="14" r="4.6" /><circle cx="100" cy="20" r="4.6" /></g>
      <ellipse cx="80" cy="144" rx="42" ry="10" fill={f('g')} stroke={INK} strokeWidth="3.6" />
      <Face mood={mood} eyeY={68} gap={28} mouthY={84} r={7.5} />
    </>); break
    case 'king': body = (<>
      <defs>{grad('g', STONE.a, STONE.b)}{grad('c', '#FFE27A', '#F59E0B')}</defs><Shadow />
      <Arm side="l" mood={mood} color="#DDE5F2" sx={48} sy={110} len={24} /><Arm side="r" mood={mood} color="#DDE5F2" sx={112} sy={110} len={24} />
      <path d="M54 138l-6-28c-3-14 6-24 16-28h32c10 4 19 14 16 28l-6 28z" fill={f('g')} stroke={INK} strokeWidth="3.6" strokeLinejoin="round" />
      <circle cx="80" cy="68" r="30" fill={f('g')} stroke={INK} strokeWidth="3.6" /><Shine cx={66} cy={56} rx={10} ry={5} />
      <path d="M54 46h52l-4-14H58z" fill={f('c')} stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M80 30V8M71 17h18" stroke={INK} strokeWidth="9" strokeLinecap="round" /><path d="M80 30V8M71 17h18" stroke="#FFD65A" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="80" cy="144" rx="42" ry="10" fill={f('g')} stroke={INK} strokeWidth="3.6" />
      <Face mood={mood} eyeY={70} gap={28} mouthY={86} r={7.5} />
    </>); break
    case 'geography': body = (<>
      <defs>{grad('g', '#9BE3FF', '#0284C7')}</defs><Shadow />
      <Foot cx={64} color="#0369A1" /><Foot cx={96} color="#0369A1" />
      <Arm side="l" mood={mood} color="#38BDF8" sx={34} sy={102} /><Arm side="r" mood={mood} color="#38BDF8" sx={126} sy={102} />
      <circle cx="80" cy="92" r="50" fill={f('g')} stroke={INK} strokeWidth="3.6" />
      <path d="M44 78q6 -18 24 -14 8 6-2 14-8 10-20 4zM88 96q16 -8 26 6-2 18-20 18-10-6-6-24z" fill="#4ADE80" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M80 42v100M32 92h96" stroke="#fff" strokeOpacity=".25" strokeWidth="2" /><Shine cx={58} cy={66} rx={14} ry={6} />
      <ellipse cx="80" cy="50" rx="48" ry="10" fill="#B45309" stroke={INK} strokeWidth="3.4" /><path d="M48 50q0 -30 32 -30t32 30z" fill="#D97706" stroke={INK} strokeWidth="3.4" strokeLinejoin="round" /><rect x="48" y="40" width="64" height="7" fill="#78350F" stroke={INK} strokeWidth="2" />
      <Face mood={mood} eyeY={96} gap={32} mouthY={114} r={8} brows={false} />
    </>); break
    case 'history': body = (<>
      <defs>{grad('g', '#FFE9A0', '#F59E0B')}</defs><Shadow />
      <Foot cx={64} color="#B45309" /><Foot cx={96} color="#B45309" />
      <Arm side="l" mood={mood} color="#F59E0B" sx={32} sy={96} /><Arm side="r" mood={mood} color="#F59E0B" sx={128} sy={96} />
      <circle cx="52" cy="26" r="10" fill="#FBBF24" stroke={INK} strokeWidth="3" /><circle cx="108" cy="26" r="10" fill="#FBBF24" stroke={INK} strokeWidth="3" />
      <circle cx="80" cy="88" r="54" fill={f('g')} stroke={INK} strokeWidth="3.8" /><circle cx="80" cy="88" r="43" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.4" />
      <g stroke="#B45309" strokeWidth="3" strokeLinecap="round">{Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return <path key={i} d={`M${80 + Math.sin(a) * 35} ${88 - Math.cos(a) * 35}L${80 + Math.sin(a) * 39} ${88 - Math.cos(a) * 39}`} /> })}</g>
      <path d="M80 88V58M80 88l14 8" stroke="#B45309" strokeWidth="4" strokeLinecap="round" opacity=".45" />
      <Shine cx={56} cy={56} rx={14} ry={6} />
      <Face mood={mood} eyeY={92} gap={30} mouthY={110} r={7.5} />
      <path d="M80 130l-14 -8v16zM80 130l14 -8v16z" fill="#EF4444" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" /><circle cx="80" cy="130" r="4" fill="#DC2626" stroke={INK} strokeWidth="2.4" />
    </>); break
    case 'kazakh': body = (<>
      <defs>{grad('g', '#E58A25', '#8A3B0B')}{grad('n', '#B45309', '#78350F')}</defs><Shadow />
      <rect x="72" y="14" width="16" height="62" rx="6" fill={f('n')} stroke={INK} strokeWidth="3.2" />
      <rect x="66" y="6" width="28" height="16" rx="6" fill="#78350F" stroke={INK} strokeWidth="3" /><g fill="#FDE68A" stroke={INK} strokeWidth="1.8"><circle cx="64" cy="14" r="3.6" /><circle cx="96" cy="14" r="3.6" /></g>
      <path d="M68 6q12 -14 24 0z" fill="#1D4ED8" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" /><path d="M70 5h20" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
      <Arm side="l" mood={mood} color="#B45309" sx={44} sy={104} /><Arm side="r" mood={mood} color="#B45309" sx={116} sy={104} />
      <path d="M80 62c30 0 46 14 46 36 0 26-20 46-46 46s-46-20-46-46c0-22 16-36 46-36z" fill={f('g')} stroke={INK} strokeWidth="3.6" /><Shine cx={56} cy={84} rx={14} ry={6} />
      <path d="M77 22V104M83 22V104" stroke="#FDE68A" strokeWidth="1.6" opacity=".9" />
      <Face mood={mood} eyeY={100} gap={32} mouthY={120} r={8} brows={false} />
    </>); break
    default: body = (<>
      <defs>{grad('g', '#FFB3D9', '#DB2777')}<mask id={id('m')}><rect width="160" height="160" fill="#fff" /><circle cx="30" cy="90" r="13" fill="#000" /></mask></defs><Shadow />
      <Foot cx={64} color="#BE185D" /><Foot cx={96} color="#BE185D" />
      <Arm side="l" mood={mood} color="#EC4899" sx={36} sy={104} /><Arm side="r" mood={mood} color="#EC4899" sx={130} sy={104} />
      <g mask={`url(#${id('m')})`}><circle cx="80" cy="34" r="16" fill={f('g')} stroke={INK} strokeWidth="3.6" /><circle cx="132" cy="88" r="16" fill={f('g')} stroke={INK} strokeWidth="3.6" /><rect x="30" y="36" width="102" height="104" rx="20" fill={f('g')} stroke={INK} strokeWidth="3.6" /><rect x="34" y="42" width="94" height="94" rx="16" fill={f('g')} /></g>
      <Shine cx={58} cy={56} rx={16} ry={6} />
      <Face mood={mood} eyeY={84} gap={34} mouthY={108} r={9} />
      <g className="bulb"><circle cx="124" cy="22" r="9" fill="#FFE27A" stroke={INK} strokeWidth="2.6" /><path d="M120 33h8" stroke={INK} strokeWidth="3" strokeLinecap="round" /></g>
    </>)
  }
  return <Svg size={size} label={MASCOTS[kind].name} className={className}>{body}</Svg>
}
