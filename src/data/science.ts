// Science, Grades 3–11: Earth and space, biology, physics, chemistry.
import type { Unit } from './content'
import { lesson, unit, q, CORE } from './helpers'

const S = (id: string, icon: string, title: [string, string, string], learn: [string, string, string], visual: string, quiz: ReturnType<typeof q>[]) =>
  lesson(id, icon, title, 40, 8, learn, visual, quiz)

export const scienceUnits: Record<number, Unit[]> = {
  3: [unit('sci-g3', CORE, [
    S('s3-space', 'Globe', ['The Solar System', 'Күн жүйесі', 'Солнечная система'], ['Eight planets travel around the Sun. We live on Earth, the third planet from the Sun.', 'Күнді айнала сегіз планета қозғалады. Біз Күннен үшінші планета — Жерде тұрамыз.', 'Вокруг Солнца движутся восемь планет. Мы живём на Земле — третьей планете от Солнца.'], ':sun:  :circ:  :star:', [
      q(1, 'Which planet do we live on?|Mars|Earth|Venus', 'Біз қай планетада тұрамыз?|Марс|Жер|Шолпан', 'На какой планете мы живём?|Марс|Земля|Венера'),
      q(0, 'The Sun is the center of our…|solar system|ocean|forest', 'Күн — біздің ___ орталығы|Күн жүйесінің|мұхиттың|орманның', 'Солнце — центр нашей…|солнечной системы|океана|леса'),
      q(0, 'Which planet is called the Red Planet?|Mars|Jupiter|Saturn', 'Қай планета «Қызыл планета» деп аталады?|Марс|Юпитер|Сатурн', 'Какую планету называют Красной?|Марс|Юпитер|Сатурн')]),
    S('s3-water', 'Droplets', ['The water cycle', 'Судың айналымы', 'Круговорот воды'], ['Water evaporates, makes clouds, and falls back as rain or snow.', 'Су буланады, бұлт құрайды және жаңбыр не қар болып қайта жауады.', 'Вода испаряется, образует облака и снова выпадает дождём или снегом.'], ':drop: → :cloud: → :rain:', [
      q(0, 'Water rises into the air as…|vapor|ice|sand', 'Су ауаға ___ болып көтеріледі|бу|мұз|құм', 'Вода поднимается в воздух как…|пар|лёд|песок'),
      q(1, 'Clouds form when vapor…|burns|cools down|turns to metal', 'Бұлт су буы ___ пайда болады|жанғанда|салқындағанда|металға айналғанда', 'Облака образуются, когда пар…|горит|остывает|превращается в металл'),
      q(0, 'Rain, snow and hail are called…|precipitation|erosion|evaporation', 'Жаңбыр, қар, бұршақ — бұл...|жауын-шашын|эрозия|булану', 'Дождь, снег и град — это…|осадки|эрозия|испарение')])])],
  4: [unit('sci-g4', CORE, [
    S('s4-chain', 'Leaf', ['Food chains', 'Қоректік тізбек', 'Цепи питания'], ['Plants make food (producers). Animals eat plants or other animals. Energy moves along the chain.', 'Өсімдіктер тағам жасайды (өндірушілер). Жануарлар өсімдікті немесе басқа жануарды жейді. Энергия тізбекпен беріледі.', 'Растения создают пищу (производители). Животные едят растения или других животных. Энергия идёт по цепи.'], ':sprout: → :dog: → :bird:', [
      q(0, 'Plants are called…|producers|predators|rocks', 'Өсімдіктерді ___ деп атайды|өндірушілер|жыртқыштар|тастар', 'Растения называют…|производителями|хищниками|камнями'),
      q(1, 'An animal that hunts other animals is a…|plant|predator|seed', 'Басқа жануарды аулайтын жануар — бұл...|өсімдік|жыртқыш|тұқым', 'Животное, охотящееся на других, — это…|растение|хищник|семя'),
      q(1, 'Grass → rabbit → fox. Who eats the rabbit?|grass|fox|sun', 'Шөп → қоян → түлкі. Қоянды кім жейді?|шөп|түлкі|күн', 'Трава → заяц → лиса. Кто ест зайца?|трава|лиса|солнце')]),
    S('s4-soil', 'Mountain', ['Rocks and soil', 'Тау жыныстары мен топырақ', 'Горные породы и почва'], ['Soil is made of tiny pieces of rock mixed with dead plants and animals.', 'Топырақ — өліген өсімдіктер мен жануарлармен араласқан ұсақ тас бөлшектері.', 'Почва состоит из мелких частиц камня, смешанных с остатками растений и животных.'], ':desert:  :tree:', [
      q(0, 'Soil is made of tiny pieces of…|rock and dead plants|plastic|metal', 'Топырақ ___ ұсақ бөлшектерінен тұрады|тас пен өліген өсімдіктердің|пластиктің|металдың', 'Почва состоит из мелких частиц…|камней и остатков растений|пластика|металла'),
      q(0, 'Which one is a rock?|Granite|Milk|Wood', 'Қайсысы тау жынысы?|Гранит|Сүт|Ағаш', 'Что из этого горная порода?|Гранит|Молоко|Дерево'),
      q(0, 'Earthworms help soil by…|loosening it|burning it|freezing it', 'Жауын құрты топырақты ___ көмектеседі|борпылдатып|жағып|қатырып', 'Дождевые черви помогают почве, ___ её|разрыхляя|сжигая|замораживая')])])],
  5: [unit('sci-g5', CORE, [
    S('s5-earth', 'Globe', ['Layers of the Earth', 'Жердің қабаттары', 'Слои Земли'], ['Earth has a crust, a mantle and a core. We live on the thin crust.', 'Жердің қыртысы, мантиясы және ядросы бар. Біз жұқа қыртыста тұрамыз.', 'У Земли есть кора, мантия и ядро. Мы живём на тонкой коре.'], ':desert:  :drop:', [
      q(0, 'Which layer do we live on?|Crust|Core|Mantle', 'Біз қай қабатта тұрамыз?|Қыртыс|Ядро|Мантия', 'На каком слое мы живём?|Кора|Ядро|Мантия'),
      q(0, 'The hottest part of Earth is the…|core|crust|atmosphere', 'Жердің ең ыстық бөлігі — бұл...|ядро|қыртыс|атмосфера', 'Самая горячая часть Земли — это…|ядро|кора|атмосфера'),
      q(0, 'The layer of gases around Earth is the…|atmosphere|mantle|ocean', 'Жерді қоршаған газ қабаты — бұл...|атмосфера|мантия|мұхит', 'Слой газов вокруг Земли — это…|атмосфера|мантия|океан')]),
    S('s5-cell', 'Dna', ['Living cells', 'Тірі жасушалар', 'Живые клетки'], ['The cell is the smallest unit of life. The nucleus controls what the cell does.', 'Жасуша — тіршіліктің ең кіші бірлігі. Ядро жасушаның жұмысын басқарады.', 'Клетка — наименьшая единица жизни. Ядро управляет тем, что делает клетка.'], ':circ:', [
      q(0, 'The basic unit of life is the…|cell|atom|planet', 'Тіршіліктің негізгі бірлігі — бұл...|жасуша|атом|планета', 'Основная единица жизни — это…|клетка|атом|планета'),
      q(0, 'The control center of a cell is the…|nucleus|wall|water', 'Жасушаның басқару орталығы — бұл...|ядро|қабырға|су', 'Центр управления клеткой — это…|ядро|стенка|вода'),
      q(0, 'Plant cells have a…|cell wall|battery|wheel', 'Өсімдік жасушасында ___ бар|жасуша қабырғасы|батарея|дөңгелек', 'У растительной клетки есть…|клеточная стенка|батарейка|колесо')])])],
  6: [unit('sci-g6', CORE, [
    S('s6-force', 'Magnet', ['Forces and motion', 'Күш және қозғалыс', 'Силы и движение'], ['A force is a push or a pull. Gravity pulls objects toward Earth; friction slows moving objects.', 'Күш — итеру немесе тарту. Ауырлық күші заттарды Жерге тартады; үйкеліс қозғалысты баяулатады.', 'Сила — это толчок или притяжение. Гравитация тянет предметы к Земле, а трение замедляет движение.'], 'F = m · a', [
      q(0, 'Force is measured in…|newtons|meters|seconds', 'Күш ___ өлшенеді|ньютонмен|метрмен|секундпен', 'Силу измеряют в…|ньютонах|метрах|секундах'),
      q(0, 'Friction…|slows moving objects|makes light|creates gravity', 'Үйкеліс...|қозғалысты баяулатады|жарық шығарады|ауырлық күшін жасайды', 'Трение…|замедляет движение|даёт свет|создаёт гравитацию'),
      q(0, 'Gravity pulls objects…|toward Earth|into space|sideways', 'Ауырлық күші заттарды ___ тартады|Жерге|ғарышқа|бүйірге', 'Гравитация тянет предметы…|к Земле|в космос|вбок')]),
    S('s6-energy', 'Lightbulb', ['Forms of energy', 'Энергия түрлері', 'Виды энергии'], ['Energy cannot be created or destroyed; it only changes form.', 'Энергия жоқтан пайда болмайды және жоғалмайды, тек түрін өзгертеді.', 'Энергия не создаётся и не исчезает, а лишь меняет форму.'], ':sun: → :star:', [
      q(0, 'The energy of moving objects is…|kinetic|chemical|nuclear', 'Қозғалыстағы дененің энергиясы — бұл...|кинетикалық|химиялық|ядролық', 'Энергия движущихся тел — это…|кинетическая|химическая|ядерная'),
      q(0, 'Stored energy is called…|potential|noise|speed', 'Жинақталған энергия — бұл...|потенциалдық|шу|жылдамдық', 'Запасённая энергия — это…|потенциальная|шум|скорость'),
      q(0, 'Solar panels turn sunlight into…|electricity|water|wind', 'Күн панельдері күн сәулесін ___ айналдырады|электр энергиясына|суға|желге', 'Солнечные панели превращают свет в…|электричество|воду|ветер')])])],
  7: [unit('sci-g7', CORE, [
    S('s7-speed', 'Magnet', ['Speed', 'Жылдамдық', 'Скорость'], ['Speed = distance ÷ time. If a car drives 120 km in 2 hours, its speed is 60 km/h.', 'Жылдамдық = жол ÷ уақыт. Көлік 2 сағатта 120 км жүрсе, жылдамдығы 60 км/сағ.', 'Скорость = путь ÷ время. Если машина проехала 120 км за 2 часа, скорость 60 км/ч.'], 'v = s ÷ t', [
      q(0, 'Speed = distance ÷ ?|time|mass|volume', 'Жылдамдық = жол ÷ ?|уақыт|масса|көлем', 'Скорость = путь ÷ ?|время|масса|объём'),
      q(0, 'A car goes 120 km in 2 hours. Speed?|60 km/h|240 km/h|122 km/h', 'Көлік 2 сағатта 120 км жүрді. Жылдамдығы?|60 км/сағ|240 км/сағ|122 км/сағ', 'Машина проехала 120 км за 2 часа. Скорость?|60 км/ч|240 км/ч|122 км/ч'),
      q(0, 'A unit of speed is…|m/s|kg|°C', 'Жылдамдық бірлігі...|м/с|кг|°C', 'Единица скорости…|м/с|кг|°C')]),
    S('s7-atom', 'Atom', ['Atoms and elements', 'Атомдар мен элементтер', 'Атомы и элементы'], ['An atom has a nucleus (protons and neutrons) and electrons around it.', 'Атомның ядросы (протондар мен нейтрондар) және айналасында электрондары бар.', 'У атома есть ядро (протоны и нейтроны) и электроны вокруг него.'], 'p⁺  n⁰  e⁻', [
      q(0, 'The nucleus contains protons and…|neutrons|electrons|molecules', 'Ядрода протондар мен ___ бар|нейтрондар|электрондар|молекулалар', 'В ядре есть протоны и…|нейтроны|электроны|молекулы'),
      q(0, 'Electrons have…|negative charge|positive charge|no charge', 'Электрондардың заряды...|теріс|оң|жоқ', 'У электронов заряд…|отрицательный|положительный|нулевой'),
      q(0, 'The symbol for oxygen is…|O|Ox|Og', 'Оттектің символы...|O|Ox|Og', 'Символ кислорода…|O|Ox|Og')])])],
  8: [unit('sci-g8', CORE, [
    S('s8-newton', 'Magnet', ['Newton’s laws', 'Ньютон заңдары', 'Законы Ньютона'], ['1st law: inertia. 2nd law: F = m · a. 3rd law: action and reaction are equal and opposite.', '1-заң: инерция. 2-заң: F = m · a. 3-заң: әсер мен қарсы әсер тең және қарама-қарсы.', '1-й закон: инерция. 2-й: F = m · a. 3-й: действие равно противодействию.'], 'F = m · a', [
      q(0, 'Newton’s first law is about…|inertia|heat|sound', 'Ньютонның бірінші заңы...|инерция туралы|жылу туралы|дыбыс туралы', 'Первый закон Ньютона — про…|инерцию|тепло|звук'),
      q(0, 'F = m × ?|a|v|t', 'F = m × ?|a|v|t', 'F = m × ?|a|v|t'),
      q(0, 'Action and reaction forces are…|equal and opposite|always zero|in the same direction', 'Әсер және қарсы әсер күштері...|тең және қарама-қарсы|әрдайым нөл|бір бағытта', 'Силы действия и противодействия…|равны и противоположны|всегда нулевые|направлены одинаково')]),
    S('s8-react', 'FlaskConical', ['Chemical reactions', 'Химиялық реакциялар', 'Химические реакции'], ['In a reaction atoms are rearranged, not destroyed. Mass stays the same.', 'Реакцияда атомдар қайта орналасады, жойылмайды. Масса сақталады.', 'В реакции атомы перегруппировываются, но не исчезают. Масса сохраняется.'], '2H₂ + O₂ → 2H₂O', [
      q(0, 'H₂O is the formula of…|water|salt|oxygen', 'H₂O — бұл ___ формуласы|судың|тұздың|оттектің', 'H₂O — формула…|воды|соли|кислорода'),
      q(0, 'In a reaction atoms are…|rearranged|destroyed|made from nothing', 'Реакцияда атомдар...|қайта орналасады|жойылады|жоқтан пайда болады', 'В реакции атомы…|перегруппировываются|уничтожаются|берутся из ничего'),
      q(0, 'Rust is…|iron oxide|gold|plastic', 'Тот — бұл...|темір оксиді|алтын|пластик', 'Ржавчина — это…|оксид железа|золото|пластик')])])],
  9: [unit('sci-g9', CORE, [
    S('s9-elec', 'Lightbulb', ['Electric current', 'Электр тогы', 'Электрический ток'], ['Ohm’s law: V = I · R. Voltage pushes current through a resistance.', 'Ом заңы: V = I · R. Кернеу тізбектегі ток күшін қозғайды.', 'Закон Ома: V = I · R. Напряжение создаёт ток в сопротивлении.'], 'V = I · R', [
      q(0, 'Ohm’s law: V = I × ?|R|P|t', 'Ом заңы: V = I × ?|R|P|t', 'Закон Ома: V = I × ?|R|P|t'),
      q(0, 'The unit of resistance is the…|ohm|volt|ampere', 'Кедергінің бірлігі...|Ом|вольт|ампер', 'Единица сопротивления…|Ом|вольт|ампер'),
      q(0, 'In a series circuit the current has…|one path|many paths|no path', 'Тізбектей жалғауда ток...|бір жолмен жүреді|көп жолмен жүреді|жүрмейді', 'В последовательной цепи ток идёт по…|одному пути|многим путям|нет пути')]),
    S('s9-acid', 'FlaskConical', ['Acids and bases', 'Қышқылдар мен негіздер', 'Кислоты и основания'], ['pH 7 is neutral, below 7 is acidic, above 7 is basic.', 'pH 7 — бейтарап, 7-ден төмен — қышқыл, 7-ден жоғары — негіз.', 'pH 7 — нейтрально, ниже 7 — кислота, выше 7 — основание.'], 'pH 0 ← 7 → 14', [
      q(0, 'The pH of pure water is about…|7|1|14', 'Таза судың pH-ы шамамен...|7|1|14', 'pH чистой воды примерно…|7|1|14'),
      q(0, 'Acids have a pH…|below 7|above 7|of exactly 14', 'Қышқылдардың pH-ы...|7-ден төмен|7-ден жоғары|дәл 14', 'У кислот pH…|ниже 7|выше 7|ровно 14'),
      q(0, 'Lemon juice is…|acidic|basic|neutral', 'Лимон шырыны...|қышқыл|негіз|бейтарап', 'Лимонный сок…|кислый|щелочной|нейтральный')])])],
  10: [unit('sci-g10', CORE, [
    S('s10-dna', 'Dna', ['DNA and genes', 'ДНК және гендер', 'ДНК и гены'], ['DNA stores the instructions of life. A gene is a section of DNA.', 'ДНҚ тіршілік нұсқауларын сақтайды. Ген — ДНҚ-ның бір бөлігі.', 'ДНК хранит инструкции жизни. Ген — участок ДНК.'], 'A–T  G–C', [
      q(0, 'DNA is shaped like a…|double helix|cube|ring', 'ДНҚ ___ пішінді|қос спираль|куб|сақина', 'ДНК имеет форму…|двойной спирали|куба|кольца'),
      q(0, 'A gene is a section of…|DNA|bone|blood', 'Ген — бұл ___ бөлігі|ДНҚ-ның|сүйектің|қанның', 'Ген — это участок…|ДНК|кости|крови'),
      q(0, 'Humans normally have ___ chromosomes.|46|23|64', 'Адамда әдетте ___ хромосома бар|46|23|64', 'У человека обычно ___ хромосом|46|23|64')]),
    S('s10-pt', 'Atom', ['The periodic table', 'Периодтық жүйе', 'Периодическая таблица'], ['Elements are arranged by atomic number. Elements in one column behave alike.', 'Элементтер атомдық нөмірі бойынша орналасқан. Бір бағандағы элементтердің қасиеті ұқсас.', 'Элементы расположены по атомному номеру. Элементы одного столбца похожи по свойствам.'], 'H  He  Li  Be', [
      q(0, 'Elements are ordered by atomic…|number|color|size', 'Элементтер атомдық ___ бойынша орналасқан|нөмір|түс|өлшем', 'Элементы упорядочены по атомному…|номеру|цвету|размеру'),
      q(0, 'Which one is a noble gas?|Helium|Oxygen|Iron', 'Қайсысы инертті газ?|Гелий|Оттек|Темір', 'Что из этого благородный газ?|Гелий|Кислород|Железо'),
      q(0, 'Metals usually conduct…|electricity|nothing|only sound', 'Металдар әдетте ___ өткізеді|электр тогын|ештеңе|тек дыбысты', 'Металлы обычно проводят…|электричество|ничего|только звук')])])],
  11: [unit('sci-g11', CORE, [
    S('s11-wave', 'Waves', ['Waves and light', 'Толқындар мен жарық', 'Волны и свет'], ['Light is a wave. It travels at about 300 000 km/s and bends when it enters water (refraction).', 'Жарық — толқын. Ол шамамен 300 000 км/с жылдамдықпен таралады және суға кіргенде сынады.', 'Свет — это волна. Он движется со скоростью около 300 000 км/с и преломляется в воде.'], 'c ≈ 300 000 km/s', [
      q(0, 'The speed of light is about…|300 000 km/s|300 km/s|30 km/s', 'Жарық жылдамдығы шамамен...|300 000 км/с|300 км/с|30 км/с', 'Скорость света примерно…|300 000 км/с|300 км/с|30 км/с'),
      q(0, 'Frequency is measured in…|hertz|joules|newtons', 'Жиілік ___ өлшенеді|герцпен|джоульмен|ньютонмен', 'Частоту измеряют в…|герцах|джоулях|ньютонах'),
      q(0, 'Light bending when it enters water is…|refraction|reflection|erosion', 'Жарықтың суға кіргенде сынуы — бұл...|сыну|шағылу|эрозия', 'Изменение направления света в воде — это…|преломление|отражение|эрозия')]),
    S('s11-evo', 'Dna', ['Evolution', 'Эволюция', 'Эволюция'], ['Natural selection: individuals with helpful traits survive and pass them on.', 'Табиғи сұрыпталу: пайдалы белгілері бар организмдер аман қалып, оларды ұрпағына береді.', 'Естественный отбор: особи с полезными признаками выживают и передают их потомкам.'], ':bird: → :bird:', [
      q(0, 'Who proposed natural selection?|Darwin|Newton|Einstein', 'Табиғи сұрыпталуды кім ұсынды?|Дарвин|Ньютон|Эйнштейн', 'Кто предложил естественный отбор?|Дарвин|Ньютон|Эйнштейн'),
      q(0, 'Natural selection favors…|traits that help survival|the biggest animals|random colors', 'Табиғи сұрыпталу ___ қолдайды|өмір сүруге көмектесетін белгілерді|ең үлкен жануарларды|кездейсоқ түстерді', 'Естественный отбор поддерживает…|признаки, помогающие выжить|самых крупных|случайные цвета'),
      q(0, 'A species is a group that…|can reproduce together|lives in one place|has one color', 'Түр — бұл...|бір-бірімен ұрпақ бере алатын топ|бір жерде тұратын топ|бір түсті топ', 'Вид — это группа, которая…|может скрещиваться|живёт в одном месте|имеет один цвет')])])],
}
