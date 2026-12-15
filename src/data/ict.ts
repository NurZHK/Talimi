// ICT / Computer Science, Grades 1–11.
import type { Unit } from './content'
import { lesson, unit, q, CORE } from './helpers'

const I = (id: string, icon: string, title: [string, string, string], learn: [string, string, string], visual: string, quiz: ReturnType<typeof q>[], xp = 35) =>
  lesson(id, icon, title, xp, 7, learn, visual, quiz)
const u = (g: number, l: ReturnType<typeof I>[]) => [unit(`ict-g${g}`, CORE, l)]

export const ictUnits: Record<number, Unit[]> = {
  1: u(1, [
    I('i1-parts', 'Cpu', ['Parts of a computer', 'Компьютер бөліктері', 'Части компьютера'], ['A computer has a screen (monitor), a keyboard for typing and a mouse for pointing.', 'Компьютерде экран (монитор), теру үшін пернетақта және меңзеу үшін тінтуір бар.', 'У компьютера есть экран (монитор), клавиатура для набора и мышь для указания.'], 'Monitor · Keyboard · Mouse', [
      q(1, 'Which device do we type with?|Monitor|Keyboard|Speaker', 'Қай құрылғымен мәтін жазамыз?|Монитор|Пернетақта|Динамик', 'Чем мы печатаем?|Монитор|Клавиатура|Колонка'),
      q(0, 'We see pictures on the…|monitor|mouse|keyboard', 'Суретті ___ көреміз|мониторда|тінтуірде|пернетақтада', 'Картинки мы видим на…|мониторе|мыши|клавиатуре'),
      q(2, 'We point and click with the…|screen|speaker|mouse', 'Меңзеп басу үшін ___ қолданамыз|экранды|динамикті|тінтуірді', 'Указывать и нажимать мы можем…|экраном|колонкой|мышью')]),
    I('i1-safe', 'Shield', ['Using a computer safely', 'Компьютерді қауіпсіз пайдалану', 'Безопасная работа за компьютером'], ['Sit straight, take breaks, and ask a grown-up if you see something strange.', 'Тік отыр, үзіліс жаса және біртүрлі нәрсе көрсең, үлкендерге айт.', 'Сиди прямо, делай перерывы и, если увидишь что-то странное, скажи взрослым.'], 'Break every 20 min', [
      q(0, 'If something online scares you, you should…|tell a grown-up|keep it secret|click more', 'Интернетте бір нәрседен қорықсаң...|үлкендерге айтасың|құпия ұстайсың|көбірек басасың', 'Если в интернете что-то пугает, нужно…|сказать взрослым|скрыть|нажимать дальше'),
      q(0, 'It is good to rest your eyes…|every 20 minutes|never|only at night', 'Көзге демалыс беру керек...|әр 20 минут сайын|ешқашан|тек түнде', 'Глазам нужно отдыхать…|каждые 20 минут|никогда|только ночью'),
      q(0, 'A good sitting position is…|straight|lying down|on one leg', 'Дұрыс отыру...|тік отыру|жатып алу|бір аяқпен тұру', 'Правильная осанка за компьютером —…|прямая спина|лёжа|на одной ноге')]),
  ]),
  2: u(2, [
    I('i2-files', 'Folder', ['Files and folders', 'Файлдар мен қапшықтар', 'Файлы и папки'], ['A file holds your work. A folder keeps files organized, like a drawer.', 'Файл жұмысыңды сақтайды. Қапшық файлдарды реттеп ұстайды, ол — жәшік сияқты.', 'Файл хранит твою работу. Папка упорядочивает файлы, как ящик.'], 'Folder → File', [
      q(0, 'A place that holds files is a…|folder|mouse|screen', 'Файлдарды сақтайтын орын — бұл...|қапшық|тінтуір|экран', 'Место, где хранятся файлы, — это…|папка|мышь|экран'),
      q(1, 'A drawing you save is a…|folder|file|keyboard', 'Сақтаған суретің — бұл...|қапшық|файл|пернетақта', 'Сохранённый рисунок — это…|папка|файл|клавиатура'),
      q(0, 'To keep school work tidy, make a…|folder|noise|copy of the sun', 'Оқу жұмыстарын реттеу үшін ___ жасаймыз|қапшық|шу|күннің көшірмесін', 'Чтобы учебные файлы были в порядке, создай…|папку|шум|копию солнца')]),
    I('i2-pass', 'Shield', ['Passwords', 'Құпиясөздер', 'Пароли'], ['A good password is long and secret. Never share it, except with a parent.', 'Жақсы құпиясөз ұзын әрі құпия болады. Оны тек ата-анаңнан басқа ешкімге айтпа.', 'Хороший пароль длинный и секретный. Не делись им, кроме родителей.'], '••••••••', [
      q(0, 'A password should be…|secret|shouted|written on the door', 'Құпиясөз...|құпия болуы керек|айқайлап айтылады|есікке жазылады', 'Пароль должен быть…|секретным|громким|написанным на двери'),
      q(1, 'Which password is stronger?|1234|Blue!Fox27|abc', 'Қай құпиясөз күштірек?|1234|Blue!Fox27|abc', 'Какой пароль надёжнее?|1234|Blue!Fox27|abc'),
      q(0, 'You may tell your password to…|a parent|a stranger|everyone', 'Құпиясөзді ___ айтуға болады|ата-анаңа|бейтаныс адамға|бәріне', 'Пароль можно сказать…|родителю|незнакомцу|всем')]),
  ]),
  3: u(3, [
    I('i3-type', 'Keyboard', ['Typing and text', 'Теру және мәтін', 'Набор текста'], ['Use all your fingers. Press Shift for capital letters and Enter for a new line.', 'Барлық саусақпен теру керек. Бас әріп үшін Shift, жаңа жол үшін Enter басамыз.', 'Печатай всеми пальцами. Shift — для заглавных букв, Enter — для новой строки.'], 'Shift + a = A', [
      q(1, 'Which key makes a capital letter?|Enter|Shift|Space', 'Бас әріп жасайтын перне?|Enter|Shift|Space', 'Какая клавиша делает заглавную букву?|Enter|Shift|Пробел'),
      q(0, 'Enter starts a…|new line|new planet|new mouse', 'Enter ___ бастайды|жаңа жолды|жаңа планетаны|жаңа тінтуірді', 'Enter начинает…|новую строку|новую планету|новую мышь'),
      q(0, 'The long key makes a…|space|number|picture', 'Ұзын перне ___ жасайды|бос орын|сан|сурет', 'Длинная клавиша делает…|пробел|число|рисунок')]),
    I('i3-web', 'Wifi', ['The Internet and browsers', 'Интернет және браузер', 'Интернет и браузеры'], ['A browser (Chrome, Safari…) opens websites. A search engine helps you find information.', 'Браузер (Chrome, Safari…) сайттарды ашады. Іздеу жүйесі ақпарат табуға көмектеседі.', 'Браузер (Chrome, Safari…) открывает сайты. Поисковик помогает находить информацию.'], 'www.', [
      q(0, 'Chrome and Safari are…|browsers|games|keyboards', 'Chrome және Safari — бұл...|браузерлер|ойындар|пернетақталар', 'Chrome и Safari — это…|браузеры|игры|клавиатуры'),
      q(0, 'To find information we use a…|search engine|calculator|printer', 'Ақпарат табу үшін ___ қолданамыз|іздеу жүйесін|калькуляторды|принтерді', 'Чтобы найти информацию, мы используем…|поисковик|калькулятор|принтер'),
      q(0, 'A website address starts with…|https://|2 + 2|hello@', 'Сайт мекенжайы ___ басталады|https://|2 + 2|hello@', 'Адрес сайта начинается с…|https://|2 + 2|hello@')]),
  ]),
  4: u(4, [
    I('i4-algo', 'Puzzle', ['Algorithms', 'Алгоритмдер', 'Алгоритмы'], ['An algorithm is a list of steps in the right order, like a recipe.', 'Алгоритм — қадамдардың дұрыс реттелген тізімі, рецепт сияқты.', 'Алгоритм — это список шагов в правильном порядке, как рецепт.'], '1 → 2 → 3', [
      q(0, 'An algorithm is…|steps in order|a computer virus|a keyboard', 'Алгоритм — бұл...|реттелген қадамдар|компьютер вирусы|пернетақта', 'Алгоритм — это…|шаги по порядку|компьютерный вирус|клавиатура'),
      q(1, 'To make tea: boil water, then…|drink|pour it on the tea|sleep', 'Шай жасау: су қайнату, сосын...|ішу|шайға құю|ұйықтау', 'Чтобы заварить чай: вскипятить воду, затем…|выпить|залить чай|поспать'),
      q(0, 'If steps are in the wrong order, the result is…|wrong|always right|invisible', 'Қадамдар қате ретпен болса, нәтиже...|қате|әрдайым дұрыс|көрінбейді', 'Если шаги в неправильном порядке, результат…|неверный|всегда верный|невидимый')]),
    I('i4-slides', 'Presentation', ['Presentations', 'Презентациялар', 'Презентации'], ['A slide shows one idea. Use short text and a clear picture.', 'Слайд бір ойды көрсетеді. Қысқа мәтін мен анық сурет қолдан.', 'Слайд показывает одну идею. Используй короткий текст и чёткую картинку.'], 'Title · Picture · Text', [
      q(0, 'One slide should show…|one main idea|ten paragraphs|nothing', 'Бір слайд ___ көрсетуі керек|бір басты ойды|он абзацты|ештеңені', 'Один слайд должен показывать…|одну главную идею|десять абзацев|ничего'),
      q(0, 'Good slide text is…|short|very long|invisible', 'Жақсы слайд мәтіні...|қысқа|өте ұзын|көрінбейтін', 'Хороший текст на слайде…|короткий|очень длинный|невидимый'),
      q(0, 'Pictures help to…|explain the idea|hide the text|slow the computer', 'Суреттер ___ көмектеседі|ойды түсіндіруге|мәтінді жасыруға|компьютерді баяулатуға', 'Картинки помогают…|объяснить идею|спрятать текст|замедлить компьютер')]),
  ]),
  5: u(5, [
    I('i5-code', 'Code', ['Loops and conditions', 'Циклдар мен шарттар', 'Циклы и условия'], ['A loop repeats steps. A condition (if…) chooses what to do. Scratch uses blocks for both.', 'Цикл қадамдарды қайталайды. Шарт (егер…) не істеуді таңдайды. Scratch-та екеуі де блок түрінде.', 'Цикл повторяет шаги. Условие (если…) выбирает, что делать. В Scratch для обоих есть блоки.'], 'repeat 10 · if … then', [
      q(0, 'A loop is used to…|repeat steps|turn off the PC|delete files', 'Цикл ___ үшін қолданылады|қадамдарды қайталау|ПК өшіру|файлдарды жою', 'Цикл нужен, чтобы…|повторять шаги|выключить ПК|удалять файлы'),
      q(0, '“If it rains, take an umbrella” is a…|condition|loop|file', '«Жаңбыр жауса, қолшатыр ал» — бұл...|шарт|цикл|файл', '«Если идёт дождь, возьми зонт» — это…|условие|цикл|файл'),
      q(0, 'Scratch is a…|block-based language|web browser|printer', 'Scratch — бұл...|блоктық бағдарламалау тілі|браузер|принтер', 'Scratch — это…|блочный язык программирования|браузер|принтер')]),
    I('i5-sheet', 'Table', ['Spreadsheets', 'Электрондық кестелер', 'Электронные таблицы'], ['A spreadsheet has cells like A1 or B3. Formulas such as =SUM(A1:A3) calculate for you.', 'Кестеде A1, B3 сияқты ұяшықтар болады. =SUM(A1:A3) сияқты формулалар есептеп береді.', 'В таблице есть ячейки вроде A1 или B3. Формулы вроде =SUM(A1:A3) считают за тебя.'], '=SUM(A1:A3)', [
      q(0, 'Cell B3 is in column…|B|3|A', 'B3 ұяшығы ___ бағанында|B|3|A', 'Ячейка B3 находится в столбце…|B|3|A'),
      q(0, '=SUM(A1:A3) adds…|three cells|only A1|nothing', '=SUM(A1:A3) ___ қосады|үш ұяшықты|тек A1-ді|ештеңе', '=SUM(A1:A3) складывает…|три ячейки|только A1|ничего'),
      q(0, 'A formula starts with…|=|#|?', 'Формула ___ белгісінен басталады|=|#|?', 'Формула начинается с…|=|#|?')]),
  ]),
  6: u(6, [
    I('i6-bin', 'Binary', ['Binary numbers', 'Екілік сандар', 'Двоичные числа'], ['Computers use only 0 and 1. Binary 101 means 4 + 0 + 1 = 5.', 'Компьютер тек 0 мен 1 қолданады. Екілік 101 = 4 + 0 + 1 = 5.', 'Компьютеры используют только 0 и 1. Двоичное 101 = 4 + 0 + 1 = 5.'], '101₂ = 5', [
      q(0, 'Binary uses the digits…|0 and 1|1 to 9|A and B', 'Екілік жүйе ___ цифрларын қолданады|0 және 1|1-ден 9-ға дейін|A және B', 'Двоичная система использует цифры…|0 и 1|от 1 до 9|A и B'),
      q(0, 'Binary 10 equals…|2|10|1', 'Екілік 10 дегеніміз...|2|10|1', 'Двоичное 10 равно…|2|10|1'),
      q(0, 'Binary 111 equals…|7|3|111', 'Екілік 111 дегеніміз...|7|3|111', 'Двоичное 111 равно…|7|3|111')]),
    I('i6-cit', 'Shield', ['Digital citizenship', 'Цифрлық азаматтық', 'Цифровая гражданственность'], ['Be kind online, protect private information and check if a source is trustworthy.', 'Желіде мейірімді бол, жеке ақпаратты қорға және дереккөздің сенімділігін тексер.', 'Будь добрым в сети, береги личные данные и проверяй надёжность источников.'], 'Think before you post', [
      q(0, 'Private information includes your…|home address|favorite color|opinion of pizza', 'Жеке ақпаратқа ___ жатады|үй мекенжайың|сүйікті түсің|пицца туралы пікірің', 'К личной информации относится…|домашний адрес|любимый цвет|мнение о пицце'),
      q(0, 'Before sharing news, you should…|check the source|share fast|ignore it', 'Жаңалықты бөлісер алдында...|дереккөзді тексеру керек|тез бөлісу керек|елемеу керек', 'Прежде чем делиться новостью, нужно…|проверить источник|быстро переслать|проигнорировать'),
      q(0, 'Online, you should treat others…|kindly|rudely|as strangers only', 'Желіде басқаларға...|мейірімді болу керек|дөрекі болу керек|тек бөтен ретінде қарау керек', 'В сети к другим нужно относиться…|доброжелательно|грубо|только как к чужим')]),
  ]),
  7: u(7, [
    I('i7-var', 'Code', ['Variables and data types', 'Айнымалылар және деректер түрлері', 'Переменные и типы данных'], ['A variable is a named box that stores a value. Types: number, text (string), true/false.', 'Айнымалы — мәнді сақтайтын аты бар жәшік. Түрлері: сан, мәтін (жол), true/false.', 'Переменная — именованная коробка со значением. Типы: число, текст (строка), true/false.'], 'age = 12', [
      q(0, 'A variable is…|a named storage box|a mouse|a monitor', 'Айнымалы — бұл...|аты бар сақтау орны|тінтуір|монитор', 'Переменная — это…|именованное хранилище|мышь|монитор'),
      q(0, '"Hello" is a…|string|number|boolean', '"Hello" — бұл...|жол (мәтін)|сан|логикалық мән', '"Hello" — это…|строка|число|логическое значение'),
      q(0, 'True or False is a…|boolean|string|file', 'True немесе False — бұл...|логикалық түр|жол|файл', 'True или False — это…|логический тип|строка|файл')]),
    I('i7-net', 'Network', ['Networks', 'Желілер', 'Компьютерные сети'], ['Devices connect through a router. Each device has an IP address, like a house number.', 'Құрылғылар роутер арқылы қосылады. Әр құрылғының IP-мекенжайы бар, ол үй нөмірі сияқты.', 'Устройства подключаются через роутер. У каждого есть IP-адрес, как номер дома.'], 'Router ⇄ Devices', [
      q(0, 'A router…|connects devices|prints paper|plays music', 'Роутер...|құрылғыларды қосады|қағазға басады|музыка ойнатады', 'Роутер…|соединяет устройства|печатает|играет музыку'),
      q(0, 'An IP address identifies a…|device on a network|keyboard key|email password', 'IP-мекенжай желідегі ___ анықтайды|құрылғыны|перненi|пошта құпиясөзін', 'IP-адрес определяет…|устройство в сети|клавишу|пароль почты'),
      q(0, 'Wi-Fi is a…|wireless connection|cable|mouse', 'Wi-Fi — бұл...|сымсыз байланыс|кабель|тінтуір', 'Wi-Fi — это…|беспроводное соединение|кабель|мышь')]),
  ]),
  8: u(8, [
    I('i8-py', 'Code', ['Python basics', 'Python негіздері', 'Основы Python'], ['print("Hi") shows text. A for-loop repeats: for i in range(3) runs three times.', 'print("Hi") мәтінді шығарады. for i in range(3) үш рет қайталайды.', 'print("Hi") выводит текст. for i in range(3) выполнится три раза.'], 'print("Hi")', [
      q(0, 'print("Hi") will…|show Hi|delete Hi|compute Hi', 'print("Hi") ___|Hi мәтінін шығарады|Hi мәтінін жояды|Hi мәнін есептейді', 'print("Hi") …|выведет Hi|удалит Hi|вычислит Hi'),
      q(0, 'for i in range(3) repeats…|3 times|2 times|forever', 'for i in range(3) ___ қайталайды|3 рет|2 рет|шексіз', 'for i in range(3) повторит…|3 раза|2 раза|бесконечно'),
      q(0, 'In Python, 7 // 2 equals…|3|3.5|4', 'Python-да 7 // 2 = ?|3|3.5|4', 'В Python 7 // 2 равно…|3|3.5|4')], 40),
    I('i8-db', 'Database', ['Databases', 'Деректер қорлары', 'Базы данных'], ['A database stores data in tables with rows and columns. SQL asks it questions.', 'Деректер қоры мәліметтерді жол және бағандары бар кестелерде сақтайды. SQL оған сұрақ қояды.', 'База данных хранит данные в таблицах со строками и столбцами. SQL задаёт ей вопросы.'], 'SELECT * FROM students', [
      q(0, 'A table row is also called a…|record|folder|cable', 'Кестенің жолын ___ деп те атайды|жазба|қапшық|кабель', 'Строку таблицы ещё называют…|запись|папка|кабель'),
      q(0, 'SQL is used to…|query databases|draw pictures|print posters', 'SQL ___ үшін қолданылады|деректер қорына сұраныс жіберу|сурет салу|плакат басу', 'SQL нужен, чтобы…|делать запросы к базам|рисовать|печатать плакаты'),
      q(0, 'A column holds one kind of…|field (data)|mouse|power', 'Баған бір түрлі ___ сақтайды|өрісті (деректі)|тінтуірді|қуатты', 'Столбец хранит один вид…|поля (данных)|мыши|питания')], 40),
  ]),
  9: u(9, [
    I('i9-bool', 'Binary', ['Boolean logic', 'Логикалық амалдар', 'Булева логика'], ['AND is true only if both are true. OR is true if at least one is true. NOT flips the value.', 'AND екеуі де шын болса ғана шын. OR кемінде біреуі шын болса шын. NOT мәнді кері айналдырады.', 'AND истинно, только если оба истинны. OR — если хотя бы одно истинно. NOT меняет значение.'], 'true AND false = false', [
      q(0, 'true AND false =|false|true|maybe', 'true AND false =|false|true|мүмкін', 'true AND false =|false|true|возможно'),
      q(0, 'true OR false =|true|false|error', 'true OR false =|true|false|қате', 'true OR false =|true|false|ошибка'),
      q(0, 'NOT true =|false|true|1', 'NOT true =|false|true|1', 'NOT true =|false|true|1')], 45),
    I('i9-html', 'Code', ['HTML and the web', 'HTML және веб', 'HTML и веб'], ['HTML describes a page with tags: <h1> is a heading and <p> is a paragraph.', 'HTML беттің құрылымын тегтермен сипаттайды: <h1> — тақырып, <p> — абзац.', 'HTML описывает страницу тегами: <h1> — заголовок, <p> — абзац.'], '<h1>Hello</h1>', [
      q(0, '<p> creates a…|paragraph|picture|heading', '<p> ___ жасайды|абзацты|суретті|тақырыпты', '<p> создаёт…|абзац|картинку|заголовок'),
      q(0, '<h1> is the…|biggest heading|footer|image', '<h1> — бұл...|ең үлкен тақырып|төменгі колонтитул|сурет', '<h1> — это…|самый большой заголовок|подвал|изображение'),
      q(0, 'CSS is used for…|styling pages|sending email|storing files', 'CSS ___ үшін қолданылады|беттерді безендіру|пошта жіберу|файлдарды сақтау', 'CSS нужен для…|оформления страниц|отправки почты|хранения файлов')], 45),
  ]),
  10: u(10, [
    I('i10-sort', 'Puzzle', ['Algorithms and sorting', 'Алгоритмдер және сұрыптау', 'Алгоритмы и сортировка'], ['Sorting puts data in order. Binary search finds an item fast in a sorted list by halving it.', 'Сұрыптау деректерді ретке келтіреді. Екілік іздеу сұрыпталған тізімді екіге бөліп тез табады.', 'Сортировка упорядочивает данные. Бинарный поиск быстро находит элемент в отсортированном списке, деля его пополам.'], '1 3 5 7 9 11', [
      q(0, 'Binary search needs a list that is…|sorted|empty|colorful', 'Екілік іздеуге ___ тізім керек|сұрыпталған|бос|түрлі-түсті', 'Бинарному поиску нужен список…|отсортированный|пустой|цветной'),
      q(0, 'Binary search each step…|halves the list|doubles the list|deletes it', 'Екілік іздеу әр қадамда тізімді...|екіге бөледі|екі еселейді|жояды', 'Бинарный поиск на каждом шаге…|делит список пополам|удваивает список|удаляет его'),
      q(0, 'Searching 1000 sorted items by halving takes about…|10 steps|500 steps|1000 steps', 'Сұрыпталған 1000 элементті екіге бөліп іздеу шамамен...|10 қадам|500 қадам|1000 қадам', 'Поиск среди 1000 отсортированных элементов делением пополам — около…|10 шагов|500 шагов|1000 шагов')], 50),
    I('i10-sec', 'Shield', ['Cybersecurity', 'Киберқауіпсіздік', 'Кибербезопасность'], ['Phishing tricks you into giving secrets. Use strong passwords, 2-step login and updates.', 'Фишинг сені құпияны беруге алдайды. Күшті құпиясөз, екі сатылы кіру және жаңартулар қолдан.', 'Фишинг обманом вынуждает выдать секреты. Используй надёжные пароли, двухфакторную защиту и обновления.'], '2-step login', [
      q(0, 'Phishing is…|a trick to steal information|a fish game|a keyboard shortcut', 'Фишинг — бұл...|ақпаратты ұрлау айласы|балық ойыны|пернелер тіркесімі', 'Фишинг — это…|обман для кражи данных|игра про рыб|сочетание клавиш'),
      q(0, 'Two-step login adds…|an extra check|more ads|a faster mouse', 'Екі сатылы кіру ___ қосады|қосымша тексеру|көбірек жарнама|жылдамырақ тінтуір', 'Двухфакторный вход добавляет…|дополнительную проверку|больше рекламы|быструю мышь'),
      q(0, 'An unexpected link asking for your password is…|suspicious|always safe|a gift', 'Құпиясөзіңді сұрайтын күтпеген сілтеме...|күдікті|әрдайым қауіпсіз|сыйлық', 'Неожиданная ссылка с просьбой ввести пароль…|подозрительна|всегда безопасна|подарок')], 50),
  ]),
  11: u(11, [
    I('i11-oop', 'Code', ['Data structures and OOP', 'Деректер құрылымы және ООП', 'Структуры данных и ООП'], ['A list keeps items in order. A class is a blueprint for objects with data and methods.', 'Тізім элементтерді ретімен сақтайды. Класс — деректері мен әдістері бар объектілердің сызбасы.', 'Список хранит элементы по порядку. Класс — чертёж объектов с данными и методами.'], 'class Student', [
      q(0, 'A class is a…|blueprint for objects|type of cable|web browser', 'Класс — бұл...|объектілердің сызбасы|кабель түрі|браузер', 'Класс — это…|чертёж объектов|вид кабеля|браузер'),
      q(0, 'A stack works as…|last in, first out|first in, first out|random', 'Стек ___ принципімен жұмыс істейді|соңғы кірген — бірінші шығады|бірінші кірген — бірінші шығады|кездейсоқ', 'Стек работает по принципу…|последним пришёл — первым ушёл|первым пришёл — первым ушёл|случайно'),
      q(0, 'A queue works as…|first in, first out|last in, first out|backwards', 'Кезек ___ принципімен жұмыс істейді|бірінші кірген — бірінші шығады|соңғы кірген — бірінші шығады|кері', 'Очередь работает по принципу…|первым пришёл — первым ушёл|последним пришёл — первым ушёл|наоборот')], 55),
    I('i11-ai', 'Brain', ['AI and machine learning', 'ЖИ және машиналық оқыту', 'ИИ и машинное обучение'], ['Machine learning finds patterns in data instead of following fixed rules. Good data means better AI.', 'Машиналық оқыту қатаң ережелердің орнына деректерден заңдылық табады. Дерек жақсы болса, ЖИ де жақсы.', 'Машинное обучение находит закономерности в данных вместо жёстких правил. Хорошие данные — лучший ИИ.'], 'data → model → prediction', [
      q(0, 'Machine learning learns from…|data|magic|electricity bills', 'Машиналық оқыту ___ үйренеді|деректерден|сиқырдан|электр шоттарынан', 'Машинное обучение учится на…|данных|магии|счетах за свет'),
      q(0, 'Biased training data can lead to…|unfair results|faster internet|new keyboards', 'Бейтарап емес оқыту деректері ___ әкелуі мүмкін|әділетсіз нәтижеге|жылдам интернетке|жаңа пернетақтаға', 'Предвзятые обучающие данные могут привести к…|несправедливым результатам|быстрому интернету|новым клавиатурам'),
      q(0, 'A trained model makes…|predictions|cables|screens', 'Оқытылған модель ___ жасайды|болжамдар|кабельдер|экрандар', 'Обученная модель делает…|предсказания|кабели|экраны')], 55),
  ]),
}
