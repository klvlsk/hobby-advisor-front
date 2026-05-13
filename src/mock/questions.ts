export type QuestionType =
  | 'text'
  | 'radio'
  | 'checkbox'
  | 'scale'
  | 'hobbies'
  | 'interests'

export interface ScaleQuestionSettings {
  min: number
  max: number
  minLabel: string
  maxLabel: string
}

export interface Question {
  id: number
  title: string
  description?: string
  type: QuestionType
  options?: string[]
  scaleSettings?: ScaleQuestionSettings
  isRequired: boolean
}

export const mockQuestions: Question[] = [
  {
    id: 1,
    title: 'Расскажите немного о себе',
    description: 'Напишите, чем вы занимаетесь, какой у вас образ жизни и что хотели бы изменить с помощью нового хобби.',
    type: 'text',
    isRequired: true,
  },
  {
    id: 2,
    title: 'Какой формат занятий вам больше подходит?',
    description: 'Выберите один вариант, который кажется вам наиболее комфортным.',
    type: 'radio',
    options: [
      'Спокойные занятия дома',
      'Активные занятия на улице',
      'Творческие занятия',
      'Общение и командные активности',
      'Обучение и интеллектуальные занятия',
    ],
    isRequired: true,
  },
  {
    id: 3,
    title: 'Какие направления вам интересны?',
    description: 'Можно выбрать несколько вариантов.',
    type: 'checkbox',
    options: [
      'Спорт',
      'Творчество',
      'Музыка',
      'Техника',
      'Природа',
      'Кулинария',
      'Саморазвитие',
      'Настольные игры',
      'Рукоделие',
      'Фото и видео',
    ],
    isRequired: true,
  },
  {
    id: 4,
    title: 'Насколько активным должно быть хобби?',
    description: 'Оцените по шкале от спокойного до очень активного.',
    type: 'scale',
    scaleSettings: {
      min: 1,
      max: 5,
      minLabel: 'Спокойное',
      maxLabel: 'Очень активное',
    },
    isRequired: true,
  },
  {
    id: 5,
    title: 'Сколько времени вы готовы уделять хобби в неделю?',
    description: 'Выберите примерный вариант.',
    type: 'radio',
    options: [
      'До 1 часа',
      '1–3 часа',
      '3–5 часов',
      '5–8 часов',
      'Больше 8 часов',
    ],
    isRequired: true,
  },
  {
    id: 6,
    title: 'Какой бюджет на хобби для вас комфортен?',
    description: 'Это поможет не предлагать слишком дорогие варианты.',
    type: 'radio',
    options: [
      'Без затрат',
      'Минимальный',
      'Средний',
      'Выше среднего',
      'Бюджет не важен',
    ],
    isRequired: true,
  },
  {
    id: 7,
    title: 'Какие хобби у вас уже есть?',
    description: 'Выберите текущие занятия, если они есть. Это поможет не советовать то, чем вы уже занимаетесь.',
    type: 'hobbies',
    options: [
      'Фотография',
      'Рисование',
      'Йога',
      'Бег',
      'Кулинария',
      'Настольные игры',
      'Игра на гитаре',
      'Программирование',
      'Танцы',
      'Чтение',
      'Путешествия',
      'Пока нет хобби',
    ],
    isRequired: true,
  },
  {
    id: 8,
    title: 'Что вы хотите получить от нового хобби?',
    description: 'Можно выбрать несколько целей.',
    type: 'interests',
    options: [
      'Отдых после учебы или работы',
      'Новые знакомства',
      'Развитие творческих навыков',
      'Физическая активность',
      'Полезный навык',
      'Самовыражение',
      'Снижение стресса',
      'Возможность заниматься дома',
      'Возможность заниматься в компании',
    ],
    isRequired: true,
  },
  {
    id: 9,
    title: 'Насколько важно, чтобы хобби было связано с общением?',
    description: 'Оцените, хотите ли вы заниматься в одиночку или вместе с другими людьми.',
    type: 'scale',
    scaleSettings: {
      min: 1,
      max: 5,
      minLabel: 'Лучше одному',
      maxLabel: 'Важно общение',
    },
    isRequired: true,
  },
  {
    id: 10,
    title: 'Есть ли ограничения, которые важно учитывать?',
    description: 'Например: мало свободного времени, нет возможности часто выходить из дома, нужен недорогой вариант.',
    type: 'text',
    isRequired: false,
  },
]