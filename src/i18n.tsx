import { createContext, useCallback, useContext, useMemo, useState, ReactNode } from 'react'

export type Lang = 'kk' | 'ru' | 'en' | 'tr'
export type Loc = Record<Lang, string>
export const LANGS: { code: Lang; label: string }[] = [
  { code: 'kk', label: 'Қазақша' }, { code: 'ru', label: 'Русский' }, { code: 'en', label: 'English' }, { code: 'tr', label: 'Türkçe' },
]
type Val = string | string[]

const en = {
  nav_learn: 'Learn', nav_posts: 'Posts', nav_board: 'Leaderboard', nav_play: 'Play', sign_in: 'Sign in', sign_out: 'Sign out', sound: 'Sound', language: 'Language', menu: 'Menu',
  home_title: 'Learn smarter. Stay consistent. Grow together.',
  home_text: 'Short Math and Science lessons for Grades 1–4. TalimBot cheers you on, one question at a time.',
  try_lesson: 'Try a lesson', create_account: 'Create account', pick_subject: 'Pick a subject',
  grades_ready: 'Grade 1 and Grade 2 lessons are ready', coming_soon: 'Lessons coming soon', open: 'Open', everything: 'Everything in one place',
  f_streak_t: 'Daily streaks', f_streak_x: 'Learn a little every day and watch your streak grow.',
  f_badges_t: 'Badges and levels', f_badges_x: 'Earn XP, level up and unlock badges.',
  f_posts_t: 'Community posts', f_posts_x: 'Share what you learned and cheer on other students.',
  f_board_t: 'Leaderboard', f_board_x: 'See who earned the most XP.',
  f_game_t: 'Quick Math game', f_game_x: 'How many sums can you solve in 30 seconds?',
  f_lang_t: 'Four languages', f_lang_x: 'Kazakh, Russian, English and Turkish.',
  made_by: 'Made by NurZHK',
  dash_welcome: 'Welcome back!', dash_hi: 'Hi, explorer!', dash_guest: 'You’re learning as a guest.', dash_signin: 'Sign in', dash_tosave: 'to save your progress.',
  streak: 'Streak', days: '{n} days', total_xp: 'Total XP', goal: 'Today’s goal', goal_val: '{n} / {m} lesson', courses: 'Courses', badges: 'Badges',
  fact_title: 'TalimBot’s fun fact', level: 'Level {n}', lessons_of: '{n} of {m} lessons', grade: 'Grade {n}',
  subj_nf: 'We couldn’t find that subject.', subj_back: 'Back to courses', subj_soon: 'Content is coming soon for this grade.', min: '{n} min', xp: '{n} XP',
  learn_title: 'Learn first', start_quiz: 'Start quiz', watch: 'Watch the video', check: 'Check', cont: 'Continue', finish: 'Finish', again: 'Try again',
  done_title: 'Lesson complete!', hearts_out: 'Out of hearts', correct_of: '{n} of {m} correct.', xp_earned: '+{n} XP earned.',
  no_xp: 'No new XP for a replay, but great practice!', hearts_text: 'That’s okay. Try this lesson again. I believe in you!',
  not_ready: 'This lesson isn’t ready yet.', take_time: 'Take your time. I’m here to help!', next_q: 'Next question!', quit: 'Quit lesson',
  cheers: ['Great job!', 'You got it!', 'Super smart!', 'Beep boop, correct!', 'Awesome!'],
  oops: ['Almost! Let’s try the next one.', 'Mistakes help us learn.', 'No worries, keep going!'],
  posts_title: 'Community posts', posts_sub: 'Share what you learned today.', posts_sample: 'Showing sample posts. Real posts appear once Supabase is connected.',
  posts_ph: 'What did you learn?', post_btn: 'Post', posts_signin_end: 'to write posts and like them.',
  topic_Math: 'Math', topic_Science: 'Science', topic_Other: 'Other', student: 'Student', del: 'Delete',
  board_title: 'Leaderboard', board_sub: 'Top learners by XP.', board_sample: 'Showing sample learners until Supabase is connected.', day_streak: '{n} day streak',
  play_title: 'Quick Math', play_sub: 'Solve as many sums as you can in 30 seconds.', play_start: 'Start', play_score: 'Score', play_best: 'Best', play_over: 'Time’s up!', play_again: 'Play again', play_time: 'Time',
  auth_welcome: 'Welcome back', auth_create: 'Create account', auth_welcome_sub: 'Continue your learning streak', auth_create_sub: 'Start your free learning journey',
  auth_email: 'Email', auth_pass: 'Password', auth_wait: 'Please wait...', auth_no_acc: 'Don’t have an account?', auth_has_acc: 'Already have an account?', auth_signup: 'Sign up', auth_error: 'Something went wrong',
  facts: ['Octopuses have three hearts.', 'A day on Venus is longer than its year.', 'Bananas are berries, but strawberries are not.', 'Honey almost never goes bad.', 'Your brain gets stronger every time you practice.'],
  hint: 'Hint', listen: 'Listen', review: 'Let’s review these', right_answer: 'Correct answer', more: 'More',
  b_first: 'Lift-off', b_first_h: 'Finish your first lesson', b_streak: 'On fire', b_streak_h: 'Keep a 3-day streak', b_xp: '100 XP', b_xp_h: 'Earn 100 XP',
  b_math: 'Math star', b_math_h: 'Finish all Math Grade 1', b_sci: 'Young scientist', b_sci_h: 'Finish all Science Grade 1', b_ten: 'Ten lessons', b_ten_h: 'Finish 10 lessons',
} satisfies Record<string, Val>
export type Key = keyof typeof en

const kk: Partial<Record<Key, Val>> = {
  nav_learn: 'Оқу', nav_posts: 'Жазбалар', nav_board: 'Рейтинг', nav_play: 'Ойын', sign_in: 'Кіру', sign_out: 'Шығу', sound: 'Дыбыс', language: 'Тіл', menu: 'Мәзір',
  home_title: 'Ақылды үйрен. Тұрақты бол. Бірге өс.',
  home_text: '1–4 сыныпқа арналған қысқа Математика және Жаратылыстану сабақтары. TalimBot әр сұрақта қолдап отырады.',
  try_lesson: 'Сабақты бастау', create_account: 'Тіркелу', pick_subject: 'Пәнді таңда',
  grades_ready: '1 және 2 сынып сабақтары дайын', coming_soon: 'Сабақтар жақында', open: 'Ашу', everything: 'Бәрі бір жерде',
  f_streak_t: 'Күнделікті серия', f_streak_x: 'Күн сайын аздап оқы да, сериянның өсуін көр.',
  f_badges_t: 'Белгілер мен деңгейлер', f_badges_x: 'XP жина, деңгейіңді көтер, белгілер ал.',
  f_posts_t: 'Қауымдастық жазбалары', f_posts_x: 'Не үйренгеніңмен бөліс, басқаларды қолда.',
  f_board_t: 'Рейтинг', f_board_x: 'Кім ең көп XP жинағанын көр.',
  f_game_t: 'Жылдам математика', f_game_x: '30 секундта қанша мысал шеше аласың?',
  f_lang_t: 'Төрт тіл', f_lang_x: 'Қазақша, орысша, ағылшынша және түрікше.',
  made_by: 'NurZHK жасаған',
  dash_welcome: 'Қайта қош келдің!', dash_hi: 'Сәлем, зерттеуші!', dash_guest: 'Сен қонақ ретінде оқып жатырсың.', dash_signin: 'Кіру', dash_tosave: 'арқылы прогресті сақта.',
  streak: 'Серия', days: '{n} күн', total_xp: 'Барлық XP', goal: 'Бүгінгі мақсат', goal_val: '{n} / {m} сабақ', courses: 'Курстар', badges: 'Белгілер',
  fact_title: 'TalimBot-тың қызықты фактісі', level: '{n}-деңгей', lessons_of: '{n} / {m} сабақ', grade: '{n}-сынып',
  subj_nf: 'Бұл пән табылмады.', subj_back: 'Курстарға оралу', subj_soon: 'Бұл сыныптың материалдары жақында қосылады.', min: '{n} мин', xp: '{n} XP',
  learn_title: 'Алдымен оқы', start_quiz: 'Тестті бастау', watch: 'Бейнені көру', check: 'Тексеру', cont: 'Жалғастыру', finish: 'Аяқтау', again: 'Қайталау',
  done_title: 'Сабақ аяқталды!', hearts_out: 'Жүректер таусылды', correct_of: '{n} / {m} дұрыс.', xp_earned: '+{n} XP жинадың.',
  no_xp: 'Қайталағаны үшін жаңа XP жоқ, бірақ жақсы жаттығу!', hearts_text: 'Ештеңе етпейді. Сабақты қайта өтіп көр, мен сенемін!',
  not_ready: 'Бұл сабақ әлі дайын емес.', take_time: 'Асықпа. Мен осындамын!', next_q: 'Келесі сұрақ!', quit: 'Сабақтан шығу',
  cheers: ['Тамаша!', 'Дұрыс!', 'Өте ақылдысың!', 'Бип-буп, дұрыс!', 'Керемет!'],
  oops: ['Сәл қалды! Келесісін көрейік.', 'Қателік — үйренудің бір жолы.', 'Уайымдама, жалғастыр!'],
  posts_title: 'Қауымдастық жазбалары', posts_sub: 'Бүгін не үйренгеніңмен бөліс.', posts_sample: 'Үлгі жазбалар көрсетілген. Нақты жазбалар Supabase қосылғанда шығады.',
  posts_ph: 'Не үйрендің?', post_btn: 'Жариялау', posts_signin_end: 'арқылы жазба жазып, ұнатуға болады.',
  topic_Math: 'Математика', topic_Science: 'Жаратылыстану', topic_Other: 'Басқа', student: 'Оқушы', del: 'Жою',
  board_title: 'Рейтинг', board_sub: 'XP бойынша үздік оқушылар.', board_sample: 'Supabase қосылғанша үлгі оқушылар көрсетілген.', day_streak: '{n} күн қатарынан',
  play_title: 'Жылдам математика', play_sub: '30 секундта мүмкіндігінше көп мысал шеш.', play_start: 'Бастау', play_score: 'Ұпай', play_best: 'Рекорд', play_over: 'Уақыт бітті!', play_again: 'Қайта ойнау', play_time: 'Уақыт',
  auth_welcome: 'Қайта қош келдің', auth_create: 'Тіркелу', auth_welcome_sub: 'Оқу сериясын жалғастыр', auth_create_sub: 'Тегін оқу сапарыңды баста',
  auth_email: 'Электрондық пошта', auth_pass: 'Құпиясөз', auth_wait: 'Күте тұр...', auth_no_acc: 'Аккаунтың жоқ па?', auth_has_acc: 'Аккаунтың бар ма?', auth_signup: 'Тіркелу', auth_error: 'Бірдеңе дұрыс болмады',
  facts: ['Сегізаяқтың үш жүрегі бар.', 'Шолпанда тәулік жылдан ұзағырақ.', 'Банан — жидек, ал құлпынай жидек емес.', 'Бал іс жүзінде бұзылмайды.', 'Жаттыққан сайын миың күшейе түседі.'],
  hint: 'Көмек', listen: 'Тыңдау', review: 'Мына сұрақтарды қайталайық', right_answer: 'Дұрыс жауап', more: 'Тағы',
  b_first: 'Ұшуға дайын', b_first_h: 'Алғашқы сабақты аяқта', b_streak: 'Отша жан', b_streak_h: '3 күн қатарынан оқы', b_xp: '100 XP', b_xp_h: '100 XP жина',
  b_math: 'Математика жұлдызы', b_math_h: '1-сынып математикасын толық өт', b_sci: 'Жас ғалым', b_sci_h: '1-сынып жаратылыстануын толық өт', b_ten: 'Он сабақ', b_ten_h: '10 сабақ аяқта',
}

const ru: Partial<Record<Key, Val>> = {
  nav_learn: 'Учёба', nav_posts: 'Посты', nav_board: 'Рейтинг', nav_play: 'Игра', sign_in: 'Войти', sign_out: 'Выйти', sound: 'Звук', language: 'Язык', menu: 'Меню',
  home_title: 'Учись умнее. Занимайся регулярно. Расти вместе.',
  home_text: 'Короткие уроки математики и естествознания для 1–4 классов. TalimBot подбадривает на каждом вопросе.',
  try_lesson: 'Начать урок', create_account: 'Создать аккаунт', pick_subject: 'Выбери предмет',
  grades_ready: 'Уроки для 1 и 2 классов готовы', coming_soon: 'Уроки скоро появятся', open: 'Открыть', everything: 'Всё в одном месте',
  f_streak_t: 'Серии по дням', f_streak_x: 'Занимайся понемногу каждый день и смотри, как растёт серия.',
  f_badges_t: 'Значки и уровни', f_badges_x: 'Набирай XP, повышай уровень и получай значки.',
  f_posts_t: 'Посты сообщества', f_posts_x: 'Делись тем, что узнал, и поддерживай других.',
  f_board_t: 'Рейтинг', f_board_x: 'Смотри, кто набрал больше всего XP.',
  f_game_t: 'Быстрая математика', f_game_x: 'Сколько примеров решишь за 30 секунд?',
  f_lang_t: 'Четыре языка', f_lang_x: 'Казахский, русский, английский и турецкий.',
  made_by: 'Сделал NurZHK',
  dash_welcome: 'С возвращением!', dash_hi: 'Привет, исследователь!', dash_guest: 'Ты учишься как гость.', dash_signin: 'Войди,', dash_tosave: 'чтобы сохранить прогресс.',
  streak: 'Серия', days: '{n} дн.', total_xp: 'Всего XP', goal: 'Цель на сегодня', goal_val: '{n} / {m} урок', courses: 'Курсы', badges: 'Значки',
  fact_title: 'Интересный факт от TalimBot', level: 'Уровень {n}', lessons_of: '{n} из {m} уроков', grade: '{n} класс',
  subj_nf: 'Такой предмет не найден.', subj_back: 'К курсам', subj_soon: 'Материалы для этого класса скоро появятся.', min: '{n} мин', xp: '{n} XP',
  learn_title: 'Сначала узнай', start_quiz: 'Начать тест', watch: 'Смотреть видео', check: 'Проверить', cont: 'Продолжить', finish: 'Завершить', again: 'Ещё раз',
  done_title: 'Урок пройден!', hearts_out: 'Сердечки закончились', correct_of: '{n} из {m} верно.', xp_earned: 'Получено +{n} XP.',
  no_xp: 'За повтор нового XP нет, но отличная тренировка!', hearts_text: 'Ничего страшного. Попробуй урок ещё раз, я в тебя верю!',
  not_ready: 'Этот урок пока не готов.', take_time: 'Не торопись. Я рядом!', next_q: 'Следующий вопрос!', quit: 'Выйти из урока',
  cheers: ['Отлично!', 'Верно!', 'Ты умница!', 'Бип-буп, правильно!', 'Супер!'],
  oops: ['Почти! Попробуем следующий.', 'Ошибки помогают учиться.', 'Не переживай, продолжай!'],
  posts_title: 'Посты сообщества', posts_sub: 'Расскажи, что узнал сегодня.', posts_sample: 'Показаны примеры. Настоящие посты появятся после подключения Supabase.',
  posts_ph: 'Что ты узнал?', post_btn: 'Опубликовать', posts_signin_end: 'чтобы писать посты и ставить лайки.',
  topic_Math: 'Математика', topic_Science: 'Естествознание', topic_Other: 'Другое', student: 'Ученик', del: 'Удалить',
  board_title: 'Рейтинг', board_sub: 'Лучшие ученики по XP.', board_sample: 'Показаны примеры, пока не подключён Supabase.', day_streak: '{n} дн. подряд',
  play_title: 'Быстрая математика', play_sub: 'Реши как можно больше примеров за 30 секунд.', play_start: 'Начать', play_score: 'Счёт', play_best: 'Рекорд', play_over: 'Время вышло!', play_again: 'Играть снова', play_time: 'Время',
  auth_welcome: 'С возвращением', auth_create: 'Создать аккаунт', auth_welcome_sub: 'Продолжай серию занятий', auth_create_sub: 'Начни бесплатное обучение',
  auth_email: 'Эл. почта', auth_pass: 'Пароль', auth_wait: 'Подожди...', auth_no_acc: 'Нет аккаунта?', auth_has_acc: 'Уже есть аккаунт?', auth_signup: 'Зарегистрироваться', auth_error: 'Что-то пошло не так',
  facts: ['У осьминога три сердца.', 'Сутки на Венере длиннее года.', 'Банан — ягода, а клубника — нет.', 'Мёд практически не портится.', 'Мозг становится сильнее с каждой тренировкой.'],
  hint: 'Подсказка', listen: 'Слушать', review: 'Давай повторим', right_answer: 'Правильный ответ', more: 'Ещё',
  b_first: 'Старт', b_first_h: 'Пройди первый урок', b_streak: 'В огне', b_streak_h: 'Занимайся 3 дня подряд', b_xp: '100 XP', b_xp_h: 'Набери 100 XP',
  b_math: 'Звезда математики', b_math_h: 'Пройди всю математику 1 класса', b_sci: 'Юный учёный', b_sci_h: 'Пройди всё естествознание 1 класса', b_ten: 'Десять уроков', b_ten_h: 'Пройди 10 уроков',
}

const DICT: Record<Lang, Partial<Record<Key, Val>>> = { en, kk, ru, tr: {} }

function detect(): Lang {
  try {
    const saved = localStorage.getItem('talimi_lang') as Lang | null
    if (saved && LANGS.some((l) => l.code === saved)) return saved
    const nav = navigator.language.slice(0, 2)
    if (nav === 'ru' || nav === 'tr' || nav === 'en') return nav
  } catch { /* ignore */ }
  return 'kk'
}

interface Ctx {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: Key, vars?: Record<string, string | number>) => string
  list: (key: Key) => string[]
  /** Pick the current language from a localized object, falling back to English. */
  loc: (o: Partial<Loc>) => string
}
const LangContext = createContext<Ctx | undefined>(undefined)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detect)
  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try { localStorage.setItem('talimi_lang', l) } catch { /* ignore */ }
    document.documentElement.lang = l
  }, [])
  const value = useMemo<Ctx>(() => {
    const raw = (k: Key): Val => DICT[lang][k] ?? en[k]
    return {
      lang, setLang,
      t: (k, vars) => {
        const v = raw(k)
        let s = Array.isArray(v) ? v[0] : v
        for (const [a, b] of Object.entries(vars ?? {})) s = s.replace(`{${a}}`, String(b))
        return s
      },
      list: (k) => { const v = raw(k); return Array.isArray(v) ? v : [v] },
      loc: (o) => o[lang] || o.en || '',
    }
  }, [lang, setLang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const c = useContext(LangContext)
  if (!c) throw new Error('useLang must be used within LangProvider')
  return c
}
