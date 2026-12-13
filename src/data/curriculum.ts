// Interactive lessons for Math & Science, Grades 1–2.
// Titles: en / kk / ru (tr falls back to English). Questions are English for now.
import type { Quiz, SubjectContent, Lesson, Unit } from './content'

const T = (en: string, kk: string, ru: string) => ({ en, kk, ru, tr: en })
const opts = (s: string) => s.split('|')

function lesson(id: string, icon: string, title: [string, string, string], xp: number, mins: number, quiz: [string, string, number][]): Lesson {
  return {
    id, icon, xp, durationMinutes: mins,
    title: T(...title),
    description: T(`${quiz.length} quick questions`, `${quiz.length} қысқа сұрақ`, `${quiz.length} коротких вопроса`),
    quiz: quiz.map(([q, o, answer]): Quiz => ({ q, options: opts(o), answer })),
  }
}
const unit = (id: string, title: [string, string, string], lessons: Lesson[]): Unit => ({ id, title: T(...title), lessons })

const math1: Unit[] = [
  unit('m1-numbers', ['Numbers', 'Сандар', 'Числа'], [
    lesson('m1-count', 'Hash', ['Counting', 'Санау', 'Счёт'], 20, 5, [
      ['How many apples? 🍎🍎🍎', '2|3|4', 1], ['What comes after 6?', '5|7|8', 1], ['Which number is the biggest?', '4|9|7', 1], ['How many stars? ⭐⭐⭐⭐⭐', '4|5|6', 1]]),
    lesson('m1-compare', 'ArrowUpDown', ['Bigger or smaller', 'Үлкен немесе кіші', 'Больше или меньше'], 20, 5, [
      ['Which is bigger?', '8|5|3', 0], ['Which is smaller?', '9|2|6', 1], ['7 is ___ than 3', 'bigger|smaller|the same', 0]]),
  ]),
  unit('m1-ops', ['Add and subtract', 'Қосу және азайту', 'Сложение и вычитание'], [
    lesson('m1-add', 'Plus', ['Adding', 'Қосу', 'Сложение'], 25, 6, [
      ['2 + 3 = ?', '4|5|6', 1], ['4 + 1 = ?', '4|5|6', 1], ['5 + 5 = ?', '9|10|11', 1], ['3 + 6 = ?', '8|9|10', 1]]),
    lesson('m1-sub', 'Minus', ['Subtracting', 'Азайту', 'Вычитание'], 25, 6, [
      ['5 − 2 = ?', '2|3|4', 1], ['8 − 4 = ?', '3|4|5', 1], ['10 − 7 = ?', '2|3|4', 1], ['9 − 9 = ?', '0|1|9', 0]]),
  ]),
  unit('m1-shapes', ['Shapes', 'Фигуралар', 'Фигуры'], [
    lesson('m1-shapes', 'Shapes', ['Shapes', 'Геометриялық фигуралар', 'Фигуры'], 25, 6, [
      ['How many sides does a triangle have?', '3|4|5', 0], ['How many sides does a square have?', '3|4|5', 1], ['Which shape has no corners?', 'Circle|Square|Triangle', 0]]),
  ]),
]

const math2: Unit[] = [
  unit('m2-place', ['Place value', 'Разрядтар', 'Разряды'], [
    lesson('m2-tens', 'Hash', ['Tens and ones', 'Ондықтар мен бірліктер', 'Десятки и единицы'], 25, 6, [
      ['10 + 20 = ?', '20|30|40', 1], ['5 tens and 2 ones make…', '25|52|502', 1], ['Which number is 3 tens?', '3|13|30', 2]]),
  ]),
  unit('m2-ops', ['Add and subtract to 100', '100-ге дейін қосу және азайту', 'Сложение и вычитание до 100'], [
    lesson('m2-add100', 'Plus', ['Adding to 100', '100-ге дейін қосу', 'Сложение до 100'], 30, 8, [
      ['24 + 15 = ?', '39|49|38', 0], ['36 + 4 = ?', '30|40|50', 1], ['50 − 20 = ?', '20|30|70', 1], ['45 + 45 = ?', '80|90|100', 1]]),
  ]),
  unit('m2-life', ['Time and money', 'Уақыт және ақша', 'Время и деньги'], [
    lesson('m2-time', 'Clock', ['Time and money', 'Уақыт және ақша', 'Время и деньги'], 30, 8, [
      ['How many minutes are in one hour?', '30|60|100', 1], ['Which number is even?', '3|7|8', 2], ['Half of 10 is…', '2|5|8', 1]]),
  ]),
]

const sci1: Unit[] = [
  unit('s1-life', ['Living things', 'Тірі табиғат', 'Живая природа'], [
    lesson('s1-living', 'Leaf', ['Living things', 'Тірі организмдер', 'Живые существа'], 20, 5, [
      ['Which one is alive?', 'Rock|Dog|Chair', 1], ['Plants need water and…', 'Sunlight|Candy|Plastic', 0], ['Which animal has wings?', 'Fish|Bird|Cow', 1]]),
    lesson('s1-senses', 'Eye', ['Five senses', 'Бес сезім мүшесі', 'Пять чувств'], 20, 5, [
      ['We smell with our…', 'Ears|Nose|Hands', 1], ['Our eyes help us…', 'Hear|Taste|See', 2], ['Which sense uses our ears?', 'Hearing|Touch|Sight', 0]]),
  ]),
  unit('s1-earth', ['Our world', 'Біздің әлем', 'Наш мир'], [
    lesson('s1-weather', 'CloudRain', ['Weather', 'Ауа райы', 'Погода'], 25, 6, [
      ['Rain falls from…', 'Clouds|Grass|Rocks', 0], ['The Sun is a…', 'Planet|Star|Moon', 1], ['What do you wear in snow?', 'Swimsuit|Coat|Sandals', 1]]),
  ]),
]

const sci2: Unit[] = [
  unit('s2-plants', ['Plants', 'Өсімдіктер', 'Растения'], [
    lesson('s2-plants', 'Sprout', ['Plant life', 'Өсімдік өмірі', 'Жизнь растений'], 25, 6, [
      ['A plant starts as a…', 'Seed|Rock|Egg', 0], ['Roots take in…', 'Music|Water|Light', 1], ['Leaves make food using…', 'Sunlight|Sand|Wind', 0]]),
  ]),
  unit('s2-matter', ['Matter', 'Зат', 'Вещество'], [
    lesson('s2-states', 'Droplets', ['States of matter', 'Заттың күйлері', 'Состояния вещества'], 30, 7, [
      ['Ice is a…', 'Solid|Liquid|Gas', 0], ['Water is a…', 'Solid|Liquid|Gas', 1], ['Steam is a…', 'Solid|Liquid|Gas', 2]]),
  ]),
  unit('s2-habitats', ['Habitats', 'Мекендеу ортасы', 'Среда обитания'], [
    lesson('s2-habitats', 'Mountain', ['Where animals live', 'Жануарлар қайда тұрады', 'Где живут животные'], 30, 7, [
      ['Camels live in the…', 'Ocean|Desert|Sky', 1], ['Fish live in…', 'Water|Trees|Sand', 0], ['Polar bears live in the…', 'Jungle|Arctic|Desert', 1]]),
  ]),
]

export function applyCurriculum(subjects: SubjectContent[]) {
  const set = (id: string, g: 1 | 2, units: Unit[]) => {
    const s = subjects.find((x) => x.id === id)
    if (s) s.units[g] = units
  }
  set('math', 1, math1); set('math', 2, math2)
  set('science', 1, sci1); set('science', 2, sci2)
}
