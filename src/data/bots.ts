import type { BotConfig } from '../lib/chessAI'

type L3 = { en: string; kk: string; ru: string }
export type BotPiece = 'pawn' | 'knight' | 'bishop' | 'rook' | 'queen' | 'king'
export interface Bot {
  id: string; name: string; elo: number; piece: BotPiece; cfg: BotConfig
  title: L3; hi: L3; win: L3; lose: L3
}

/**
 * Chess bots. The rating is each bot's nominal strength; your own rating moves up and down against it.
 * Weaker bots look fewer moves ahead and sometimes blunder on purpose, so they are beatable.
 */
export const bots: Bot[] = [
  { id: 'pip', name: 'Pip', elo: 500, piece: 'pawn', cfg: { depth: 1, mistakes: 0.6, budgetMs: 100 },
    title: { en: 'The Little Pawn', kk: 'Кішкентай пешка', ru: 'Маленькая пешка' },
    hi: { en: 'Hi! I’m still learning too!', kk: 'Сәлем! Мен де әлі үйреніп жүрмін!', ru: 'Привет! Я тоже ещё учусь!' },
    win: { en: 'I won?! Wow!', kk: 'Мен жеңдім бе?! Уау!', ru: 'Я выиграл?! Ух ты!' }, lose: { en: 'Good game! You’re great.', kk: 'Жақсы ойын! Сен тамашасың.', ru: 'Хорошая игра! Ты молодец.' } },
  { id: 'nova', name: 'Nova', elo: 800, piece: 'knight', cfg: { depth: 1, mistakes: 0.3, budgetMs: 150 },
    title: { en: 'The Jumping Knight', kk: 'Секіргіш ат', ru: 'Прыгучий конь' },
    hi: { en: 'Watch out for my jumps!', kk: 'Менің секірістерімнен сақ бол!', ru: 'Берегись моих прыжков!' },
    win: { en: 'Hop, hop, checkmate!', kk: 'Хоп-хоп, мат!', ru: 'Скок-скок, мат!' }, lose: { en: 'Nice moves! Rematch?', kk: 'Тамаша жүрістер! Қайта ойнаймыз ба?', ru: 'Красивые ходы! Реванш?' } },
  { id: 'benny', name: 'Benny', elo: 1100, piece: 'bishop', cfg: { depth: 2, mistakes: 0.15, budgetMs: 500 },
    title: { en: 'The Sneaky Bishop', kk: 'Айлакер піл', ru: 'Хитрый слон' },
    hi: { en: 'I like diagonals. Do you?', kk: 'Маған диагональдар ұнайды. Саған ше?', ru: 'Я люблю диагонали. А ты?' },
    win: { en: 'Diagonal victory!', kk: 'Диагональдағы жеңіс!', ru: 'Победа по диагонали!' }, lose: { en: 'You outsmarted me!', kk: 'Сен мені ұттың!', ru: 'Ты меня перехитрил!' } },
  { id: 'rookie', name: 'Rookie', elo: 1400, piece: 'rook', cfg: { depth: 3, mistakes: 0.07, budgetMs: 1500 },
    title: { en: 'The Strong Rook', kk: 'Мықты ладья', ru: 'Сильная ладья' },
    hi: { en: 'Straight lines, strong plans.', kk: 'Түзу жолдар, мықты жоспарлар.', ru: 'Прямые линии, крепкие планы.' },
    win: { en: 'Solid win. Try again!', kk: 'Сенімді жеңіс. Тағы көр!', ru: 'Уверенная победа. Попробуй ещё!' }, lose: { en: 'Well played, champion!', kk: 'Жақсы ойнадың, чемпион!', ru: 'Отлично сыграно, чемпион!' } },
  { id: 'quinn', name: 'Quinn', elo: 1700, piece: 'queen', cfg: { depth: 4, mistakes: 0, budgetMs: 2500 },
    title: { en: 'The Fierce Queen', kk: 'Батыл ферзь', ru: 'Грозный ферзь' },
    hi: { en: 'I never miss a tactic.', kk: 'Мен тактиканы ешқашан жіберіп алмаймын.', ru: 'Я не пропускаю тактику.' },
    win: { en: 'Checkmate. Better luck next time!', kk: 'Мат. Келесі жолы сәттілік!', ru: 'Мат. В следующий раз повезёт!' }, lose: { en: 'Impressive. Truly.', kk: 'Әсерлі. Шынымен.', ru: 'Впечатляюще. Правда.' } },
  { id: 'khan', name: 'Khan', elo: 2000, piece: 'king', cfg: { depth: 6, mistakes: 0, budgetMs: 3500 },
    title: { en: 'The Steppe King', kk: 'Дала королі', ru: 'Король степи' },
    hi: { en: 'Few have beaten me. Begin.', kk: 'Мені аз адам жеңген. Баста.', ru: 'Меня побеждали немногие. Начинай.' },
    win: { en: 'The steppe is mine.', kk: 'Дала — менікі.', ru: 'Степь моя.' }, lose: { en: 'You are a true master.', kk: 'Сен нағыз шебер екенсің.', ru: 'Ты настоящий мастер.' } },
]
export const botById = (id: string) => bots.find((b) => b.id === id) ?? bots[0]
