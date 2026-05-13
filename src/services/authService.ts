import { mockUsers } from '@/mock/users'
import {
  mockBlockedContacts,
  type BlockedContact,
} from '@/mock/adminData'

const CURRENT_USER_STORAGE_KEY = 'hobby-advisor-current-user'
const REGISTERED_USERS_STORAGE_KEY = 'hobby-advisor-registered-users'
const BLOCKED_CONTACTS_STORAGE_KEY = 'hobby-advisor-blocked-contacts'
const REQUEST_DELAY = 300

export interface AuthUser {
  id: number
  fullName: string
  username: string
  email: string
  phone: string
  city: string
  role: 'user' | 'admin'
  createdAt: string
  hobbies: string[]
}

export interface LoginPayload {
  login: string
  password: string
}

export interface RegisterPayload {
  fullName: string
  username: string
  email: string
  phone: string
  city: string
  password: string
}

interface StoredAuthUser extends AuthUser {
  password: string
}

const wait = () => {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, REQUEST_DELAY)
  })
}

const normalizeEmail = (email: string) => {
  return email.trim().toLowerCase()
}

const normalizeUsername = (username: string) => {
  return username.trim().toLowerCase()
}

const normalizePhone = (phone: string) => {
  return phone.replace(/\D/g, '')
}

const getUsersFromStorage = (): StoredAuthUser[] => {
  const savedUsers = localStorage.getItem(REGISTERED_USERS_STORAGE_KEY)

  if (!savedUsers) {
    return []
  }

  try {
    const parsedUsers = JSON.parse(savedUsers)

    if (!Array.isArray(parsedUsers)) {
      localStorage.removeItem(REGISTERED_USERS_STORAGE_KEY)
      return []
    }

    return parsedUsers as StoredAuthUser[]
  } catch {
    localStorage.removeItem(REGISTERED_USERS_STORAGE_KEY)
    return []
  }
}

const saveUsersToStorage = (users: StoredAuthUser[]) => {
  localStorage.setItem(REGISTERED_USERS_STORAGE_KEY, JSON.stringify(users))
}

const getBlockedContactsFromStorage = (): BlockedContact[] => {
  const savedBlockedContacts = localStorage.getItem(BLOCKED_CONTACTS_STORAGE_KEY)

  if (!savedBlockedContacts) {
    localStorage.setItem(BLOCKED_CONTACTS_STORAGE_KEY, JSON.stringify(mockBlockedContacts))
    return mockBlockedContacts
  }

  try {
    const parsedBlockedContacts = JSON.parse(savedBlockedContacts)

    if (!Array.isArray(parsedBlockedContacts)) {
      localStorage.setItem(BLOCKED_CONTACTS_STORAGE_KEY, JSON.stringify(mockBlockedContacts))
      return mockBlockedContacts
    }

    return parsedBlockedContacts as BlockedContact[]
  } catch {
    localStorage.setItem(BLOCKED_CONTACTS_STORAGE_KEY, JSON.stringify(mockBlockedContacts))
    return mockBlockedContacts
  }
}

const getAllUsers = () => {
  return [
    ...mockUsers,
    ...getUsersFromStorage(),
  ] as StoredAuthUser[]
}

const createUserId = (users: StoredAuthUser[]) => {
  const maxId = users.reduce((currentMaxId, user) => {
    return Math.max(currentMaxId, user.id)
  }, 0)

  return maxId + 1
}

const removePasswordFromUser = (user: StoredAuthUser): AuthUser => {
  return {
    id: user.id,
    fullName: user.fullName,
    username: user.username,
    email: user.email,
    phone: user.phone,
    city: user.city,
    role: user.role,
    createdAt: user.createdAt,
    hobbies: user.hobbies,
  }
}

const saveCurrentUser = (user: AuthUser) => {
  localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user))
}

const isEmailBlocked = (email: string) => {
  const preparedEmail = normalizeEmail(email)
  const blockedContacts = getBlockedContactsFromStorage()

  return blockedContacts.some((blockedContact) => {
    return blockedContact.type === 'email' &&
      normalizeEmail(blockedContact.value) === preparedEmail
  })
}

const isPhoneBlocked = (phone: string) => {
  const preparedPhone = normalizePhone(phone)
  const blockedContacts = getBlockedContactsFromStorage()

  return blockedContacts.some((blockedContact) => {
    return blockedContact.type === 'phone' &&
      normalizePhone(blockedContact.value) === preparedPhone
  })
}

export const getStoredCurrentUser = (): AuthUser | null => {
  const savedUser = localStorage.getItem(CURRENT_USER_STORAGE_KEY)

  if (!savedUser) {
    return null
  }

  try {
    return JSON.parse(savedUser) as AuthUser
  } catch {
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY)
    return null
  }
}

export const getCurrentUser = getStoredCurrentUser

export const loginUser = async (payload: LoginPayload): Promise<AuthUser> => {
  await wait()

  const preparedLogin = payload.login.trim().toLowerCase()
  const preparedPassword = payload.password

  const foundUser = getAllUsers().find((user) => {
    const emailMatches = normalizeEmail(user.email) === preparedLogin
    const usernameMatches = normalizeUsername(user.username) === preparedLogin

    return (emailMatches || usernameMatches) && user.password === preparedPassword
  })

  if (!foundUser) {
    throw new Error('Неверный email, ник или пароль.')
  }

  const userWithoutPassword = removePasswordFromUser(foundUser)

  saveCurrentUser(userWithoutPassword)

  return userWithoutPassword
}

export const registerUser = async (payload: RegisterPayload): Promise<AuthUser> => {
  await wait()

  const users = getAllUsers()
  const registeredUsers = getUsersFromStorage()

  const preparedFullName = payload.fullName.trim()
  const preparedUsername = payload.username.trim()
  const preparedEmail = payload.email.trim()
  const preparedPhone = payload.phone.trim()
  const preparedCity = payload.city.trim()
  const preparedPassword = payload.password

  if (isEmailBlocked(preparedEmail)) {
    throw new Error('Регистрация с этим email запрещена.')
  }

  if (isPhoneBlocked(preparedPhone)) {
    throw new Error('Регистрация с этим телефоном запрещена.')
  }

  const isEmailTaken = users.some((user) => {
    return normalizeEmail(user.email) === normalizeEmail(preparedEmail)
  })

  if (isEmailTaken) {
    throw new Error('Пользователь с таким email уже существует.')
  }

  const isUsernameTaken = users.some((user) => {
    return normalizeUsername(user.username) === normalizeUsername(preparedUsername)
  })

  if (isUsernameTaken) {
    throw new Error('Пользователь с таким ником уже существует.')
  }

  const isPhoneTaken = users.some((user) => {
    return normalizePhone(user.phone) === normalizePhone(preparedPhone)
  })

  if (isPhoneTaken) {
    throw new Error('Пользователь с таким телефоном уже существует.')
  }

  const newUser: StoredAuthUser = {
    id: createUserId(users),
    fullName: preparedFullName,
    username: preparedUsername,
    email: preparedEmail,
    phone: preparedPhone,
    city: preparedCity,
    role: 'user',
    createdAt: new Date().toISOString(),
    hobbies: [],
    password: preparedPassword,
  }

  saveUsersToStorage([
    newUser,
    ...registeredUsers,
  ])

  const userWithoutPassword = removePasswordFromUser(newUser)

  saveCurrentUser(userWithoutPassword)

  return userWithoutPassword
}

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_STORAGE_KEY)
}

export const getBlockedRegistrationContacts = () => {
  return getBlockedContactsFromStorage()
}