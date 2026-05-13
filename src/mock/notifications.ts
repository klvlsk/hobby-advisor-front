export type NotificationType =
  | 'friend-request'
  | 'friend-accepted'
  | 'system'
  | 'feedback-reply'

export type NotificationStatus =
  | 'new'
  | 'read'
  | 'accepted'
  | 'declined'

export interface NotificationUser {
  id: number
  fullName: string
  username: string
  city: string
  email: string
  phone: string
  hobbies: string[]
}

export interface AppNotification {
  id: number
  recipientUserId: number
  type: NotificationType
  status: NotificationStatus
  title: string
  text: string
  createdAt: string
  sender?: NotificationUser
  sharedHobbies?: string[]
  isContactsAvailable?: boolean
}

export type AdminMockNotificationType =
  | 'post-moderation'
  | 'feedback'
  | 'complaint'
  | 'system'

export type AdminMockNotificationStatus =
  | 'new'
  | 'read'

export interface AdminMockNotification {
  id: number
  type: AdminMockNotificationType
  status: AdminMockNotificationStatus
  title: string
  text: string
  createdAt: string
  sourceLabel?: string
  relatedSection?: string
}

export const mockNotifications: AppNotification[] = [
  {
    id: 1,
    recipientUserId: 1,
    type: 'friend-request',
    status: 'new',
    title: 'Новая заявка в друзья',
    text: 'Пользователь хочет добавить вас в друзья и открыть возможность обмена контактами.',
    createdAt: '2026-05-11T12:30:00.000Z',
    sender: {
      id: 2,
      fullName: 'Анна Смирнова',
      username: 'anna_creative',
      city: 'Москва',
      email: 'anna.creative@example.com',
      phone: '+7 900 111 22 33',
      hobbies: [
        'Рисование',
        'Фотография',
        'Рукоделие',
      ],
    },
    sharedHobbies: [
      'Фотография',
      'Рисование',
    ],
    isContactsAvailable: false,
  },
  {
    id: 2,
    recipientUserId: 1,
    type: 'friend-accepted',
    status: 'read',
    title: 'Заявка в друзья принята',
    text: 'Пользователь принял вашу заявку. Контактные данные теперь доступны в уведомлении.',
    createdAt: '2026-05-10T17:15:00.000Z',
    sender: {
      id: 3,
      fullName: 'Илья Котов',
      username: 'run_ilya',
      city: 'Санкт-Петербург',
      email: 'ilya.run@example.com',
      phone: '+7 901 222 33 44',
      hobbies: [
        'Бег',
        'Пешие прогулки',
        'Йога',
      ],
    },
    sharedHobbies: [
      'Бег',
      'Пешие прогулки',
    ],
    isContactsAvailable: true,
  },
  {
    id: 3,
    recipientUserId: 1,
    type: 'system',
    status: 'new',
    title: 'Рекомендации обновлены',
    text: 'После прохождения анкеты для вас сформирован новый список подходящих хобби.',
    createdAt: '2026-05-09T09:40:00.000Z',
  },
  {
    id: 4,
    recipientUserId: 1,
    type: 'feedback-reply',
    status: 'read',
    title: 'Ответ на обращение',
    text: 'Спасибо за отзыв. Ваше предложение по улучшению анкеты принято к рассмотрению.',
    createdAt: '2026-05-08T14:05:00.000Z',
  },
  {
    id: 5,
    recipientUserId: 2,
    type: 'friend-accepted',
    status: 'new',
    title: 'Заявка в друзья принята',
    text: 'Пользователь принял вашу заявку. Контактные данные теперь доступны в уведомлении.',
    createdAt: '2026-05-11T13:00:00.000Z',
    sender: {
      id: 1,
      fullName: 'Олеся Иванова',
      username: 'olesya_hobby',
      city: 'Казань',
      email: 'olesya@example.com',
      phone: '+7 902 333 44 55',
      hobbies: [
        'Фотография',
        'Кулинария',
        'Настольные игры',
      ],
    },
    sharedHobbies: [
      'Фотография',
      'Рисование',
    ],
    isContactsAvailable: true,
  },
]

export const mockAdminNotifications: AdminMockNotification[] = [
  {
    id: 1,
    type: 'system',
    status: 'read',
    title: 'Системное уведомление',
    text: 'Админ-панель активна и получает события сайта.',
    createdAt: '2026-05-12T10:00:00.000Z',
    sourceLabel: 'Система',
    relatedSection: '#dashboard',
  },
  {
    id: 2,
    type: 'post-moderation',
    status: 'new',
    title: 'Новый пост на модерацию',
    text: 'Пользователь отправил публикацию, которая ожидает проверки администратора.',
    createdAt: '2026-05-12T11:20:00.000Z',
    sourceLabel: 'Социальная страница',
    relatedSection: '#moderation',
  },
  {
    id: 3,
    type: 'feedback',
    status: 'new',
    title: 'Новое обращение пользователя',
    text: 'Пользователь отправил обращение через форму обратной связи.',
    createdAt: '2026-05-12T12:05:00.000Z',
    sourceLabel: 'Обратная связь',
    relatedSection: '#feedbacks',
  },
  {
    id: 4,
    type: 'complaint',
    status: 'new',
    title: 'Новая жалоба',
    text: 'Поступила жалоба на пользовательский контент.',
    createdAt: '2026-05-12T13:30:00.000Z',
    sourceLabel: 'Сообщество',
    relatedSection: '#admin-notifications',
  },
]