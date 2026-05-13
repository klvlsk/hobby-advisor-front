export type PostStatus =
  | 'pending'
  | 'approved'
  | 'rejected'

export interface SocialPost {
  id: number
  authorName: string
  authorUsername: string
  authorAvatar: string
  authorCity: string
  title: string
  text: string
  category: string
  status: PostStatus
  createdAt: string
  likedUserIds: number[]
  commentsCount: number
}

export const postStatusLabels: Record<PostStatus, string> = {
  pending: 'Ожидает модерации',
  approved: 'Одобрен',
  rejected: 'Отклонен',
}

export const mockSocialPosts: SocialPost[] = [
  {
    id: 1,
    authorName: 'Анна Смирнова',
    authorUsername: 'anna_creative',
    authorAvatar: 'АС',
    authorCity: 'Москва',
    title: 'Как я начала рисовать каждый день',
    text: 'Сначала я просто делала маленькие наброски по 10 минут, а потом это стало привычкой. Рисование помогает мне отдыхать и лучше замечать детали вокруг.',
    category: 'Творчество',
    status: 'approved',
    createdAt: '2026-05-01T12:20:00.000Z',
    likedUserIds: [],
    commentsCount: 4,
  },
  {
    id: 2,
    authorName: 'Илья Котов',
    authorUsername: 'run_ilya',
    authorAvatar: 'ИК',
    authorCity: 'Санкт-Петербург',
    title: 'Бег как способ перезагрузиться',
    text: 'После нескольких недель регулярных пробежек я заметил, что стало проще концентрироваться. Главное — не гнаться за скоростью и начинать спокойно.',
    category: 'Спорт',
    status: 'approved',
    createdAt: '2026-05-03T09:45:00.000Z',
    likedUserIds: [],
    commentsCount: 7,
  },
  {
    id: 3,
    authorName: 'Мария Лебедева',
    authorUsername: 'maria_books',
    authorAvatar: 'МЛ',
    authorCity: 'Казань',
    title: 'Книжный клуб оказался лучше, чем я ожидала',
    text: 'Я думала, что чтение — это хобби только для одиночества, но обсуждения книг сделали его намного интереснее. Теперь каждую неделю жду встречи клуба.',
    category: 'Саморазвитие',
    status: 'approved',
    createdAt: '2026-05-04T18:10:00.000Z',
    likedUserIds: [],
    commentsCount: 3,
  },
  {
    id: 4,
    authorName: 'Дмитрий Орлов',
    authorUsername: 'photo_walks',
    authorAvatar: 'ДО',
    authorCity: 'Нижний Новгород',
    title: 'Фотопрогулки по городу',
    text: 'Фотография помогает смотреть на знакомые места по-новому. Даже обычная прогулка становится интереснее, если искать свет, линии и необычные детали.',
    category: 'Фото и видео',
    status: 'approved',
    createdAt: '2026-05-06T15:30:00.000Z',
    likedUserIds: [],
    commentsCount: 5,
  },
  {
    id: 5,
    authorName: 'Екатерина Волкова',
    authorUsername: 'home_cooking',
    authorAvatar: 'ЕВ',
    authorCity: 'Екатеринбург',
    title: 'Кулинария как спокойное хобби',
    text: 'Мне нравится, что результат виден сразу: выбрала рецепт, приготовила, попробовала. Это хобби хорошо переключает после учебы или работы.',
    category: 'Кулинария',
    status: 'approved',
    createdAt: '2026-05-08T11:05:00.000Z',
    likedUserIds: [],
    commentsCount: 2,
  },
  {
    id: 6,
    authorName: 'Павел Соколов',
    authorUsername: 'boardgame_pavel',
    authorAvatar: 'ПС',
    authorCity: 'Новосибирск',
    title: 'Настольные игры помогают знакомиться',
    text: 'Через настолки я нашел компанию, с которой теперь встречаюсь почти каждую неделю. Это отличный вариант, если хочется больше общения.',
    category: 'Общение',
    status: 'approved',
    createdAt: '2026-05-10T19:40:00.000Z',
    likedUserIds: [],
    commentsCount: 6,
  },
]