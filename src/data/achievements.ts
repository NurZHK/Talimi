import type { GameStats } from '../lib/stats'

export type Tier = 'bronze' | 'silver' | 'gold' | 'diamond'
export type Cat = 'learn' | 'xp' | 'streak' | 'explore' | 'exam' | 'game' | 'special'
export const CATS: Cat[] = ['learn', 'xp', 'streak', 'explore', 'exam', 'game', 'special']
export const TIER_COLOR: Record<Tier, string> = { bronze: '#CD7F32', silver: '#CBD5E1', gold: '#FBBF24', diamond: '#67E8F9' }

/** Everything an achievement can be measured from. */
export interface AchCtx {
  xp: number; streak: number; lessons: number; subjects: number; perfect: number
  exams: number; examPerfect: number; chessPeak: number; birthdayToday: boolean; profileSet: boolean; stats: GameStats
}
type L3 = { en: string; kk: string; ru: string }
export interface Ach { key: string; cat: Cat; tier: Tier; icon: string; target: number; name: L3; desc: L3; value: (c: AchCtx) => number }

const A = (key: string, cat: Cat, tier: Tier, icon: string, target: number, name: [string, string, string], desc: [string, string, string], value: Ach['value']): Ach =>
  ({ key, cat, tier, icon, target, name: { en: name[0], kk: name[1], ru: name[2] }, desc: { en: desc[0], kk: desc[1], ru: desc[2] }, value })

export const achievements: Ach[] = [
  A('l1', 'learn', 'bronze', 'Rocket', 1, ['Lift-off', 'Ұшуға дайын', 'Старт'], ['Finish your first lesson', 'Алғашқы сабақты аяқта', 'Пройди первый урок'], (c) => c.lessons),
  A('l10', 'learn', 'bronze', 'BookOpen', 10, ['Getting warm', 'Қызып келеміз', 'Разогрев'], ['Finish 10 lessons', '10 сабақ аяқта', 'Пройди 10 уроков'], (c) => c.lessons),
  A('l25', 'learn', 'silver', 'Layers', 25, ['On a roll', 'Жүріп келеміз', 'В ударе'], ['Finish 25 lessons', '25 сабақ аяқта', 'Пройди 25 уроков'], (c) => c.lessons),
  A('l50', 'learn', 'gold', 'GraduationCap', 50, ['Scholar', 'Ғалым', 'Эрудит'], ['Finish 50 lessons', '50 сабақ аяқта', 'Пройди 50 уроков'], (c) => c.lessons),
  A('l100', 'learn', 'diamond', 'Crown', 100, ['Legend', 'Аңыз', 'Легенда'], ['Finish 100 lessons', '100 сабақ аяқта', 'Пройди 100 уроков'], (c) => c.lessons),

  A('x100', 'xp', 'bronze', 'Zap', 100, ['Spark', 'Ұшқын', 'Искра'], ['Earn 100 XP', '100 XP жина', 'Набери 100 XP'], (c) => c.xp),
  A('x500', 'xp', 'silver', 'Zap', 500, ['Power up', 'Қуат жинау', 'Заряд'], ['Earn 500 XP', '500 XP жина', 'Набери 500 XP'], (c) => c.xp),
  A('x1500', 'xp', 'gold', 'Brain', 1500, ['Brainiac', 'Данышпан', 'Умник'], ['Earn 1500 XP', '1500 XP жина', 'Набери 1500 XP'], (c) => c.xp),
  A('x5000', 'xp', 'diamond', 'Gem', 5000, ['XP master', 'XP шебері', 'Мастер XP'], ['Earn 5000 XP', '5000 XP жина', 'Набери 5000 XP'], (c) => c.xp),

  A('s3', 'streak', 'bronze', 'Flame', 3, ['On fire', 'Отша жан', 'В огне'], ['Learn 3 days in a row', '3 күн қатарынан оқы', 'Занимайся 3 дня подряд'], (c) => c.streak),
  A('s7', 'streak', 'silver', 'Flame', 7, ['Week warrior', 'Апта батыры', 'Герой недели'], ['Learn 7 days in a row', '7 күн қатарынан оқы', 'Занимайся 7 дней подряд'], (c) => c.streak),
  A('s14', 'streak', 'gold', 'Flame', 14, ['Unstoppable', 'Тоқтамайтын', 'Неудержимый'], ['Learn 14 days in a row', '14 күн қатарынан оқы', 'Занимайся 14 дней подряд'], (c) => c.streak),
  A('s30', 'streak', 'diamond', 'Flame', 30, ['Month master', 'Ай шебері', 'Мастер месяца'], ['Learn 30 days in a row', '30 күн қатарынан оқы', 'Занимайся 30 дней подряд'], (c) => c.streak),

  A('e3', 'explore', 'bronze', 'Compass', 3, ['Explorer', 'Зерттеуші', 'Исследователь'], ['Finish lessons in 3 subjects', '3 пәннен сабақ аяқта', 'Пройди уроки по 3 предметам'], (c) => c.subjects),
  A('e6', 'explore', 'silver', 'Globe', 6, ['All-rounder', 'Жан-жақты', 'Всесторонний'], ['Finish lessons in 6 subjects', '6 пәннен сабақ аяқта', 'Пройди уроки по 6 предметам'], (c) => c.subjects),
  A('e9', 'explore', 'diamond', 'Sparkles', 9, ['Renaissance', 'Ренессанс', 'Ренессанс'], ['Finish lessons in all 9 subjects', 'Барлық 9 пәннен сабақ аяқта', 'Пройди уроки по всем 9 предметам'], (c) => c.subjects),
  A('p1', 'explore', 'bronze', 'Star', 1, ['Flawless', 'Мінсіз', 'Безупречно'], ['Get 100% in a lesson', 'Сабақта 100% ал', 'Получи 100% в уроке'], (c) => c.perfect),
  A('p10', 'explore', 'gold', 'Award', 10, ['Perfectionist', 'Перфекционист', 'Перфекционист'], ['Get 100% in 10 lessons', '10 сабақта 100% ал', 'Получи 100% в 10 уроках'], (c) => c.perfect),

  A('ex1', 'exam', 'bronze', 'GraduationCap', 1, ['Test taker', 'Емтихан тапсырушы', 'Сдал экзамен'], ['Pass your first final exam', 'Алғашқы қорытынды емтиханды тапсыр', 'Сдай первый итоговый экзамен'], (c) => c.exams),
  A('ex5', 'exam', 'silver', 'GraduationCap', 5, ['Exam pro', 'Емтихан маманы', 'Профи экзаменов'], ['Pass 5 final exams', '5 емтихан тапсыр', 'Сдай 5 экзаменов'], (c) => c.exams),
  A('ex15', 'exam', 'diamond', 'GraduationCap', 15, ['Graduate', 'Бітіруші', 'Выпускник'], ['Pass 15 final exams', '15 емтихан тапсыр', 'Сдай 15 экзаменов'], (c) => c.exams),
  A('exA', 'exam', 'gold', 'Medal', 1, ['Straight A', 'Үздік баға', 'Отличник'], ['Score 100% in a final exam', 'Емтиханда 100% ал', 'Получи 100% на экзамене'], (c) => c.examPerfect),

  A('g1', 'game', 'bronze', 'Timer', 10, ['Quick fingers', 'Жылдам саусақ', 'Быстрые пальцы'], ['Solve 10 in Quick Math', 'Жылдам математикада 10 есеп шеш', 'Реши 10 примеров в «Быстрой математике»'], (c) => c.stats.quickBest),
  A('g2', 'game', 'gold', 'Zap', 20, ['Lightning', 'Найзағай', 'Молния'], ['Solve 20 in Quick Math', 'Жылдам математикада 20 есеп шеш', 'Реши 20 примеров в «Быстрой математике»'], (c) => c.stats.quickBest),
  A('g3', 'game', 'bronze', 'Puzzle', 1, ['Sharp memory', 'Өткір ес', 'Острая память'], ['Win Memory Match', 'Жад ойынында жеңіс', 'Выиграй в «Память»'], (c) => c.stats.memoryWins),
  A('g4', 'game', 'silver', 'Brain', 15, ['Blitz brain', 'Блиц ми', 'Блиц-мозг'], ['Score 15 in Quiz Blitz', 'Quiz Blitz-те 15 ұпай жина', 'Набери 15 в «Блиц-викторине»'], (c) => c.stats.blitzBest),
  A('g5', 'game', 'silver', 'Crown', 1, ['First checkmate', 'Алғашқы мат', 'Первый мат'], ['Beat the computer at chess', 'Шахматта компьютерді жең', 'Обыграй компьютер в шахматы'], (c) => c.stats.chessWins),
  A('g6', 'game', 'gold', 'Swords', 1, ['Future grandmaster', 'Болашақ гроссмейстер', 'Будущий гроссмейстер'], ['Beat Khan, the strongest bot', 'Ең күшті бот Ханды жең', 'Обыграй сильнейшего бота — Хана'], (c) => c.stats.chessHardWins),
  A('g9', 'game', 'bronze', 'Crown', 1000, ['Club player', 'Клуб ойыншысы', 'Игрок клуба'], ['Reach a chess rating of 1000', 'Шахмат рейтингі 1000-ға жетсін', 'Достигни шахматного рейтинга 1000'], (c) => c.chessPeak),
  A('g10', 'game', 'gold', 'Crown', 1400, ['Tournament player', 'Турнир ойыншысы', 'Турнирный игрок'], ['Reach a chess rating of 1400', 'Шахмат рейтингі 1400-ге жетсін', 'Достигни шахматного рейтинга 1400'], (c) => c.chessPeak),
  A('g7', 'game', 'silver', 'Target', 5, ['Puzzle solver', 'Жұмбақ шешуші', 'Решатель задач'], ['Solve 5 chess puzzles', '5 шахмат есебін шеш', 'Реши 5 шахматных задач'], (c) => c.stats.puzzles),
  A('g8', 'game', 'diamond', 'Sparkles', 25, ['Tactics wizard', 'Тактика сиқыршысы', 'Тактический волшебник'], ['Solve 25 chess puzzles', '25 шахмат есебін шеш', 'Реши 25 шахматных задач'], (c) => c.stats.puzzles),

  A('sp1', 'special', 'bronze', 'Smile', 1, ['Nice to meet you', 'Танысқанымызға қуаныштымыз', 'Приятно познакомиться'], ['Tell TalimBot your grade and birthday', 'TalimBot-қа сыныбың мен туған күніңді айт', 'Расскажи TalimBot свой класс и дату рождения'], (c) => (c.profileSet ? 1 : 0)),
  A('sp2', 'special', 'gold', 'Cake', 1, ['Birthday star', 'Туған күн жұлдызы', 'Именинник'], ['Open Talimi on your birthday', 'Туған күніңде Talimi-ді аш', 'Зайди в Talimi в свой день рождения'], (c) => (c.birthdayToday ? 1 : 0)),
  A('sp3', 'special', 'silver', 'Languages', 3, ['Polyglot', 'Полиглот', 'Полиглот'], ['Use Talimi in 3 languages', 'Talimi-ді 3 тілде пайдалан', 'Используй Talimi на 3 языках'], (c) => c.stats.langs.length),
  A('sp4', 'special', 'silver', 'Moon', 1, ['Night owl', 'Түнгі жапалақ', 'Сова'], ['Finish a lesson after 10 pm', 'Сағат 22:00-ден кейін сабақ аяқта', 'Пройди урок после 22:00'], (c) => c.stats.night),
  A('sp5', 'special', 'silver', 'Sunrise', 1, ['Early bird', 'Ерте тұрған құс', 'Жаворонок'], ['Finish a lesson between 5 and 8 am', 'Таңғы 5–8 аралығында сабақ аяқта', 'Пройди урок с 5 до 8 утра'], (c) => c.stats.early),
  A('sp6', 'special', 'bronze', 'MessageCircle', 1, ['Friendly voice', 'Мейірімді дауыс', 'Дружелюбный голос'], ['Write your first community post', 'Алғашқы қауымдастық жазбаңды жаз', 'Напиши первый пост в сообществе'], (c) => c.stats.posts),
]
