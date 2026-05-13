export type BlockedContactType =
  | 'email'
  | 'phone'

export interface BlockedContact {
  id: number
  type: BlockedContactType
  value: string
  reason: string
  createdAt: string
}

export const blockedContactTypeLabels: Record<BlockedContactType, string> = {
  email: 'Email',
  phone: 'Телефон',
}

export const mockBlockedContacts: BlockedContact[] = [
  {
    id: 1,
    type: 'email',
    value: 'blocked@example.com',
    reason: 'Нарушение правил сообщества',
    createdAt: '2026-05-09T12:30:00.000Z',
  },
  {
    id: 2,
    type: 'phone',
    value: '+7 900 000 00 00',
    reason: 'Повторная регистрация после удаления аккаунта',
    createdAt: '2026-05-10T14:15:00.000Z',
  },
]