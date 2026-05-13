export type MockUserRole = 'user' | 'admin'

export interface MockUser {
  id: number
  fullName: string
  username: string
  email: string
  phone: string
  city: string
  role: MockUserRole
  hobbies: string[]
  friends: number[]
  createdAt: string
  password: string
}

export const mockUsers: MockUser[] = [
  {
    id: 1,
    fullName: 'Анна Сергеева',
    username: 'anna_hobby',
    email: 'anna@example.com',
    phone: '+7 900 111 22 33',
    city: 'Москва',
    role: 'user',
    hobbies: [
      'Фотография',
      'Йога',
      'Рисование',
    ],
    friends: [2],
    createdAt: '2026-03-12T10:00:00.000Z',
    password: '123456',
  },
  {
    id: 2,
    fullName: 'Иван Петров',
    username: 'ivan_active',
    email: 'ivan@example.com',
    phone: '+7 901 222 33 44',
    city: 'Санкт-Петербург',
    role: 'user',
    hobbies: [
      'Бег',
      'Настольные игры',
      'Кулинария',
    ],
    friends: [1],
    createdAt: '2026-03-20T13:30:00.000Z',
    password: '123456',
  },
  {
    id: 3,
    fullName: 'Администратор Hobby Advisor',
    username: 'admin',
    email: 'admin@example.com',
    phone: '+7 999 000 00 00',
    city: 'Москва',
    role: 'admin',
    hobbies: [],
    friends: [],
    createdAt: '2026-02-01T09:00:00.000Z',
    password: 'admin123',
  },
]