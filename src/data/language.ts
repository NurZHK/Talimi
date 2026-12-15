// Language: English, Grades 1–11. Early grades use words you translate; later grades practise grammar.
import type { Unit } from './content'
import { lesson, unit, q, CORE } from './helpers'

const E = (id: string, icon: string, title: [string, string, string], learn: [string, string, string], visual: string, quiz: ReturnType<typeof q>[], xp = 35) =>
  lesson(id, icon, title, xp, 7, learn, visual, quiz)
const u = (g: number, l: ReturnType<typeof E>[]) => [unit(`lang-g${g}`, CORE, l)]

export const languageUnits: Record<number, Unit[]> = {
  1: u(1, [
    E('l1-animals', 'Languages', ['Animals and colors', 'Жануарлар мен түстер', 'Животные и цвета'], ['cat = мысық, dog = ит, red = қызыл, blue = көк.', 'cat = мысық, dog = ит, red = қызыл, blue = көк.', 'cat = кошка, dog = собака, red = красный, blue = синий.'], ':dog:  cat  red  blue', [
      q(0, 'Which word means “dog”?|dog|cat|bird', '«Ит» сөзі ағылшынша қалай?|dog|cat|bird', '«Собака» по-английски?|dog|cat|bird'),
      q(1, 'Which word means “blue”?|red|blue|green', '«Көк» ағылшынша қалай?|red|blue|green', '«Синий» по-английски?|red|blue|green'),
      q(0, 'What is this? :bird:|bird|fish|cow', 'Бұл не? :bird:|bird|fish|cow', 'Что это? :bird:|bird|fish|cow')]),
    E('l1-hello', 'MessageSquare', ['Hello and numbers', 'Сәлемдесу және сандар', 'Приветствия и числа'], ['hello, goodbye, thank you. one, two, three.', 'hello — сәлем, goodbye — сау бол, thank you — рахмет. one, two, three.', 'hello — привет, goodbye — пока, thank you — спасибо. one, two, three.'], 'Hello! One, two, three', [
      q(0, 'How do you say “сәлем”?|Hello|Goodbye|Sorry', '«Сәлем» ағылшынша қалай?|Hello|Goodbye|Sorry', 'Как сказать «привет»?|Hello|Goodbye|Sorry'),
      q(1, '“Two” is the number…|1|2|3', '«Two» — бұл сан...|1|2|3', '«Two» — это число…|1|2|3'),
      q(0, 'You say it after a gift.|Thank you|Goodbye|Sorry', 'Сыйлық алған соң айтылады.|Thank you|Goodbye|Sorry', 'Это говорят после подарка.|Thank you|Goodbye|Sorry')]),
  ]),
  2: u(2, [
    E('l2-family', 'Languages', ['Family and school', 'Отбасы және мектеп', 'Семья и школа'], ['mother, father, sister, brother. book, pen, teacher.', 'mother — ана, father — әке, sister — апа/сіңлі, brother — аға/іні. book — кітап.', 'mother — мама, father — папа, sister — сестра, brother — брат. book — книга.'], 'mother  father  book  pen', [
      q(0, 'Which word means “әке”?|father|mother|sister', '«Әке» ағылшынша қалай?|father|mother|sister', '«Папа» по-английски?|father|mother|sister'),
      q(0, 'We read a…|book|pen|bag', 'Біз ___ оқимыз|book|pen|bag', 'Мы читаем…|book|pen|bag'),
      q(0, 'A person who teaches is a…|teacher|doctor|driver', 'Сабақ беретін адам —|teacher|doctor|driver', 'Тот, кто учит, —|teacher|doctor|driver')]),
    E('l2-sent', 'MessageSquare', ['Simple sentences', 'Қарапайым сөйлемдер', 'Простые предложения'], ['I am, you are, he is. “I am a boy.”', 'I am, you are, he is. “I am a boy.”', 'I am, you are, he is. “I am a boy.”'], 'I am · You are · He is', [
      q(0, 'I ___ a boy.|am|is|are', 'I ___ a boy.|am|is|are', 'I ___ a boy.|am|is|are'),
      q(0, 'She ___ my friend.|is|am|are', 'She ___ my friend.|is|am|are', 'She ___ my friend.|is|am|are'),
      q(0, 'They ___ happy.|are|is|am', 'They ___ happy.|are|is|am', 'They ___ happy.|are|is|am')]),
  ]),
  3: u(3, [
    E('l3-have', 'BookText', ['To be and to have', 'To be және to have', 'To be и to have'], ['I have, she has. “She has a cat.”', 'I have, she has. “She has a cat.”', 'I have, she has. «She has a cat.»'], 'I have · She has', [
      q(0, 'She ___ a cat.|has|have|having', 'She ___ a cat.|has|have|having', 'She ___ a cat.|has|have|having'),
      q(0, 'We ___ two books.|have|has|is', 'We ___ two books.|have|has|is', 'We ___ two books.|have|has|is'),
      q(0, 'He ___ ten years old.|is|are|have', 'He ___ ten years old.|is|are|have', 'He ___ ten years old.|is|are|have')]),
    E('l3-plural', 'BookText', ['Plurals', 'Көптік жалғау', 'Множественное число'], ['Add -s: cat → cats. Some words change: child → children, man → men.', '-s қос: cat → cats. Кейбір сөздер өзгереді: child → children, man → men.', 'Добавь -s: cat → cats. Некоторые слова меняются: child → children, man → men.'], 'cat → cats', [
      q(0, 'Plural of “child”|children|childs|childen', '“child” сөзінің көпше түрі|children|childs|childen', 'Множественное число от “child”|children|childs|childen'),
      q(0, 'Plural of “book”|books|bookes|bookies', '“book” сөзінің көпше түрі|books|bookes|bookies', 'Множественное число от “book”|books|bookes|bookies'),
      q(0, 'Plural of “man”|men|mans|manes', '“man” сөзінің көпше түрі|men|mans|manes', 'Множественное число от “man”|men|mans|manes')]),
  ]),
  4: u(4, [
    E('l4-pres', 'BookText', ['Present simple', 'Present Simple', 'Present Simple'], ['For habits: I play, she plays (add -s for he/she/it).', 'Әдеттерге: I play, she plays (he/she/it үшін -s қосылады).', 'Для привычек: I play, she plays (для he/she/it добавляем -s).'], 'She plays', [
      q(0, 'She ___ to school every day.|goes|go|going', 'She ___ to school every day.|goes|go|going', 'She ___ to school every day.|goes|go|going'),
      q(0, 'They ___ football on Sundays.|play|plays|playing', 'They ___ football on Sundays.|play|plays|playing', 'They ___ football on Sundays.|play|plays|playing'),
      q(0, 'He ___ milk.|drinks|drink|drinking', 'He ___ milk.|drinks|drink|drinking', 'He ___ milk.|drinks|drink|drinking')]),
    E('l4-prep', 'Target', ['Prepositions of place', 'Орын предлогтары', 'Предлоги места'], ['in = inside, on = on top, under = below. “The cat is under the table.”', 'in — ішінде, on — үстінде, under — астында.', 'in — внутри, on — на, under — под.'], 'in · on · under', [
      q(0, 'The book is ___ the table. (on top)|on|in|under', 'The book is ___ the table. (үстінде)|on|in|under', 'The book is ___ the table. (сверху)|on|in|under'),
      q(0, 'The cat is ___ the box. (inside)|in|on|at', 'The cat is ___ the box. (ішінде)|in|on|at', 'The cat is ___ the box. (внутри)|in|on|at'),
      q(0, 'The ball is ___ the chair. (below)|under|on|in', 'The ball is ___ the chair. (астында)|under|on|in', 'The ball is ___ the chair. (под)|under|on|in')]),
  ]),
  5: u(5, [
    E('l5-past', 'BookText', ['Past simple', 'Past Simple', 'Past Simple'], ['Add -ed: walk → walked. Irregular verbs change: go → went, see → saw.', '-ed қос: walk → walked. Ережеден тыс етістіктер: go → went, see → saw.', 'Добавь -ed: walk → walked. Неправильные: go → went, see → saw.'], 'go → went', [
      q(0, 'Yesterday I ___ to the park.|went|go|goed', 'Yesterday I ___ to the park.|went|go|goed', 'Yesterday I ___ to the park.|went|go|goed'),
      q(0, 'She ___ a film last night.|watched|watch|watching', 'She ___ a film last night.|watched|watch|watching', 'She ___ a film last night.|watched|watch|watching'),
      q(0, 'Past of “see”|saw|seed|seen', '“see” етістігінің өткен шағы|saw|seed|seen', 'Прошедшее время от “see”|saw|seed|seen')]),
    E('l5-art', 'Type', ['Articles: a, an, the', 'Артикльдер: a, an, the', 'Артикли: a, an, the'], ['Use “an” before a vowel sound: an apple. Use “the” for something specific.', 'Дауысты дыбыстың алдында “an”: an apple. Нақты зат үшін “the”.', '“an” перед гласным звуком: an apple. “the” — для конкретного предмета.'], 'a cat · an apple', [
      q(0, 'I eat ___ apple.|an|a|the', 'I eat ___ apple.|an|a|the', 'I eat ___ apple.|an|a|the'),
      q(0, 'She has ___ dog.|a|an|—', 'She has ___ dog.|a|an|—', 'She has ___ dog.|a|an|—'),
      q(0, 'Please close ___ door. (a specific one)|the|a|an', 'Please close ___ door. (нақты есік)|the|a|an', 'Please close ___ door. (конкретную)|the|a|an')]),
  ]),
  6: u(6, [
    E('l6-comp', 'BookText', ['Comparatives', 'Салыстырмалы шырай', 'Сравнительная степень'], ['Short words add -er (taller). Long words use more (more interesting).', 'Қысқа сөздерге -er қосылады (taller). Ұзын сөздерде more қолданылады.', 'К коротким словам добавляем -er (taller). С длинными используем more.'], 'tall → taller', [
      q(0, 'An elephant is ___ than a dog.|bigger|more big|biggest', 'An elephant is ___ than a dog.|bigger|more big|biggest', 'An elephant is ___ than a dog.|bigger|more big|biggest'),
      q(0, 'This book is ___ than that one.|more interesting|interestinger|most interesting', 'This book is ___ than that one.|more interesting|interestinger|most interesting', 'This book is ___ than that one.|more interesting|interestinger|most interesting'),
      q(0, 'Comparative of “good”|better|gooder|best', '“good” сөзінің салыстырмалы шырайы|better|gooder|best', 'Сравнительная степень от “good”|better|gooder|best')]),
    E('l6-cont', 'BookText', ['Present continuous', 'Present Continuous', 'Present Continuous'], ['For actions happening now: am/is/are + verb-ing. “He is reading.”', 'Қазір болып жатқан әрекет: am/is/are + verb-ing. “He is reading.”', 'Для действий прямо сейчас: am/is/are + verb-ing. “He is reading.”'], 'is reading', [
      q(0, 'Look! The baby ___ .|is sleeping|sleeps|slept', 'Look! The baby ___ .|is sleeping|sleeps|slept', 'Look! The baby ___ .|is sleeping|sleeps|slept'),
      q(0, 'We ___ English now.|are learning|learn|learned', 'We ___ English now.|are learning|learn|learned', 'We ___ English now.|are learning|learn|learned'),
      q(0, 'I ___ a letter at the moment.|am writing|write|wrote', 'I ___ a letter at the moment.|am writing|write|wrote', 'I ___ a letter at the moment.|am writing|write|wrote')]),
  ]),
  7: u(7, [
    E('l7-fut', 'BookText', ['Future: will and going to', 'Келер шақ: will, going to', 'Будущее: will и going to'], ['will for quick decisions and predictions; going to for plans. “I’m going to study.”', 'will — тез шешім мен болжам; going to — жоспар. “I’m going to study.”', 'will — для быстрых решений и прогнозов; going to — для планов.'], 'will · going to', [
      q(0, 'I have a plan: I ___ visit my aunt.|am going to|will be|visited', 'I have a plan: I ___ visit my aunt.|am going to|will be|visited', 'I have a plan: I ___ visit my aunt.|am going to|will be|visited'),
      q(0, 'It’s cold. I ___ close the window.|will|am going|closed', 'It’s cold. I ___ close the window.|will|am going|closed', 'It’s cold. I ___ close the window.|will|am going|closed'),
      q(0, 'Tomorrow it ___ rain.|will|did|has', 'Tomorrow it ___ rain.|will|did|has', 'Tomorrow it ___ rain.|will|did|has')]),
    E('l7-modal', 'BookText', ['Modal verbs', 'Модальді етістіктер', 'Модальные глаголы'], ['can = ability, must = necessary, should = advice. After a modal use the base verb.', 'can — қабілет, must — міндет, should — кеңес. Модальдан кейін етістіктің түбірі тұрады.', 'can — умение, must — необходимость, should — совет. После модального глагола — инфинитив без to.'], 'can · must · should', [
      q(0, 'You ___ wear a seat belt. (rule)|must|can|might|', 'You ___ wear a seat belt. (ереже)|must|can|might', 'You ___ wear a seat belt. (правило)|must|can|might'),
      q(0, 'She ___ swim very well.|can|musts|cans', 'She ___ swim very well.|can|musts|cans', 'She ___ swim very well.|can|musts|cans'),
      q(0, 'You ___ see a doctor. (advice)|should|can’t|had', 'You ___ see a doctor. (кеңес)|should|can’t|had', 'You ___ see a doctor. (совет)|should|can’t|had')]),
  ]),
  8: u(8, [
    E('l8-perf', 'BookText', ['Present perfect', 'Present Perfect', 'Present Perfect'], ['have/has + past participle. For experience or results now: “I have seen it.”', 'have/has + үшінші форма. Тәжірибе немесе қазіргі нәтиже: “I have seen it.”', 'have/has + причастие. Для опыта или результата: “I have seen it.”'], 'have + V3', [
      q(0, 'She ___ already finished.|has|have|is', 'She ___ already finished.|has|have|is', 'She ___ already finished.|has|have|is'),
      q(0, 'I have never ___ sushi.|eaten|ate|eat', 'I have never ___ sushi.|eaten|ate|eat', 'I have never ___ sushi.|eaten|ate|eat'),
      q(0, 'They ___ lived here since 2020.|have|has|are', 'They ___ lived here since 2020.|have|has|are', 'They ___ lived here since 2020.|have|has|are')], 40),
    E('l8-c1', 'BookText', ['First conditional', 'Бірінші шартты сөйлем', 'Условные предложения I типа'], ['If + present, will + verb. “If it rains, we will stay home.”', 'If + present, will + етістік. “If it rains, we will stay home.”', 'If + present, will + глагол. “If it rains, we will stay home.”'], 'If … , will …', [
      q(0, 'If it rains, we ___ at home.|will stay|stayed|would stay', 'If it rains, we ___ at home.|will stay|stayed|would stay', 'If it rains, we ___ at home.|will stay|stayed|would stay'),
      q(0, 'If you study, you ___ the exam.|will pass|passed|pass', 'If you study, you ___ the exam.|will pass|passed|pass', 'If you study, you ___ the exam.|will pass|passed|pass'),
      q(0, 'If I ___ time, I will call you.|have|will have|had', 'If I ___ time, I will call you.|have|will have|had', 'If I ___ time, I will call you.|have|will have|had')], 40),
  ]),
  9: u(9, [
    E('l9-pass', 'BookText', ['Passive voice', 'Ырықсыз етіс', 'Страдательный залог'], ['be + past participle: “The book was written by Abai.”', 'be + үшінші форма: “The book was written by Abai.”', 'be + причастие: “The book was written by Abai.”'], 'was written', [
      q(0, 'The window ___ by the boy.|was broken|broke|breaking', 'The window ___ by the boy.|was broken|broke|breaking', 'The window ___ by the boy.|was broken|broke|breaking'),
      q(0, 'English ___ all over the world.|is spoken|speaks|speaking', 'English ___ all over the world.|is spoken|speaks|speaking', 'English ___ all over the world.|is spoken|speaks|speaking'),
      q(0, 'The letter ___ yesterday.|was sent|sent|sends', 'The letter ___ yesterday.|was sent|sent|sends', 'The letter ___ yesterday.|was sent|sent|sends')], 45),
    E('l9-rel', 'BookText', ['Relative clauses', 'Салалас анықтауыш', 'Придаточные определительные'], ['who for people, which for things, where for places. “The girl who sings is my sister.”', 'who — адам, which — зат, where — орын. “The girl who sings is my sister.”', 'who — люди, which — вещи, where — места. “The girl who sings is my sister.”'], 'who · which · where', [
      q(0, 'The man ___ lives here is a doctor.|who|which|where', 'The man ___ lives here is a doctor.|who|which|where', 'The man ___ lives here is a doctor.|who|which|where'),
      q(0, 'This is the book ___ I love.|which|who|where', 'This is the book ___ I love.|which|who|where', 'This is the book ___ I love.|which|who|where'),
      q(0, 'That is the town ___ I was born.|where|who|which', 'That is the town ___ I was born.|where|who|which', 'That is the town ___ I was born.|where|who|which')], 45),
  ]),
  10: u(10, [
    E('l10-c2', 'BookText', ['Second and third conditionals', '2-ші және 3-ші шартты сөйлемдер', 'Условные предложения II и III типа'], ['2nd: If + past, would + verb (unreal present). 3rd: If + past perfect, would have + V3.', '2-ші: If + past, would + етістік. 3-ші: If + past perfect, would have + V3.', '2-й: If + past, would + глагол. 3-й: If + past perfect, would have + V3.'], 'would · would have', [
      q(0, 'If I ___ rich, I would travel the world.|were|am|will be', 'If I ___ rich, I would travel the world.|were|am|will be', 'If I ___ rich, I would travel the world.|were|am|will be'),
      q(0, 'If she had studied, she ___ passed.|would have|would|will have', 'If she had studied, she ___ passed.|would have|would|will have', 'If she had studied, she ___ passed.|would have|would|will have'),
      q(0, 'If he ___ harder, he would win.|trained|trains|will train', 'If he ___ harder, he would win.|trained|trains|will train', 'If he ___ harder, he would win.|trained|trains|will train')], 50),
    E('l10-link', 'MessageSquare', ['Linking words', 'Байланыстырушы сөздер', 'Союзные слова'], ['because = reason, however = contrast, therefore = result.', 'because — себеп, however — қарсылық, therefore — нәтиже.', 'because — причина, however — противопоставление, therefore — следствие.'], 'because · however', [
      q(0, 'I was tired; ___, I finished my work.|however|because|so that', 'I was tired; ___, I finished my work.|however|because|so that', 'I was tired; ___, I finished my work.|however|because|so that'),
      q(0, 'He stayed home ___ he was ill.|because|although|therefore', 'He stayed home ___ he was ill.|because|although|therefore', 'He stayed home ___ he was ill.|because|although|therefore'),
      q(0, 'It was raining; ___, we cancelled the trip.|therefore|but|although', 'It was raining; ___, we cancelled the trip.|therefore|but|although', 'It was raining; ___, we cancelled the trip.|therefore|but|although')], 50),
  ]),
  11: u(11, [
    E('l11-syn', 'Languages', ['Vocabulary: synonyms', 'Лексика: синонимдер', 'Лексика: синонимы'], ['Synonyms have similar meanings: big ≈ huge, quick ≈ rapid. Choose the one that fits the style.', 'Синонимдердің мағынасы ұқсас: big ≈ huge, quick ≈ rapid. Стильге сәйкесін таңда.', 'Синонимы близки по смыслу: big ≈ huge, quick ≈ rapid. Выбирай подходящий по стилю.'], 'big ≈ huge', [
      q(0, 'Synonym of “enormous”|huge|tiny|quiet', '“enormous” сөзінің синонимі|huge|tiny|quiet', 'Синоним к “enormous”|huge|tiny|quiet'),
      q(0, 'Synonym of “rapid”|fast|slow|late', '“rapid” сөзінің синонимі|fast|slow|late', 'Синоним к “rapid”|fast|slow|late'),
      q(0, 'Antonym of “ancient”|modern|old|dusty', '“ancient” сөзінің антонимі|modern|old|dusty', 'Антоним к “ancient”|modern|old|dusty')], 55),
    E('l11-coll', 'Languages', ['Collocations and idioms', 'Тіркесімдер мен идиомалар', 'Коллокации и идиомы'], ['Some words go together: make a decision, do homework, take a risk.', 'Кейбір сөздер бірге жүреді: make a decision, do homework, take a risk.', 'Некоторые слова сочетаются: make a decision, do homework, take a risk.'], 'make a decision', [
      q(0, 'We need to ___ a decision.|make|do|take', 'We need to ___ a decision.|make|do|take', 'We need to ___ a decision.|make|do|take'),
      q(0, 'She always ___ her homework on time.|does|makes|takes', 'She always ___ her homework on time.|does|makes|takes', 'She always ___ her homework on time.|does|makes|takes'),
      q(0, '“Piece of cake” means…|very easy|a dessert|dangerous', '“Piece of cake” — бұл...|өте оңай|десерт|қауіпті', '“Piece of cake” означает…|очень просто|десерт|опасно')], 55),
  ]),
}
