// Interactive lessons for Math & Science, Grades 1–2.
// Everything is written in English (en), Kazakh (kk) and Russian (ru); Turkish falls back to English.
// To add a video to any lesson, set its `video` field to a YouTube video id.
import type { Quiz, SubjectContent, Lesson, Unit } from './content'

type Tri = [string, string, string]
const T = ([en, kk, ru]: Tri) => ({ en, kk, ru, tr: en })

/** q('answerIndex', 'question|opt|opt|opt', kk?, ru?) — kk/ru default to the English text (good for pure numbers). */
function q(answer: number, en: string, kk?: string, ru?: string): Quiz {
  const E = en.split('|'), K = (kk ?? en).split('|'), R = (ru ?? en).split('|')
  return {
    answer,
    q: { en: E[0], kk: K[0], ru: R[0], tr: E[0] },
    options: { en: E.slice(1), kk: K.slice(1), ru: R.slice(1), tr: E.slice(1) },
  }
}

function lesson(id: string, icon: string, title: Tri, xp: number, mins: number, learn: Tri, visual: string, quiz: Quiz[]): Lesson {
  return {
    id, icon, xp, durationMinutes: mins, visual, quiz,
    title: T(title), learn: T(learn),
    description: T([`${quiz.length} quick questions`, `${quiz.length} қысқа сұрақ`, `${quiz.length} коротких вопроса`]),
  }
}
const unit = (id: string, title: Tri, lessons: Lesson[]): Unit => ({ id, title: T(title), lessons })

const math1: Unit[] = [
  unit('m1-numbers', ['Numbers', 'Сандар', 'Числа'], [
    lesson('m1-count', 'Hash', ['Counting', 'Санау', 'Счёт'], 20, 5,
      ['Counting means saying numbers in order: 1, 2, 3… Touch each thing only once as you count.', 'Санау — сандарды ретімен айту: 1, 2, 3… Санағанда әр затты бір рет қана ұстаймыз.', 'Считать — значит называть числа по порядку: 1, 2, 3… Касайся каждого предмета только один раз.'],
      ':apple::apple::apple::apple::apple:', [
        q(1, ':apple::apple::apple: How many apples?|2|3|4', ':apple::apple::apple: Қанша алма бар?|2|3|4', ':apple::apple::apple: Сколько яблок?|2|3|4'),
        q(1, 'What comes after 6?|5|7|8', 'Алтыдан кейін қандай сан келеді?|5|7|8', 'Какое число идёт после 6?|5|7|8'),
        q(1, 'Which number is the biggest?|4|9|7', 'Қай сан ең үлкен?|4|9|7', 'Какое число самое большое?|4|9|7'),
        q(1, ':star::star::star::star::star: How many stars?|4|5|6', ':star::star::star::star::star: Қанша жұлдыз бар?|4|5|6', ':star::star::star::star::star: Сколько звёзд?|4|5|6')]),
    lesson('m1-compare', 'ArrowUpDown', ['Bigger or smaller', 'Үлкен немесе кіші', 'Больше или меньше'], 20, 5,
      ['The bigger number comes later when you count. 9 is bigger than 4.', 'Санағанда үлкен сан кейін келеді. 9 саны 4-тен үлкен.', 'При счёте большее число стоит позже. 9 больше, чем 4.'],
      '9 > 4', [
        q(0, 'Which is bigger?|8|5|3', 'Қайсысы үлкен?|8|5|3', 'Какое число больше?|8|5|3'),
        q(1, 'Which is smaller?|9|2|6', 'Қайсысы кіші?|9|2|6', 'Какое число меньше?|9|2|6'),
        q(0, '7 is ___ than 3|bigger|smaller|the same', '7 саны 3-тен ___|үлкен|кіші|тең', '7 ___, чем 3|больше|меньше|равно')]),
    lesson('m1-teens', 'Star', ['Numbers to 20', '20-ға дейінгі сандар', 'Числа до 20'], 25, 6,
      ['After 10 come 11, 12, 13… up to 20. A teen number is 10 and some more: 14 is 10 + 4.', '10-нан кейін 11, 12, 13… 20-ға дейін келеді. 14 — бұл 10 және тағы 4.', 'После 10 идут 11, 12, 13… до 20. Число 14 — это 10 и ещё 4.'],
      '10 + 4 = 14', [
        q(1, 'What comes after 14?|13|15|16', 'Он төрттен кейін қандай сан келеді?|13|15|16', 'Какое число идёт после 14?|13|15|16'),
        q(0, '10 + 3 = ?|13|12|30'),
        q(2, 'Which number is the biggest?|12|17|19', 'Қай сан ең үлкен?|12|17|19', 'Какое число самое большое?|12|17|19'),
        q(1, 'What comes before 20?|18|19|21', 'Жиырмадан бұрын қандай сан тұр?|18|19|21', 'Какое число стоит перед 20?|18|19|21')]),
  ]),
  unit('m1-ops', ['Add and subtract', 'Қосу және азайту', 'Сложение и вычитание'], [
    lesson('m1-add', 'Plus', ['Adding', 'Қосу', 'Сложение'], 25, 6,
      ['Adding means putting groups together. 2 apples and 3 apples make 5 apples.', 'Қосу — топтарды біріктіру. 2 алма мен 3 алма — 5 алма.', 'Сложить — значит объединить группы. 2 яблока и 3 яблока — это 5 яблок.'],
      ':apple::apple: + :apple::apple::apple: = 5', [q(1, '2 + 3 = ?|4|5|6'), q(1, '4 + 1 = ?|4|5|6'), q(1, '5 + 5 = ?|9|10|11'), q(1, '3 + 6 = ?|8|9|10')]),
    lesson('m1-sub', 'Minus', ['Subtracting', 'Азайту', 'Вычитание'], 25, 6,
      ['Subtracting means taking some away. 5 take away 2 leaves 3.', 'Азайту — біразын алып тастау. 5-тен 2-ні алсақ, 3 қалады.', 'Вычесть — значит убрать часть. Если из 5 убрать 2, останется 3.'],
      '5 − 2 = 3', [q(1, '5 − 2 = ?|2|3|4'), q(1, '8 − 4 = ?|3|4|5'), q(1, '10 − 7 = ?|2|3|4'), q(0, '9 − 9 = ?|0|1|9')]),
  ]),
  unit('m1-shapes', ['Shapes', 'Фигуралар', 'Фигуры'], [
    lesson('m1-shapes', 'Shapes', ['Shapes', 'Геометриялық фигуралар', 'Фигуры'], 25, 6,
      ['A triangle has 3 sides, a square has 4, and a circle has none.', 'Үшбұрышта 3 қабырға, шаршыда 4, ал шеңберде қабырға жоқ.', 'У треугольника 3 стороны, у квадрата 4, а у круга сторон нет.'],
      ':tri:  :sq:  :circ:', [
        q(0, 'How many sides does a triangle have?|3|4|5', 'Үшбұрышта неше қабырға бар?|3|4|5', 'Сколько сторон у треугольника?|3|4|5'),
        q(1, 'How many sides does a square have?|3|4|5', 'Шаршыда неше қабырға бар?|3|4|5', 'Сколько сторон у квадрата?|3|4|5'),
        q(0, 'Which shape has no corners?|Circle|Square|Triangle', 'Қай фигураның бұрышы жоқ?|Шеңбер|Шаршы|Үшбұрыш', 'У какой фигуры нет углов?|Круг|Квадрат|Треугольник')]),
  ]),
]

const math2: Unit[] = [
  unit('m2-place', ['Place value', 'Разрядтар', 'Разряды'], [
    lesson('m2-tens', 'Hash', ['Tens and ones', 'Ондықтар мен бірліктер', 'Десятки и единицы'], 25, 6,
      ['A two-digit number has tens and ones. 52 is 5 tens and 2 ones.', 'Екі таңбалы санда ондық пен бірлік болады. 52 — 5 ондық және 2 бірлік.', 'В двузначном числе есть десятки и единицы. 52 — это 5 десятков и 2 единицы.'],
      '52 = 50 + 2', [
        q(0, '10 + 20 = ?|30|20|40'),
        q(1, '5 tens and 2 ones make…|25|52|502', '5 ондық пен 2 бірлік...|25|52|502', '5 десятков и 2 единицы — это…|25|52|502'),
        q(2, 'Which number is 3 tens?|3|13|30', '3 ондық қай сан?|3|13|30', 'Какое число — это 3 десятка?|3|13|30')]),
  ]),
  unit('m2-ops', ['Add and subtract to 100', '100-ге дейін қосу және азайту', 'Сложение и вычитание до 100'], [
    lesson('m2-add100', 'Plus', ['Adding to 100', '100-ге дейін қосу', 'Сложение до 100'], 30, 8,
      ['Add the tens first, then the ones. 24 + 15: 20 + 10 = 30, 4 + 5 = 9, so 39.', 'Алдымен ондықтарды, сосын бірліктерді қос. 24 + 15: 20 + 10 = 30, 4 + 5 = 9, жауабы 39.', 'Сначала сложи десятки, потом единицы. 24 + 15: 20 + 10 = 30, 4 + 5 = 9, ответ 39.'],
      '24 + 15 = 39', [q(0, '24 + 15 = ?|39|49|38'), q(1, '36 + 4 = ?|30|40|50'), q(1, '50 − 20 = ?|20|30|70'), q(1, '45 + 45 = ?|80|90|100')]),
    lesson('m2-skip', 'Zap', ['Skip counting', 'Секіртіп санау', 'Счёт через несколько'], 30, 7,
      ['Skip counting jumps by the same number: by 2s it goes 2, 4, 6, 8. By 5s it goes 5, 10, 15.', 'Секіртіп санау — бірдей санмен секіру: 2-мен 2, 4, 6, 8. 5-пен 5, 10, 15.', 'Счёт через одно и то же число: по 2 — 2, 4, 6, 8. По 5 — 5, 10, 15.'],
      '2, 4, 6, 8…', [
        q(1, '2, 4, 6, ?|7|8|9'), q(1, '5, 10, 15, ?|18|20|25'), q(2, '10, 20, 30, ?|35|50|40'), q(0, '2 + 2 + 2 = ?|6|4|8')]),
  ]),
  unit('m2-life', ['Time and money', 'Уақыт және ақша', 'Время и деньги'], [
    lesson('m2-time', 'Clock', ['Time and even numbers', 'Уақыт және жұп сандар', 'Время и чётные числа'], 30, 8,
      ['One hour has 60 minutes. Even numbers can be shared into two equal groups.', 'Бір сағатта 60 минут бар. Жұп сандарды екі тең топқа бөлуге болады.', 'В одном часе 60 минут. Чётные числа можно поделить на две равные группы.'],
      '60 min = 1 h', [
        q(1, 'How many minutes are in one hour?|30|60|100', 'Бір сағатта неше минут бар?|30|60|100', 'Сколько минут в одном часе?|30|60|100'),
        q(2, 'Which number is even?|3|7|8', 'Қай сан жұп?|3|7|8', 'Какое число чётное?|3|7|8'),
        q(1, 'Half of 10 is…|2|5|8', '10-ның жартысы...|2|5|8', 'Половина от 10 — это…|2|5|8')]),
  ]),
]

const sci1: Unit[] = [
  unit('s1-life', ['Living things', 'Тірі табиғат', 'Живая природа'], [
    lesson('s1-living', 'Leaf', ['Living things', 'Тірі организмдер', 'Живые существа'], 20, 5,
      ['Living things grow, need food and water, and can have babies. Rocks and chairs are not alive.', 'Тірі жандар өседі, тамақ пен су қажет етеді және ұрпақ береді. Тас пен орындық тірі емес.', 'Живые существа растут, нуждаются в еде и воде и могут иметь потомство. Камни и стулья не живые.'],
      ':dog:  :sprout:  :bird:', [
        q(1, 'Which one is alive?|Rock|Dog|Chair', 'Қайсысы тірі?|Тас|Ит|Орындық', 'Что из этого живое?|Камень|Собака|Стул'),
        q(0, 'Plants need water and…|Sunlight|Candy|Plastic', 'Өсімдікке су және ___ керек|Күн сәулесі|Кәмпит|Пластик', 'Растениям нужны вода и…|солнечный свет|конфеты|пластик'),
        q(1, 'Which animal has wings?|Fish|Bird|Cow', 'Қай жануардың қанаты бар?|Балық|Құс|Сиыр', 'У какого животного есть крылья?|Рыба|Птица|Корова')]),
    lesson('s1-senses', 'Eye', ['Five senses', 'Бес сезім мүшесі', 'Пять чувств'], 20, 5,
      ['We have five senses: sight, hearing, smell, taste and touch.', 'Бізде бес сезім мүшесі бар: көру, есту, иіс сезу, дәм сезу және сезіну.', 'У нас пять чувств: зрение, слух, обоняние, вкус и осязание.'],
      ':eye:  :ear:  :nose:  :tongue:  :hand:', [
        q(1, 'We smell with our…|Ears|Nose|Hands', 'Біз иісті ___ сезінеміз|құлақпен|мұрынмен|қолмен', 'Мы чувствуем запах…|ушами|носом|руками'),
        q(2, 'Our eyes help us…|Hear|Taste|See', 'Көз бізге ___ көмектеседі|есту|дәм сезу|көру', 'Глаза помогают нам…|слышать|пробовать на вкус|видеть'),
        q(0, 'Which sense uses our ears?|Hearing|Touch|Sight', 'Қай сезім құлаққа байланысты?|Есту|Сезіну|Көру', 'Какое чувство связано с ушами?|Слух|Осязание|Зрение')]),
    lesson('s1-animals', 'Star', ['Animals and food', 'Жануарлар және тамақ', 'Животные и еда'], 25, 6,
      ['Animals eat different food. Cows eat grass, birds eat seeds and lions eat meat.', 'Жануарлар әртүрлі тамақ жейді. Сиыр шөп, құс дән, арыстан ет жейді.', 'Животные едят разную пищу. Коровы едят траву, птицы — зёрна, а львы — мясо.'],
      ':bird: :seed:', [
        q(0, 'Cows eat…|Grass|Meat|Stones', 'Сиыр ___ жейді|шөп|ет|тас', 'Коровы едят…|траву|мясо|камни'),
        q(1, 'Birds like to eat…|Rocks|Seeds|Ice', 'Құстар ___ жегенді жақсы көреді|тас|дән|мұз', 'Птицы любят есть…|камни|зёрна|лёд'),
        q(2, 'Which animal eats meat?|Rabbit|Cow|Lion', 'Қай жануар ет жейді?|Қоян|Сиыр|Арыстан', 'Какое животное ест мясо?|Заяц|Корова|Лев')]),
  ]),
  unit('s1-earth', ['Our world', 'Біздің әлем', 'Наш мир'], [
    lesson('s1-weather', 'CloudRain', ['Weather', 'Ауа райы', 'Погода'], 25, 6,
      ['Rain falls from clouds. The Sun is a star that warms the Earth.', 'Жаңбыр бұлттан жауады. Күн — Жерді жылытатын жұлдыз.', 'Дождь идёт из облаков. Солнце — звезда, которая греет Землю.'],
      ':cloud:  :rain:  :sun:', [
        q(0, 'Rain falls from…|Clouds|Grass|Rocks', 'Жаңбыр ___ жауады|бұлттан|шөптен|тастан', 'Дождь идёт из…|облаков|травы|камней'),
        q(1, 'The Sun is a…|Planet|Star|Moon', 'Күн — бұл ___|планета|жұлдыз|Ай', 'Солнце — это…|планета|звезда|Луна'),
        q(1, 'What do you wear in snow?|Swimsuit|Coat|Sandals', 'Қар жауғанда не киесің?|Купальник|Күрте|Сандал', 'Что надевают, когда идёт снег?|купальник|пальто|сандалии')]),
  ]),
]

const sci2: Unit[] = [
  unit('s2-plants', ['Plants', 'Өсімдіктер', 'Растения'], [
    lesson('s2-plants', 'Sprout', ['Plant life', 'Өсімдік өмірі', 'Жизнь растений'], 25, 6,
      ['A plant grows from a seed. Roots drink water and leaves use sunlight to make food.', 'Өсімдік тұқымнан өседі. Тамыр су сіңіреді, жапырақ күн сәулесімен тағам жасайды.', 'Растение вырастает из семечка. Корни впитывают воду, а листья используют свет, чтобы делать пищу.'],
      ':seed: → :sprout: → :tree:', [
        q(0, 'A plant starts as a…|Seed|Rock|Egg', 'Өсімдік ___ болып басталады|тұқым|тас|жұмыртқа', 'Растение начинается с…|семечка|камня|яйца'),
        q(1, 'Roots take in…|Music|Water|Light', 'Тамыр ___ сіңіреді|музыканы|суды|жарықты', 'Корни впитывают…|музыку|воду|свет'),
        q(0, 'Leaves make food using…|Sunlight|Sand|Wind', 'Жапырақ тағамды ___ арқылы жасайды|күн сәулесі|құм|жел', 'Листья делают пищу с помощью…|солнечного света|песка|ветра')]),
  ]),
  unit('s2-matter', ['Matter', 'Зат', 'Вещество'], [
    lesson('s2-states', 'Droplets', ['States of matter', 'Заттың күйлері', 'Состояния вещества'], 30, 7,
      ['Matter can be solid, liquid or gas. Ice melts into water, and water boils into steam.', 'Зат қатты, сұйық немесе газ күйінде болады. Мұз еріп суға, су қайнап буға айналады.', 'Вещество бывает твёрдым, жидким или газообразным. Лёд тает и становится водой, вода кипит и превращается в пар.'],
      ':ice: → :drop: → :steam:', [
        q(0, 'Ice is a…|Solid|Liquid|Gas', 'Мұз — бұл ___|қатты зат|сұйықтық|газ', 'Лёд — это…|твёрдое тело|жидкость|газ'),
        q(1, 'Water is a…|Solid|Liquid|Gas', 'Су — бұл ___|қатты зат|сұйықтық|газ', 'Вода — это…|твёрдое тело|жидкость|газ'),
        q(2, 'Steam is a…|Solid|Liquid|Gas', 'Бу — бұл ___|қатты зат|сұйықтық|газ', 'Пар — это…|твёрдое тело|жидкость|газ')]),
  ]),
  unit('s2-habitats', ['Habitats', 'Мекендеу ортасы', 'Среда обитания'], [
    lesson('s2-habitats', 'Mountain', ['Where animals live', 'Жануарлар қайда тұрады', 'Где живут животные'], 30, 7,
      ['A habitat is where an animal lives. Camels live in deserts and polar bears in the Arctic.', 'Мекен — жануар тұратын орта. Түйелер шөлде, ақ аюлар Арктикада тұрады.', 'Среда обитания — место, где живёт животное. Верблюды живут в пустынях, а белые медведи — в Арктике.'],
      ':desert:   :snow:', [
        q(1, 'Camels live in the…|Ocean|Desert|Sky', 'Түйелер ___ тұрады|мұхитта|шөлде|аспанда', 'Верблюды живут в…|океане|пустыне|небе'),
        q(0, 'Fish live in…|Water|Trees|Sand', 'Балықтар ___ тіршілік етеді|суда|ағашта|құмда', 'Рыбы живут в…|воде|деревьях|песке'),
        q(1, 'Polar bears live in the…|Jungle|Arctic|Desert', 'Ақ аюлар ___ тұрады|джунглиде|Арктикада|шөлде', 'Белые медведи живут в…|джунглях|Арктике|пустыне')]),
  ]),
  unit('s2-body', ['Our body', 'Біздің денеміз', 'Наше тело'], [
    lesson('s2-body', 'Heart', ['Our body', 'Біздің денеміз', 'Наше тело'], 30, 7,
      ['Your heart pumps blood. Your bones hold you up, and your brain is the boss of your body.', 'Жүрек қанды айдайды. Сүйектер денені ұстап тұрады, ал ми — дененің басшысы.', 'Сердце гоняет кровь. Кости держат тело, а мозг — главный в организме.'],
      ':heart:', [
        q(1, 'What pumps blood?|Brain|Heart|Bone', 'Қанды не айдайды?|Ми|Жүрек|Сүйек', 'Что гоняет кровь по телу?|мозг|сердце|кость'),
        q(2, 'What holds your body up?|Skin|Hair|Bones', 'Денені не ұстап тұрады?|Тері|Шаш|Сүйектер', 'Что держит наше тело?|кожа|волосы|кости'),
        q(0, 'What is the boss of your body?|Brain|Nose|Toe', 'Дененің басшысы қайсы?|Ми|Мұрын|Башпай', 'Что главное в нашем теле?|мозг|нос|палец')]),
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
