export type FeedbackType =
  | 'site-review'
  | 'recommendation-review'
  | 'bug-report'
  | 'suggestion'

export type FeedbackStatus =
  | 'new'
  | 'in-progress'
  | 'answered'

export interface Feedback {
  id: number
  userId: number | null
  userName: string
  topic: string
  type: FeedbackType
  text: string
  rating: number
  status: FeedbackStatus
  createdAt: string
  answer?: string
  answeredAt?: string
}

export const feedbackTypeLabels: Record<FeedbackType, string> = {
  'site-review': 'Отзыв о сайте',
  'recommendation-review': 'Отзыв о рекомендациях',
  'bug-report': 'Сообщение об ошибке',
  suggestion: 'Предложение',
}

export const feedbackStatusLabels: Record<FeedbackStatus, string> = {
  new: 'Новое',
  'in-progress': 'В обработке',
  answered: 'Есть ответ',
}

export const mockFeedbacks: Feedback[] = [
  {
    id: 1,
    userId: 1,
    userName: 'Олеся Иванова',
    topic: 'Удобная анкета',
    type: 'site-review',
    text: 'Анкета понятная, вопросы легко проходить. Особенно удобно, что можно переходить между вопросами по номерам.',
    rating: 5,
    status: 'answered',
    createdAt: '2026-05-07T13:15:00.000Z',
    answer: 'Спасибо за отзыв. Мы рады, что анкета получилась удобной.',
    answeredAt: '2026-05-08T10:20:00.000Z',
  },
  {
    id: 2,
    userId: 1,
    userName: 'Олеся Иванова',
    topic: 'Добавить больше творческих хобби',
    type: 'suggestion',
    text: 'Хотелось бы видеть больше вариантов творческих хобби, например лепку, каллиграфию и цифровую иллюстрацию.',
    rating: 4,
    status: 'in-progress',
    createdAt: '2026-05-10T16:40:00.000Z',
  },
  {
    id: 3,
    userId: 2,
    userName: 'Анна Смирнова',
    topic: 'Рекомендации подошли',
    type: 'recommendation-review',
    text: 'После анкеты мне предложили фотографию и рисование. Оба варианта действительно подходят под мои интересы.',
    rating: 5,
    status: 'new',
    createdAt: '2026-05-11T09:30:00.000Z',
  },
]