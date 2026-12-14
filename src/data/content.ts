import { applyCurriculum } from './curriculum'
export type Grade = 1 | 2 | 3 | 4
export type Subject = 'math' | 'science' | 'ict'

export interface Lesson {
  id: string
  title: {
    en: string
    kk: string
    ru: string
    tr: string
  }
  description: {
    en: string
    kk: string
    ru: string
    tr: string
  }
  xp: number
  durationMinutes: number
  completed?: boolean
  icon?: string
  quiz?: Quiz[]
  learn?: { en: string; kk: string; ru: string; tr: string } // short explanation shown before the quiz
  visual?: string // big picture line shown with the explanation
  video?: string // optional YouTube video id, e.g. 'dQw4w9WgXcQ'
}

export interface Quiz {
  q: Record<'en' | 'kk' | 'ru' | 'tr', string>
  options: Record<'en' | 'kk' | 'ru' | 'tr', string[]>
  answer: number // index of the correct option
}

export interface Unit {
  id: string
  title: {
    en: string
    kk: string
    ru: string
    tr: string
  }
  lessons: Lesson[]
}

export interface SubjectContent {
  id: Subject
  name: {
    en: string
    kk: string
    ru: string
    tr: string
  }
  icon: string // lucide icon name
  color: string
  units: Record<Grade, Unit[]>
}

export const subjects: SubjectContent[] = [
  {
    id: 'math',
    name: {
      en: 'Mathematics',
      kk: 'Математика',
      ru: 'Математика',
      tr: 'Matematik'
    },
    icon: 'Calculator',
    color: 'blue',
    units: {
      1: [
        {
          id: 'math-1-1',
          title: {
            en: 'Numbers 1-20',
            kk: '1-20 сандар',
            ru: 'Числа 1-20',
            tr: '1-20 Sayılar'
          },
          lessons: [
            {
              id: 'math-1-1-1',
              title: { en: 'Counting to 10', kk: '10-ға дейін санау', ru: 'Счёт до 10', tr: '10\'a kadar sayma' },
              description: { en: 'Learn to count from 1 to 10', kk: '1-ден 10-ға дейін санауды үйреніңіз', ru: 'Научись считать от 1 до 10', tr: '1\'den 10\'a kadar saymayı öğren' },
              xp: 20,
              durationMinutes: 8
            },
            {
              id: 'math-1-1-2',
              title: { en: 'Counting to 20', kk: '20-ға дейін санау', ru: 'Счёт до 20', tr: '20\'ye kadar sayma' },
              description: { en: 'Extend counting skills to 20', kk: 'Санау дағдыларын 20-ға дейін кеңейтіңіз', ru: 'Расширь навыки счёта до 20', tr: 'Sayma becerilerini 20\'ye kadar genişlet' },
              xp: 25,
              durationMinutes: 10
            }
          ]
        },
        {
          id: 'math-1-2',
          title: {
            en: 'Addition Basics',
            kk: 'Қосу негіздері',
            ru: 'Основы сложения',
            tr: 'Toplama Temelleri'
          },
          lessons: [
            {
              id: 'math-1-2-1',
              title: { en: 'Adding with objects', kk: 'Заттармен қосу', ru: 'Сложение с предметами', tr: 'Nesnelerle toplama' },
              description: { en: 'Visual addition using everyday objects', kk: 'Күнделікті заттарды пайдаланып көрнекі қосу', ru: 'Наглядное сложение с обычными предметами', tr: 'Günlük nesnelerle görsel toplama' },
              xp: 30,
              durationMinutes: 12
            }
          ]
        }
      ],
      2: [
        {
          id: 'math-2-1',
          title: {
            en: 'Place Value',
            kk: 'Разрядтық құн',
            ru: 'Разрядное значение',
            tr: 'Basamak Değeri'
          },
          lessons: [
            {
              id: 'math-2-1-1',
              title: { en: 'Tens and Ones', kk: 'Ондықтар мен бірліктер', ru: 'Десятки и единицы', tr: 'Onlar ve Birler' },
              description: { en: 'Understand tens and ones', kk: 'Ондықтар мен бірліктерді түсіну', ru: 'Понять десятки и единицы', tr: 'Onlar ve birleri anla' },
              xp: 30,
              durationMinutes: 12
            }
          ]
        }
      ],
      3: [
        {
          id: 'math-3-1',
          title: {
            en: 'Multiplication Intro',
            kk: 'Көбейту кіріспе',
            ru: 'Введение в умножение',
            tr: 'Çarpma Giriş'
          },
          lessons: [
            {
              id: 'math-3-1-1',
              title: { en: 'Times tables 2-5', kk: '2-5 кестесі', ru: 'Таблица 2-5', tr: '2-5 çarpım tablosu' },
              description: { en: 'Master the 2, 3, 4 and 5 times tables', kk: '2, 3, 4 және 5 кестелерін меңгеру', ru: 'Освой таблицы 2, 3, 4 и 5', tr: '2, 3, 4 ve 5 çarpım tablolarını öğren' },
              xp: 40,
              durationMinutes: 15
            }
          ]
        }
      ],
      4: [
        {
          id: 'math-4-1',
          title: {
            en: 'Fractions Basics',
            kk: 'Бөлшектер негіздері',
            ru: 'Основы дробей',
            tr: 'Kesirler Temelleri'
          },
          lessons: [
            {
              id: 'math-4-1-1',
              title: { en: 'What is a fraction?', kk: 'Бөлшек дегеніміз не?', ru: 'Что такое дробь?', tr: 'Kesir nedir?' },
              description: { en: 'Introduction to fractions with visuals', kk: 'Көрнекі құралдармен бөлшектерге кіріспе', ru: 'Введение в дроби с наглядными материалами', tr: 'Görsellerle kesirlere giriş' },
              xp: 45,
              durationMinutes: 15
            }
          ]
        }
      ]
    }
  },
  {
    id: 'science',
    name: {
      en: 'Science',
      kk: 'Ғылым',
      ru: 'Наука',
      tr: 'Bilim'
    },
    icon: 'FlaskConical',
    color: 'emerald',
    units: {
      1: [
        {
          id: 'sci-1-1',
          title: {
            en: 'Living Things',
            kk: 'Тірі ағзалар',
            ru: 'Живые организмы',
            tr: 'Canlılar'
          },
          lessons: [
            {
              id: 'sci-1-1-1',
              title: { en: 'Plants and Animals', kk: 'Өсімдіктер мен жануарлар', ru: 'Растения и животные', tr: 'Bitkiler ve Hayvanlar' },
              description: { en: 'Learn the difference between plants and animals', kk: 'Өсімдіктер мен жануарлардың айырмашылығын үйреніңіз', ru: 'Узнай разницу между растениями и животными', tr: 'Bitkiler ve hayvanlar arasındaki farkı öğren' },
              xp: 25,
              durationMinutes: 10
            }
          ]
        }
      ],
      2: [
        {
          id: 'sci-2-1',
          title: {
            en: 'Weather & Seasons',
            kk: 'Ауа райы мен жыл мезгілдері',
            ru: 'Погода и сезоны',
            tr: 'Hava ve Mevsimler'
          },
          lessons: [
            {
              id: 'sci-2-1-1',
              title: { en: 'Four seasons', kk: 'Төрт мезгіл', ru: 'Четыре сезона', tr: 'Dört mevsim' },
              description: { en: 'Explore spring, summer, autumn and winter', kk: 'Көктем, жаз, күз және қысты зерттеңіз', ru: 'Исследуй весну, лето, осень и зиму', tr: 'İlkbahar, yaz, sonbahar ve kışı keşfet' },
              xp: 30,
              durationMinutes: 12
            }
          ]
        }
      ],
      3: [
        {
          id: 'sci-3-1',
          title: {
            en: 'Human Body',
            kk: 'Адам денесі',
            ru: 'Тело человека',
            tr: 'İnsan Vücudu'
          },
          lessons: [
            {
              id: 'sci-3-1-1',
              title: { en: 'Bones and muscles', kk: 'Сүйектер мен бұлшықеттер', ru: 'Кости и мышцы', tr: 'Kemikler ve kaslar' },
              description: { en: 'Discover how your body moves', kk: 'Денеңіздің қалай қозғалатынын біліңіз', ru: 'Узнай, как двигается твоё тело', tr: 'Vücudunun nasıl hareket ettiğini keşfet' },
              xp: 35,
              durationMinutes: 14
            }
          ]
        }
      ],
      4: [
        {
          id: 'sci-4-1',
          title: {
            en: 'Ecosystems',
            kk: 'Экожүйелер',
            ru: 'Экосистемы',
            tr: 'Ekosistemler'
          },
          lessons: [
            {
              id: 'sci-4-1-1',
              title: { en: 'Food chains', kk: 'Тағам тізбектері', ru: 'Пищевые цепи', tr: 'Besin zincirleri' },
              description: { en: 'Understand who eats whom in nature', kk: 'Табиғатта кім кімді жейтінін түсініңіз', ru: 'Пойми, кто кого ест в природе', tr: 'Doğada kimin kimi yediğini anla' },
              xp: 40,
              durationMinutes: 15
            }
          ]
        }
      ]
    }
  },
  {
    id: 'ict',
    name: {
      en: 'ICT',
      kk: 'АКТ',
      ru: 'ИКТ',
      tr: 'BİT'
    },
    icon: 'Monitor',
    color: 'purple',
    units: {
      1: [
        {
          id: 'ict-1-1',
          title: {
            en: 'Computer Basics',
            kk: 'Компьютер негіздері',
            ru: 'Основы компьютера',
            tr: 'Bilgisayar Temelleri'
          },
          lessons: [
            {
              id: 'ict-1-1-1',
              title: { en: 'What is a computer?', kk: 'Компьютер дегеніміз не?', ru: 'Что такое компьютер?', tr: 'Bilgisayar nedir?' },
              description: { en: 'Learn the main parts of a computer', kk: 'Компьютердің негізгі бөліктерін үйреніңіз', ru: 'Узнай основные части компьютера', tr: 'Bilgisayarın ana parçalarını öğren' },
              xp: 20,
              durationMinutes: 8
            }
          ]
        }
      ],
      2: [
        {
          id: 'ict-2-1',
          title: {
            en: 'Safe Internet',
            kk: 'Қауіпсіз интернет',
            ru: 'Безопасный интернет',
            tr: 'Güvenli İnternet'
          },
          lessons: [
            {
              id: 'ict-2-1-1',
              title: { en: 'Online safety rules', kk: 'Онлайн қауіпсіздік ережелері', ru: 'Правила безопасности в сети', tr: 'Çevrimiçi güvenlik kuralları' },
              description: { en: 'Stay safe while exploring the web', kk: 'Интернетте қауіпсіз болыңыз', ru: 'Будь в безопасности в интернете', tr: 'Web\'de gezinirken güvende kal' },
              xp: 25,
              durationMinutes: 10
            }
          ]
        }
      ],
      3: [
        {
          id: 'ict-3-1',
          title: {
            en: 'Coding Basics',
            kk: 'Кодтау негіздері',
            ru: 'Основы программирования',
            tr: 'Kodlama Temelleri'
          },
          lessons: [
            {
              id: 'ict-3-1-1',
              title: { en: 'Sequences & loops', kk: 'Тізбектер мен циклдар', ru: 'Последовательности и циклы', tr: 'Diziler ve döngüler' },
              description: { en: 'First steps into programming thinking', kk: 'Бағдарламалау ойлауына алғашқы қадамдар', ru: 'Первые шаги в программистском мышлении', tr: 'Programlama düşüncesine ilk adımlar' },
              xp: 40,
              durationMinutes: 15
            }
          ]
        }
      ],
      4: [
        {
          id: 'ict-4-1',
          title: {
            en: 'Digital Projects',
            kk: 'Цифрлық жобалар',
            ru: 'Цифровые проекты',
            tr: 'Dijital Projeler'
          },
          lessons: [
            {
              id: 'ict-4-1-1',
              title: { en: 'Create a simple animation', kk: 'Қарапайым анимация жасау', ru: 'Создай простую анимацию', tr: 'Basit bir animasyon oluştur' },
              description: { en: 'Build your first digital creation', kk: 'Алғашқы цифрлық жасампаздығыңызды құрыңыз', ru: 'Создай своё первое цифровое творение', tr: 'İlk dijital eserinizi oluşturun' },
              xp: 50,
              durationMinutes: 20
            }
          ]
        }
      ]
    }
  }
]

export function getSubject(id: Subject) {
  return subjects.find(s => s.id === id)
}

export function getLessonsForGrade(subjectId: Subject, grade: Grade) {
  const subject = getSubject(subjectId)
  return subject?.units[grade] || []
}

applyCurriculum(subjects)
