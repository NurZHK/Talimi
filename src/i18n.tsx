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
  home_text: 'Short lessons in Math, Science, Language, ICT and Chess for Grades 1–11. TalimBot cheers you on, one question at a time.',
  try_lesson: 'Try a lesson', create_account: 'Create account', pick_subject: 'Pick a subject',
  grades_ready: 'Grades 1–11 are ready', coming_soon: 'Lessons coming soon', open: 'Open', everything: 'Everything in one place',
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
  profile_title: 'Tell TalimBot about you', profile_text: 'We’ll pick the right lessons for your grade.', birth_label: 'Birthday', grade_label: 'Grade', save: 'Save',
  age_error: 'Please check the birthday.', profile_privacy: 'Your birthday and grade are private. Other students cannot see them.',
  your_grade: 'Your grade: {n}', browse_grades: 'Other grades', bday_hello: 'Happy birthday!', bday_text: 'TalimBot is throwing you a virtual party.',
  resources_title: 'More ways to learn', resources_note: 'External websites. Some are in English.', subjects_for_grade: 'Subjects for your grade',
  chess_note: 'One course for every grade', mascot_meet: 'Meet {name}', with_talimi: 'Talimi is with you in every subject.',
  topic_Language: 'Language', topic_ICT: 'ICT', topic_Chess: 'Chess', chess_try: 'Tap a square to move the piece there.',
  notes_title: 'Study notes',
  nav_ach: 'Achievements', ach_title: 'Achievements', ach_sub: '{n} of {m} unlocked', ach_unlocked: 'Achievement unlocked!', ach_all: 'All', cat_learn: 'Learning', cat_xp: 'Experience', cat_streak: 'Streaks', cat_explore: 'Exploring', cat_exam: 'Exams', cat_game: 'Games', cat_special: 'Special', games_title: 'Game zone', games_sub: 'Play, practise and beat your best score.', game_day: 'Game of the day', play_now: 'Play', g_math: 'Quick Math', g_math_d: 'Solve sums in 30 seconds', g_memory: 'Memory Match', g_memory_d: 'Find all the pairs', g_blitz: 'Quiz Blitz', g_blitz_d: '60 seconds of mixed questions', g_chess: 'Chess vs Computer', g_chess_d: 'A real game with every rule', g_puzzles: 'Chess Puzzles', g_puzzles_d: 'Find the checkmate in one move', best: 'Best', moves: 'Moves', pairs: 'Pairs', easy: 'Easy', medium: 'Medium', hard: 'Hard', new_game: 'New game', undo: 'Undo', back_games: 'All games', your_turn: 'Your turn (white)', thinking: 'Computer is thinking…', in_check: 'Check!', you_win: 'You win! Checkmate.', you_lose: 'The computer wins.', draw: 'It’s a draw.', resign: 'Resign', puz_solved: 'Checkmate! Well done.', puz_wrong: 'That is not checkmate. Try again.', puz_next: 'Next puzzle', puz_find: 'White to move. Find the checkmate in one move.', puz_black: 'Black to move. Find the checkmate in one move.', solved_n: 'Solved: {n}', all_subjects: 'All subjects', blitz_start: 'Start blitz', streak_n: 'Streak: {n}', exam_title: 'Final exam', exam_locked: 'Finish every lesson to unlock the exam.', exam_info: '{n} questions · {m} min · pass mark 70%', exam_start: 'Start exam', mixed_quiz: 'Mixed quiz', mixed_sub: 'Practise with instant feedback', submit: 'Submit', time_left: 'Time left', exam_passed: 'Exam passed!', exam_failed: 'Not yet. You need 70% to pass.', score: 'Score', retake: 'Retake', answered: 'Answered {n} of {m}', prev: 'Back', next: 'Next', unanswered: 'Some questions are unanswered. Submit anyway?', submit_yes: 'Yes, submit', submit_no: 'Keep going', exam_no_q: 'There are no questions for this grade yet.', practice_done: 'Practice finished',
  team_title: 'Meet the team', team_sub: 'Tap a character to change their mood.',
  your_rating:'Your rating', record_wld:'{w}W · {l}L · {d}D', peak_n:'Peak {n}', rated:'Rated', practice:'Practice', rated_note:'Rated games change your rating. No undo.', practice_note:'Practice games do not change your rating, and you can undo moves.', choose_opponent:'Choose your opponent', win_chance:'Your chance: {n}%', recommended:'Good match for you', you_resigned:'You resigned.', resign_sure:'Tap again to resign', promote:'Promote your pawn', rematch:'Rematch', rating_move:'Rating {a} → {b}', chess_lb:'Chess', xp_lb:'XP', games_n:'{n} games',
  chess_lb_signin:'Sign in to appear on the chess leaderboard.', chess_lb_empty:'Nobody has a chess rating yet. Be the first!',
  new_post:'New post', post_sign:'Sign in to share a post with the community.', post_failed:'Could not post. Please try again.', no_posts:'No posts yet. Be the first!', just_now:'just now', topic_label:'Topic', stickers:'Stickers', topic_Geography:'Geography', topic_History:'History', topic_Kazakh:'Kazakh', topic_Logic:'Logic',
  hint: 'Hint', listen: 'Listen', review: 'Let’s review these', right_answer: 'Correct answer', more: 'More',
  b_first: 'Lift-off', b_first_h: 'Finish your first lesson', b_streak: 'On fire', b_streak_h: 'Keep a 3-day streak', b_xp: '100 XP', b_xp_h: 'Earn 100 XP',
  b_math: 'Math star', b_math_h: 'Finish all Math Grade 1', b_sci: 'Young scientist', b_sci_h: 'Finish all Science Grade 1', b_ten: 'Ten lessons', b_ten_h: 'Finish 10 lessons',
} satisfies Record<string, Val>
export type Key = keyof typeof en

const kk: Partial<Record<Key, Val>> = {
  nav_learn: 'Оқу', nav_posts: 'Жазбалар', nav_board: 'Рейтинг', nav_play: 'Ойын', sign_in: 'Кіру', sign_out: 'Шығу', sound: 'Дыбыс', language: 'Тіл', menu: 'Мәзір',
  home_title: 'Ақылды үйрен. Тұрақты бол. Бірге өс.',
  home_text: '1–11 сыныпқа арналған Математика, Жаратылыстану, Тіл, Информатика және Шахмат бойынша қысқа сабақтар. TalimBot әр сұрақта қолдап отырады.',
  try_lesson: 'Сабақты бастау', create_account: 'Тіркелу', pick_subject: 'Пәнді таңда',
  grades_ready: '1–11 сыныптар дайын', coming_soon: 'Сабақтар жақында', open: 'Ашу', everything: 'Бәрі бір жерде',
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
  profile_title: 'TalimBot-қа өзің туралы айт', profile_text: 'Сыныбыңа сай сабақтарды таңдаймыз.', birth_label: 'Туған күн', grade_label: 'Сынып', save: 'Сақтау',
  age_error: 'Туған күнді тексер.', profile_privacy: 'Туған күнің мен сыныбың жеке. Басқа оқушылар көрмейді.',
  your_grade: 'Сыныбың: {n}', browse_grades: 'Басқа сыныптар', bday_hello: 'Туған күніңмен!', bday_text: 'TalimBot саған виртуалды той жасап жатыр.',
  resources_title: 'Үйренудің басқа жолдары', resources_note: 'Сыртқы сайттар. Кейбірі ағылшын тілінде.', subjects_for_grade: 'Сыныбыңа арналған пәндер',
  chess_note: 'Барлық сыныпқа ортақ курс', mascot_meet: 'Таныс: {name}', with_talimi: 'Talimi әр пәнде сенімен бірге.',
  topic_Language: 'Тіл', topic_ICT: 'Информатика', topic_Chess: 'Шахмат', chess_try: 'Фигураны жүргізу үшін шаршыны бас.',
  notes_title: 'Конспектілер',
  nav_ach: 'Жетістіктер', ach_title: 'Жетістіктер', ach_sub: '{n} / {m} ашылды', ach_unlocked: 'Жаңа жетістік!', ach_all: 'Барлығы', cat_learn: 'Оқу', cat_xp: 'Тәжірибе', cat_streak: 'Серия', cat_explore: 'Зерттеу', cat_exam: 'Емтихандар', cat_game: 'Ойындар', cat_special: 'Ерекше', games_title: 'Ойын аймағы', games_sub: 'Ойна, жаттық және рекордыңды жаңарт.', game_day: 'Күн ойыны', play_now: 'Ойнау', g_math: 'Жылдам математика', g_math_d: '30 секундта мысал шеш', g_memory: 'Жад ойыны', g_memory_d: 'Барлық жұпты тап', g_blitz: 'Блиц-викторина', g_blitz_d: '60 секундта аралас сұрақтар', g_chess: 'Компьютермен шахмат', g_chess_d: 'Барлық ережесі бар нағыз ойын', g_puzzles: 'Шахмат есептері', g_puzzles_d: 'Бір жүрістік матты тап', best: 'Рекорд', moves: 'Жүріс', pairs: 'Жұп', easy: 'Оңай', medium: 'Орташа', hard: 'Қиын', new_game: 'Жаңа ойын', undo: 'Қайтару', back_games: 'Барлық ойындар', your_turn: 'Сенің жүрісің (ақ)', thinking: 'Компьютер ойланып жатыр…', in_check: 'Шах!', you_win: 'Сен жеңдің! Мат.', you_lose: 'Компьютер жеңді.', draw: 'Тең ойын.', resign: 'Берілу', puz_solved: 'Мат! Жарайсың.', puz_wrong: 'Бұл мат емес. Қайта көр.', puz_next: 'Келесі есеп', puz_find: 'Ақтар жүреді. Бір жүрістік матты тап.', puz_black: 'Қаралар жүреді. Бір жүрістік матты тап.', solved_n: 'Шешілді: {n}', all_subjects: 'Барлық пән', blitz_start: 'Блицті бастау', streak_n: 'Қатар: {n}', exam_title: 'Қорытынды емтихан', exam_locked: 'Емтиханды ашу үшін барлық сабақты аяқта.', exam_info: '{n} сұрақ · {m} мин · өту балы 70%', exam_start: 'Емтиханды бастау', mixed_quiz: 'Аралас тест', mixed_sub: 'Бірден жауап көріп жаттық', submit: 'Тапсыру', time_left: 'Қалған уақыт', exam_passed: 'Емтихан тапсырылды!', exam_failed: 'Әзірге жоқ. Өту үшін 70% керек.', score: 'Нәтиже', retake: 'Қайта тапсыру', answered: 'Жауап берілді: {n} / {m}', prev: 'Артқа', next: 'Келесі', unanswered: 'Кейбір сұраққа жауап берілмеген. Бәрібір тапсыру керек пе?', submit_yes: 'Иә, тапсыру', submit_no: 'Жалғастыру', exam_no_q: 'Бұл сынып үшін сұрақ әлі жоқ.', practice_done: 'Жаттығу аяқталды',
  team_title: 'Команда', team_sub: 'Көңіл-күйін өзгерту үшін кейіпкерді бас.',
  your_rating:'Сенің рейтингің', record_wld:'{w} жеңіс · {l} жеңіліс · {d} тең', peak_n:'Рекорд {n}', rated:'Рейтингті', practice:'Жаттығу', rated_note:'Рейтингті ойын рейтингіңді өзгертеді. Жүрісті қайтаруға болмайды.', practice_note:'Жаттығу ойыны рейтингті өзгертпейді, жүрісті қайтаруға болады.', choose_opponent:'Қарсыласыңды таңда', win_chance:'Жеңу мүмкіндігің: {n}%', recommended:'Саған лайық қарсылас', you_resigned:'Сен берілдің.', resign_sure:'Берілу үшін қайта бас', promote:'Пешкаңды ауыстыр', rematch:'Реванш', rating_move:'Рейтинг {a} → {b}', chess_lb:'Шахмат', xp_lb:'XP', games_n:'{n} ойын',
  chess_lb_signin:'Шахмат рейтингінде көріну үшін аккаунтқа кір.', chess_lb_empty:'Әзірге ешкімнің шахмат рейтингі жоқ. Бірінші бол!',
  new_post:'Жаңа жазба', post_sign:'Қауымдастықпен бөлісу үшін аккаунтқа кір.', post_failed:'Жариялау мүмкін болмады. Қайта көр.', no_posts:'Әзірге жазба жоқ. Бірінші бол!', just_now:'жаңа ғана', topic_label:'Тақырып', stickers:'Стикерлер', topic_Geography:'География', topic_History:'Тарих', topic_Kazakh:'Қазақ тілі', topic_Logic:'Логика',
  hint: 'Көмек', listen: 'Тыңдау', review: 'Мына сұрақтарды қайталайық', right_answer: 'Дұрыс жауап', more: 'Тағы',
  b_first: 'Ұшуға дайын', b_first_h: 'Алғашқы сабақты аяқта', b_streak: 'Отша жан', b_streak_h: '3 күн қатарынан оқы', b_xp: '100 XP', b_xp_h: '100 XP жина',
  b_math: 'Математика жұлдызы', b_math_h: '1-сынып математикасын толық өт', b_sci: 'Жас ғалым', b_sci_h: '1-сынып жаратылыстануын толық өт', b_ten: 'Он сабақ', b_ten_h: '10 сабақ аяқта',
}

const ru: Partial<Record<Key, Val>> = {
  nav_learn: 'Учёба', nav_posts: 'Посты', nav_board: 'Рейтинг', nav_play: 'Игра', sign_in: 'Войти', sign_out: 'Выйти', sound: 'Звук', language: 'Язык', menu: 'Меню',
  home_title: 'Учись умнее. Занимайся регулярно. Расти вместе.',
  home_text: 'Короткие уроки по математике, естествознанию, языку, информатике и шахматам для 1–11 классов. TalimBot подбадривает на каждом вопросе.',
  try_lesson: 'Начать урок', create_account: 'Создать аккаунт', pick_subject: 'Выбери предмет',
  grades_ready: 'Классы 1–11 готовы', coming_soon: 'Уроки скоро появятся', open: 'Открыть', everything: 'Всё в одном месте',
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
  profile_title: 'Расскажи TalimBot о себе', profile_text: 'Мы подберём уроки для твоего класса.', birth_label: 'Дата рождения', grade_label: 'Класс', save: 'Сохранить',
  age_error: 'Проверь дату рождения.', profile_privacy: 'Дата рождения и класс скрыты. Другие ученики их не видят.',
  your_grade: 'Твой класс: {n}', browse_grades: 'Другие классы', bday_hello: 'С днём рождения!', bday_text: 'TalimBot устраивает для тебя виртуальную вечеринку.',
  resources_title: 'Ещё ресурсы для учёбы', resources_note: 'Внешние сайты. Часть — на английском.', subjects_for_grade: 'Предметы для твоего класса',
  chess_note: 'Один курс для всех классов', mascot_meet: 'Знакомься: {name}', with_talimi: 'Talimi с тобой в каждом предмете.',
  topic_Language: 'Язык', topic_ICT: 'Информатика', topic_Chess: 'Шахматы', chess_try: 'Нажми на клетку, чтобы поставить туда фигуру.',
  notes_title: 'Конспекты',
  nav_ach: 'Достижения', ach_title: 'Достижения', ach_sub: 'Открыто {n} из {m}', ach_unlocked: 'Новое достижение!', ach_all: 'Все', cat_learn: 'Учёба', cat_xp: 'Опыт', cat_streak: 'Серии', cat_explore: 'Исследование', cat_exam: 'Экзамены', cat_game: 'Игры', cat_special: 'Особые', games_title: 'Игровая зона', games_sub: 'Играй, тренируйся и побей свой рекорд.', game_day: 'Игра дня', play_now: 'Играть', g_math: 'Быстрая математика', g_math_d: 'Решай примеры за 30 секунд', g_memory: 'Игра «Память»', g_memory_d: 'Найди все пары', g_blitz: 'Блиц-викторина', g_blitz_d: '60 секунд смешанных вопросов', g_chess: 'Шахматы с компьютером', g_chess_d: 'Настоящая партия по всем правилам', g_puzzles: 'Шахматные задачи', g_puzzles_d: 'Найди мат в один ход', best: 'Рекорд', moves: 'Ходы', pairs: 'Пары', easy: 'Легко', medium: 'Средне', hard: 'Сложно', new_game: 'Новая игра', undo: 'Отменить', back_games: 'Все игры', your_turn: 'Твой ход (белые)', thinking: 'Компьютер думает…', in_check: 'Шах!', you_win: 'Ты победил! Мат.', you_lose: 'Победил компьютер.', draw: 'Ничья.', resign: 'Сдаться', puz_solved: 'Мат! Отлично.', puz_wrong: 'Это не мат. Попробуй ещё.', puz_next: 'Следующая задача', puz_find: 'Ход белых. Найди мат в один ход.', puz_black: 'Ход чёрных. Найди мат в один ход.', solved_n: 'Решено: {n}', all_subjects: 'Все предметы', blitz_start: 'Начать блиц', streak_n: 'Серия: {n}', exam_title: 'Итоговый экзамен', exam_locked: 'Пройди все уроки, чтобы открыть экзамен.', exam_info: '{n} вопросов · {m} мин · проходной балл 70%', exam_start: 'Начать экзамен', mixed_quiz: 'Смешанный тест', mixed_sub: 'Тренировка с мгновенной проверкой', submit: 'Сдать', time_left: 'Осталось времени', exam_passed: 'Экзамен сдан!', exam_failed: 'Пока нет. Нужно набрать 70%.', score: 'Результат', retake: 'Пересдать', answered: 'Отвечено: {n} из {m}', prev: 'Назад', next: 'Далее', unanswered: 'Есть вопросы без ответа. Всё равно сдать?', submit_yes: 'Да, сдать', submit_no: 'Продолжить', exam_no_q: 'Для этого класса пока нет вопросов.', practice_done: 'Тренировка завершена',
  team_title: 'Наша команда', team_sub: 'Нажми на героя, чтобы изменить его настроение.',
  your_rating:'Твой рейтинг', record_wld:'{w} поб. · {l} пор. · {d} ничьих', peak_n:'Рекорд {n}', rated:'Рейтинговая', practice:'Тренировка', rated_note:'Рейтинговая партия меняет твой рейтинг. Ходы отменять нельзя.', practice_note:'Тренировочная партия не меняет рейтинг, и ходы можно отменять.', choose_opponent:'Выбери соперника', win_chance:'Твой шанс: {n}%', recommended:'Подходящий соперник', you_resigned:'Ты сдался.', resign_sure:'Нажми ещё раз, чтобы сдаться', promote:'Превращение пешки', rematch:'Реванш', rating_move:'Рейтинг {a} → {b}', chess_lb:'Шахматы', xp_lb:'XP', games_n:'{n} партий',
  chess_lb_signin:'Войди в аккаунт, чтобы попасть в шахматный рейтинг.', chess_lb_empty:'Пока ни у кого нет шахматного рейтинга. Будь первым!',
  new_post:'Новый пост', post_sign:'Войди, чтобы поделиться постом с сообществом.', post_failed:'Не удалось опубликовать. Попробуй ещё раз.', no_posts:'Пока нет постов. Будь первым!', just_now:'только что', topic_label:'Тема', stickers:'Стикеры', topic_Geography:'География', topic_History:'История', topic_Kazakh:'Казахский', topic_Logic:'Логика',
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
