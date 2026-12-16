// Math, Grades 3–11. Practice questions are generated, so every attempt is different.
import type { Quiz, Unit } from './content'
import { lesson, unit, CORE, Tri } from './helpers'

export const r = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1))
export const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5)
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)

/** kk / ru override the prompt for words (most math prompts are pure symbols and need none). */
export function build(text: string, answer: string, wrong: string[], kk = text, ru = text): Quiz {
  const opts = shuffle([answer, ...wrong.filter((w, i) => w !== answer && wrong.indexOf(w) === i).slice(0, 3)])
  const o = { en: opts, kk: opts, ru: opts, tr: opts }
  return { q: { en: text, kk, ru, tr: text }, options: o, answer: opts.indexOf(answer) }
}
/** Numeric question with nearby wrong answers. */
export function num(text: string, ans: number, neg = false, kk?: string, ru?: string): Quiz {
  const c = shuffle([ans + 1, ans - 1, ans + 2, ans - 2, ans + 10, ans - 10, ans * 2, ans + 5]).filter((x) => x !== ans && (neg || x >= 0))
  return build(text, String(ans), c.map(String), kk, ru)
}
const many = (n: number, f: () => Quiz) => Array.from({ length: n }, f)

const L = (id: string, icon: string, title: Tri, learn: Tri, visual: string, xp: number, gen: () => Quiz) =>
  lesson(id, icon, title, xp, 8, learn, visual, many(4, gen))

const frac = (a: number, d: number) => `${a}/${d}`
const SIN: [string, string][] = [['sin 30°', '1/2'], ['cos 60°', '1/2'], ['sin 90°', '1'], ['cos 0°', '1'], ['tan 45°', '1'], ['sin 0°', '0'], ['cos 90°', '0']]

const g = (n: number, lessons: ReturnType<typeof L>[]): Unit => unit(`math-g${n}`, CORE, lessons)

export const mathUnits: Record<number, Unit[]> = {
  3: [g(3, [
    L('m3-mul', 'Hash', ['Multiplication tables', 'Көбейту кестесі', 'Таблица умножения'], ['Multiplication is repeated adding: 4 × 3 = 4 + 4 + 4 = 12.', 'Көбейту — қайталап қосу: 4 × 3 = 4 + 4 + 4 = 12.', 'Умножение — это повторное сложение: 4 × 3 = 4 + 4 + 4 = 12.'], '4 × 3 = 12', 30, () => { const a = r(2, 9), b = r(2, 9); return num(`${a} × ${b} = ?`, a * b) }),
    L('m3-div', 'Divide', ['Division', 'Бөлу', 'Деление'], ['Division shares things equally. If 6 × 4 = 24, then 24 ÷ 4 = 6.', 'Бөлу — заттарды тең бөлу. 6 × 4 = 24 болса, 24 ÷ 4 = 6.', 'Деление — поровну разделить. Если 6 × 4 = 24, то 24 ÷ 4 = 6.'], '24 ÷ 4 = 6', 30, () => { const b = r(2, 9), c = r(2, 9); return num(`${b * c} ÷ ${b} = ?`, c) }),
    L('m3-add', 'Plus', ['Add and subtract to 1000', '1000-ға дейін қосу және азайту', 'Сложение и вычитание до 1000'], ['Line up hundreds, tens and ones, and add or subtract each place.', 'Жүздікті, ондықты және бірлікті қатар қойып, әр разрядты қос немесе азайт.', 'Выровняй сотни, десятки и единицы и складывай или вычитай по разрядам.'], '240 + 135 = 375', 30, () => { const a = r(120, 600), b = r(50, 350); return Math.random() < 0.5 ? num(`${a} + ${b} = ?`, a + b) : num(`${a + b} − ${b} = ?`, a) }),
  ])],
  4: [g(4, [
    L('m4-mul', 'Hash', ['Multiplying bigger numbers', 'Үлкен сандарды көбейту', 'Умножение больших чисел'], ['Split the number: 14 × 3 = 10 × 3 + 4 × 3 = 30 + 12 = 42.', 'Санды бөл: 14 × 3 = 10 × 3 + 4 × 3 = 30 + 12 = 42.', 'Разбей число: 14 × 3 = 10 × 3 + 4 × 3 = 30 + 12 = 42.'], '14 × 3 = 42', 35, () => { const a = r(11, 29), b = r(2, 9); return num(`${a} × ${b} = ?`, a * b) }),
    L('m4-frac', 'Divide', ['Fractions', 'Бөлшектер', 'Дроби'], ['With the same bottom number (denominator), add only the tops: 2/5 + 1/5 = 3/5.', 'Бөлімдері бірдей болса, алымдарын ғана қосамыз: 2/5 + 1/5 = 3/5.', 'Если знаменатели одинаковые, складываем только числители: 2/5 + 1/5 = 3/5.'], '2/5 + 1/5 = 3/5', 35, () => { const d = r(4, 12), a = r(1, d - 3), b = r(1, d - a - 1); return build(`${frac(a, d)} + ${frac(b, d)} = ?`, frac(a + b, d), [frac(a + b + 1, d), frac(a + b - 1, d), frac(a + b, d * 2), frac(a * b, d)]) }),
    L('m4-area', 'Ruler', ['Perimeter and area', 'Периметр және ауданы', 'Периметр и площадь'], ['Perimeter = 2 × (a + b). Area = a × b.', 'Периметр = 2 × (a + b). Ауданы = a × b.', 'Периметр = 2 × (a + b). Площадь = a × b.'], 'S = a × b', 35, () => { const a = r(3, 12), b = r(2, 9); return Math.random() < 0.5 ? num(`a = ${a}, b = ${b}.  S = ?`, a * b) : num(`a = ${a}, b = ${b}.  P = ?`, 2 * (a + b)) }),
  ])],
  5: [g(5, [
    L('m5-dec', 'Percent', ['Decimals', 'Ондық бөлшектер', 'Десятичные дроби'], ['Line up the decimal points, then add as usual: 1.4 + 2.3 = 3.7.', 'Үтірлерді тең қойып, әдеттегідей қос: 1,4 + 2,3 = 3,7.', 'Запятые под запятыми, дальше складываем как обычно: 1,4 + 2,3 = 3,7.'], '1.4 + 2.3 = 3.7', 35, () => { const a = r(11, 89) / 10, b = r(11, 89) / 10, s = (a + b).toFixed(1); return build(`${a.toFixed(1)} + ${b.toFixed(1)} = ?`, s, [(a + b + 0.1).toFixed(1), (a + b - 0.1).toFixed(1), (a + b + 1).toFixed(1), (a + b - 1).toFixed(1)]) }),
    L('m5-pct', 'Percent', ['Percent', 'Пайыз', 'Проценты'], ['50% is half, 25% is a quarter, 10% is one tenth.', '50% — жарты, 25% — төрттен бір, 10% — оннан бір.', '50% — это половина, 25% — четверть, 10% — десятая часть.'], '25% of 80 = 20', 35, () => { const p = [10, 20, 25, 50][r(0, 3)], n = [20, 40, 60, 80, 100, 200][r(0, 5)]; return num(`${p}% of ${n} = ?`, (n * p) / 100) }),
    L('m5-ord', 'Sigma', ['Order of operations', 'Амалдар реті', 'Порядок действий'], ['Multiply and divide first, then add and subtract: 2 + 3 × 4 = 14.', 'Алдымен көбейту мен бөлу, сосын қосу мен азайту: 2 + 3 × 4 = 14.', 'Сначала умножение и деление, потом сложение и вычитание: 2 + 3 × 4 = 14.'], '2 + 3 × 4 = 14', 35, () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return num(`${a} + ${b} × ${c} = ?`, a + b * c) }),
  ])],
  6: [g(6, [
    L('m6-neg', 'Minus', ['Negative numbers', 'Теріс сандар', 'Отрицательные числа'], ['Numbers below zero are negative. On the number line, going left makes a number smaller.', 'Нөлден кіші сандар теріс. Сан түзуінде солға жүрсек, сан кішірейеді.', 'Числа меньше нуля отрицательные. На числовой прямой движение влево уменьшает число.'], '3 − 8 = −5', 40, () => { const a = r(-9, 9), b = r(1, 9); return num(`${a} − ${b} = ?`, a - b, true) }),
    L('m6-ratio', 'Percent', ['Ratios', 'Қатынастар', 'Отношения'], ['Multiply both parts of a ratio by the same number: 2 : 3 = 4 : 6.', 'Қатынастың екі мүшесін де бір санға көбейт: 2 : 3 = 4 : 6.', 'Умножь обе части отношения на одно число: 2 : 3 = 4 : 6.'], '2 : 3 = 4 : 6', 40, () => { const a = r(2, 6), b = r(2, 9), k = r(2, 6); return num(`${a} : ${b} = ${a * k} : ?`, b * k) }),
    L('m6-gcd', 'Divide', ['Greatest common divisor', 'Ең үлкен ортақ бөлгіш', 'Наибольший общий делитель'], ['gcd is the biggest number that divides both numbers: gcd(12, 18) = 6.', 'НОБ — екі санды да бөлетін ең үлкен сан: gcd(12, 18) = 6.', 'НОД — самое большое число, на которое делятся оба числа: gcd(12, 18) = 6.'], 'gcd(12, 18) = 6', 40, () => { const d = r(2, 9), a = d * r(2, 6); let b = d * r(2, 7); if (b === a) b += d; return num(`gcd(${a}, ${b}) = ?`, gcd(a, b)) }),
  ])],
  7: [g(7, [
    L('m7-eq', 'Sigma', ['Linear equations', 'Сызықтық теңдеулер', 'Линейные уравнения'], ['Undo operations in reverse: from 3x + 2 = 14, subtract 2, then divide by 3.', 'Амалдарды кері ретпен орында: 3x + 2 = 14 болса, 2-ні алып, 3-ке бөл.', 'Выполняй обратные действия: из 3x + 2 = 14 вычти 2, затем раздели на 3.'], '3x + 2 = 14  →  x = 4', 45, () => { const a = r(2, 9), x = r(1, 12), b = r(1, 15); return num(`${a}x + ${b} = ${a * x + b}.  x = ?`, x) }),
    L('m7-pow', 'Sigma', ['Powers', 'Дәреже', 'Степени'], ['A power means repeated multiplying: 2⁵ = 2 × 2 × 2 × 2 × 2 = 32.', 'Дәреже — қайталап көбейту: 2⁵ = 2 × 2 × 2 × 2 × 2 = 32.', 'Степень — это повторное умножение: 2⁵ = 2 × 2 × 2 × 2 × 2 = 32.'], '2⁵ = 32', 45, () => { const a = r(2, 5), n = r(2, 4); return num(`${a}^${n} = ?`, a ** n) }),
    L('m7-expr', 'Sigma', ['Evaluating expressions', 'Өрнекті есептеу', 'Значение выражения'], ['Replace the letter with its number, then follow the order of operations.', 'Әріптің орнына санды қой да, амалдар ретімен есепте.', 'Подставь число вместо буквы и выполни действия по порядку.'], '3a + 2, a = 4  →  14', 45, () => { const k = r(2, 9), c = r(1, 9), a = r(2, 9); return num(`a = ${a}:  ${k}a + ${c} = ?`, k * a + c) }),
  ])],
  8: [g(8, [
    L('m8-root', 'Triangle', ['Square roots', 'Квадрат түбір', 'Квадратные корни'], ['√49 = 7 because 7 × 7 = 49.', '√49 = 7, өйткені 7 × 7 = 49.', '√49 = 7, потому что 7 × 7 = 49.'], '√49 = 7', 45, () => { const k = r(2, 15); return num(`√${k * k} = ?`, k) }),
    L('m8-pyth', 'Triangle', ['Pythagorean theorem', 'Пифагор теоремасы', 'Теорема Пифагора'], ['In a right triangle: a² + b² = c². Example: 3² + 4² = 5².', 'Тікбұрышты үшбұрышта: a² + b² = c². Мысалы: 3² + 4² = 5².', 'В прямоугольном треугольнике: a² + b² = c². Например: 3² + 4² = 5².'], '3² + 4² = 5²', 50, () => { const [a, b, c] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]][r(0, 3)], k = r(1, 3); return num(`a = ${a * k}, b = ${b * k}.  c = ?`, c * k) }),
    L('m8-line', 'Sigma', ['Linear function', 'Сызықтық функция', 'Линейная функция'], ['For y = kx + b, put x into the formula to get y.', 'y = kx + b үшін x мәнін формулаға қойып, y табамыз.', 'Для y = kx + b подставь x в формулу и найди y.'], 'y = 2x + 1', 45, () => { const k = r(-5, 5) || 2, b = r(-9, 9), x = r(-4, 6); return num(`y = ${k}x ${b < 0 ? '−' : '+'} ${Math.abs(b)},  x = ${x}.  y = ?`, k * x + b, true) }),
  ])],
  9: [g(9, [
    L('m9-quad', 'Sigma', ['Quadratic equations', 'Квадрат теңдеулер', 'Квадратные уравнения'], ['If x² − Sx + P = 0, the roots add up to S and multiply to P (Vieta).', 'x² − Sx + P = 0 болса, түбірлер қосындысы S, көбейтіндісі P (Виет).', 'Если x² − Sx + P = 0, то сумма корней S, произведение P (Виет).'], 'x² − 5x + 6 = 0  →  2; 3', 55, () => { const a = r(1, 8), b = r(a + 1, 10); const eq = `x² − ${a + b}x + ${a * b} = 0.  `; return num(`${eq}Larger root = ?`, b, false, `${eq}Үлкен түбір = ?`, `${eq}Больший корень = ?`) }),
    L('m9-prob', 'Target', ['Probability', 'Ықтималдық', 'Вероятность'], ['Probability = favorable outcomes ÷ all outcomes.', 'Ықтималдық = қолайлы жағдайлар ÷ барлық жағдайлар.', 'Вероятность = благоприятные исходы ÷ все исходы.'], 'P = 3/8', 55, () => { const a = r(1, 6), b = r(2, 8), t = a + b, d = gcd(a, t); return build(`R = ${a}, B = ${b}.  P(R) = ?`, frac(a / d, t / d), [frac(b / gcd(b, t), t / gcd(b, t)), frac(a, b), frac(a + 1, t), frac(t, a)]) }),
    L('m9-seq', 'Sigma', ['Arithmetic sequences', 'Арифметикалық прогрессия', 'Арифметическая прогрессия'], ['aₙ = a₁ + (n − 1)d. Each term adds the same step d.', 'aₙ = a₁ + (n − 1)d. Әр мүше бірдей қадам d қосады.', 'aₙ = a₁ + (n − 1)d. Каждый член увеличивается на один и тот же шаг d.'], 'aₙ = a₁ + (n − 1)d', 55, () => { const a = r(1, 9), d = r(2, 7), n = r(5, 10); return num(`a₁ = ${a}, d = ${d}.  a(${n}) = ?`, a + (n - 1) * d) }),
  ])],
  10: [g(10, [
    L('m10-log', 'Sigma', ['Logarithms', 'Логарифмдер', 'Логарифмы'], ['log₂ 8 = 3 because 2³ = 8. A logarithm asks: which power?', 'log₂ 8 = 3, өйткені 2³ = 8. Логарифм: қандай дәреже?', 'log₂ 8 = 3, потому что 2³ = 8. Логарифм отвечает: какая степень?'], 'log₂ 8 = 3', 60, () => { const b = [2, 3, 5, 10][r(0, 3)], n = r(2, 4); return num(`log_${b}(${b ** n}) = ?`, n) }),
    L('m10-trig', 'Triangle', ['Trigonometry values', 'Тригонометриялық мәндер', 'Значения тригонометрии'], ['Learn the special values: sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.', 'Арнайы мәндер: sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.', 'Запомни особые значения: sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.'], 'sin 30° = 1/2', 60, () => { const [t, a] = SIN[r(0, SIN.length - 1)]; return build(`${t} = ?`, a, ['0', '1/2', '1', '2', '√3/2'].filter((x) => x !== a)) }),
    L('m10-geo', 'Sigma', ['Geometric sequences', 'Геометриялық прогрессия', 'Геометрическая прогрессия'], ['bₙ = b₁ · qⁿ⁻¹. Each term is multiplied by the same number q.', 'bₙ = b₁ · qⁿ⁻¹. Әр мүше бірдей q санына көбейеді.', 'bₙ = b₁ · qⁿ⁻¹. Каждый член умножается на одно и то же число q.'], 'bₙ = b₁ · qⁿ⁻¹', 60, () => { const b = r(1, 5), qq = r(2, 4), n = r(3, 5); return num(`b₁ = ${b}, q = ${qq}.  b(${n}) = ?`, b * qq ** (n - 1)) }),
  ])],
  11: [g(11, [
    L('m11-der', 'Sigma', ['Derivatives', 'Туынды', 'Производная'], ['(xⁿ)′ = n · xⁿ⁻¹. Example: (x³)′ = 3x².', '(xⁿ)′ = n · xⁿ⁻¹. Мысалы: (x³)′ = 3x².', '(xⁿ)′ = n · xⁿ⁻¹. Например: (x³)′ = 3x².'], '(x³)′ = 3x²', 70, () => { const a = r(1, 6), n = r(2, 4), x = r(1, 3); return num(`f(x) = ${a}x^${n}.  f′(${x}) = ?`, a * n * x ** (n - 1)) }),
    L('m11-int', 'Sigma', ['Definite integrals', 'Анықталған интеграл', 'Определённый интеграл'], ['∫ x dx = x²/2. So ∫₀ᵏ 2x dx = k².', '∫ x dx = x²/2. Демек, ∫₀ᵏ 2x dx = k².', '∫ x dx = x²/2. Значит, ∫₀ᵏ 2x dx = k².'], '∫₀³ 2x dx = 9', 70, () => { const a = 2 * r(1, 4), k = r(1, 5); return num(`∫₀^${k} ${a}x dx = ?`, (a * k * k) / 2) }),
    L('m11-comb', 'Puzzle', ['Combinatorics', 'Комбинаторика', 'Комбинаторика'], ['C(n, k) = n! ÷ (k!(n − k)!). Example: C(5, 2) = 10.', 'C(n, k) = n! ÷ (k!(n − k)!). Мысалы: C(5, 2) = 10.', 'C(n, k) = n! ÷ (k!(n − k)!). Например: C(5, 2) = 10.'], 'C(5, 2) = 10', 70, () => { const n = r(4, 8), k = r(2, 3); const f = (x: number): number => (x <= 1 ? 1 : x * f(x - 1)); return num(`C(${n}, ${k}) = ?`, f(n) / (f(k) * f(n - k))) }),
  ])],
}

// One extra practice lesson for each grade 3–11.
const sg = (n: number) => (n < 0 ? `−${-n}` : `${n}`)
const extra: Record<number, ReturnType<typeof L>> = {
  3: L('m3-miss', 'Puzzle', ['Missing number', 'Жетпейтін сан', 'Пропущенное число'], ['Find the missing number with the opposite operation: ? + 7 = 15, so ? = 15 − 7 = 8.', 'Кері амалмен жетпейтін санды тап: ? + 7 = 15, демек ? = 15 − 7 = 8.', 'Найди пропущенное число обратным действием: ? + 7 = 15, значит ? = 15 − 7 = 8.'], '? + 7 = 15', 30, () => { const a = r(2, 9), b = r(3, 12); return num(`? + ${a} = ${a + b}`, b) }),
  4: L('m4-tens', 'Hash', ['Multiply and divide by 10, 100', '10 және 100-ге көбейту және бөлу', 'Умножение и деление на 10 и 100'], ['Multiplying by 10 adds a zero: 34 × 10 = 340. Dividing takes it away.', '10-ға көбейткенде нөл қосылады: 34 × 10 = 340. Бөлгенде нөл алынады.', 'При умножении на 10 справа дописывается ноль: 34 × 10 = 340. При делении — убирается.'], '34 × 10 = 340', 35, () => { const a = r(2, 99), k = [10, 100][r(0, 1)]; return Math.random() < 0.5 ? num(`${a} × ${k} = ?`, a * k) : num(`${a * k} ÷ ${k} = ?`, a) }),
  5: L('m5-fof', 'Percent', ['Fraction of a number', 'Санның бөлігі', 'Дробь от числа'], ['To find 1/4 of 40, divide 40 by 4: the answer is 10.', '40-тың 1/4 бөлігін табу үшін 40-ты 4-ке бөл: жауабы 10.', 'Чтобы найти 1/4 от 40, раздели 40 на 4: получится 10.'], '1/4 × 40 = 10', 35, () => { const d = [2, 3, 4, 5, 10][r(0, 4)], n = d * r(2, 12); return num(`1/${d} × ${n} = ?`, n / d) }),
  6: L('m6-mean', 'Sigma', ['Average (mean)', 'Орташа мән', 'Среднее арифметическое'], ['Mean = sum ÷ count. mean(2, 4, 6) = 12 ÷ 3 = 4.', 'Орташа = қосынды ÷ саны. mean(2, 4, 6) = 12 ÷ 3 = 4.', 'Среднее = сумма ÷ количество. mean(2, 4, 6) = 12 ÷ 3 = 4.'], 'mean(2, 4, 6) = 4', 40, () => { const m = r(4, 20); return num(`mean(${m - 2}, ${m - 1}, ${m + 1}, ${m + 2}) = ?`, m) }),
  7: L('m7-abs', 'Sigma', ['Absolute value', 'Модуль', 'Модуль числа'], ['|x| is the distance from zero, so it is never negative: |−7| = 7.', '|x| — нөлден қашықтық, сондықтан теріс болмайды: |−7| = 7.', '|x| — расстояние до нуля, поэтому оно неотрицательно: |−7| = 7.'], '|−7| = 7', 45, () => { const a = r(-9, 9) || 5, b = r(-9, 9) || 3; return num(`|${sg(a)}| + |${sg(b)}| = ?`, Math.abs(a) + Math.abs(b)) }),
  8: L('m8-exp', 'Sigma', ['Laws of exponents', 'Дәреже қасиеттері', 'Свойства степеней'], ['Multiplying powers with the same base adds the exponents: 2³ × 2⁴ = 2⁷.', 'Негіздері бірдей дәрежелерді көбейткенде көрсеткіштер қосылады: 2³ × 2⁴ = 2⁷.', 'При умножении степеней с одинаковым основанием показатели складываются: 2³ × 2⁴ = 2⁷.'], '2³ × 2⁴ = 2⁷', 45, () => { const b = r(2, 5), n1 = r(2, 6), n2 = r(2, 6); return num(`${b}^${n1} × ${b}^${n2} = ${b}^?`, n1 + n2) }),
  9: L('m9-disc', 'Sigma', ['The discriminant', 'Дискриминант', 'Дискриминант'], ['For ax² + bx + c = 0, D = b² − 4ac. D > 0: two roots; D = 0: one; D < 0: none.', 'ax² + bx + c = 0 үшін D = b² − 4ac. D > 0: екі түбір; D = 0: бір; D < 0: түбір жоқ.', 'Для ax² + bx + c = 0: D = b² − 4ac. D > 0 — два корня, D = 0 — один, D < 0 — нет корней.'], 'D = b² − 4ac', 55, () => { const b = r(-8, 8), c = r(-6, 6); return num(`x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)} = 0.  D = ?`, b * b - 4 * c, true) }),
  10: L('m10-rad', 'Triangle', ['Degrees and radians', 'Градус және радиан', 'Градусы и радианы'], ['π radians = 180°. So π/2 = 90° and π/3 = 60°.', 'π радиан = 180°. Демек π/2 = 90°, π/3 = 60°.', 'π радиан = 180°. Значит π/2 = 90°, π/3 = 60°.'], 'π = 180°', 60, () => { const n = [2, 3, 4, 6][r(0, 3)]; return num(`π/${n} = ?°`, 180 / n) }),
  11: L('m11-lim', 'Sigma', ['Limits', 'Шектер', 'Пределы'], ['For smooth functions find a limit by substituting the number: lim x→2 (x²) = 4.', 'Тегіс функцияларда шекті санды қою арқылы табамыз: lim x→2 (x²) = 4.', 'Для гладких функций предел находят подстановкой: lim x→2 (x²) = 4.'], 'lim x→2 (x²) = 4', 70, () => { const a = r(1, 4), k = r(1, 5), c = r(1, 5); return Math.random() < 0.5 ? num(`lim x→${a} (${k}x + ${c}) = ?`, k * a + c) : num(`lim x→${a} (x² + ${c}) = ?`, a * a + c) }),
}
for (const g of Object.keys(extra)) mathUnits[Number(g)][0].lessons.push(extra[Number(g)])
