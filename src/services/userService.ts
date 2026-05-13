import {
  mockUsers,
  type MockUser,
} from '@/mock/users'

const REGISTERED_USERS_STORAGE_KEY = 'hobby-advisor-registered-users'
const DELETED_USERS_STORAGE_KEY = 'hobby-advisor-deleted-user-ids'
const REQUEST_DELAY = 300

export interface AdminUser {
  id: number
  fullName: string
  username: string
  email: string
  phone: string
  city: string
  role: string
  createdAt: string
  hobbies: string[]
  friends?: number[]
}

type StoredUser = MockUser

const wait = () => {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, REQUEST_DELAY)
  })
}

const getArrayFromStorage = (key: string) => {
  const savedData = localStorage.getItem(key)

  if (!savedData) {
    return []
  }

  try {
    const parsedData = JSON.parse(savedData)

    if (!Array.isArray(parsedData)) {
      return []
    }

    return parsedData
  } catch {
    return []
  }
}

const saveArrayToStorage = (key: string, data: unknown[]) => {
  localStorage.setItem(key, JSON.stringify(data))
}

const getRegisteredUsersFromStorage = (): StoredUser[] => {
  return getArrayFromStorage(REGISTERED_USERS_STORAGE_KEY) as StoredUser[]
}

const saveRegisteredUsersToStorage = (users: StoredUser[]) => {
  saveArrayToStorage(REGISTERED_USERS_STORAGE_KEY, users)
}

const getDeletedUserIds = (): number[] => {
  return getArrayFromStorage(DELETED_USERS_STORAGE_KEY).filter((id) => {
    return typeof id === 'number'
  })
}

const saveDeletedUserIds = (ids: number[]) => {
  saveArrayToStorage(DELETED_USERS_STORAGE_KEY, ids)
}

const removePasswordFromUser = (user: StoredUser): AdminUser => {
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
    friends: user.friends,
  }
}

const sortUsersByDate = (users: AdminUser[]) => {
  return [...users].sort((firstUser, secondUser) => {
    return new Date(secondUser.createdAt).getTime() - new Date(firstUser.createdAt).getTime()
  })
}

export const getUsers = async (): Promise<AdminUser[]> => {
  await wait()

  const deletedUserIds = getDeletedUserIds()

  const users = [
    ...mockUsers,
    ...getRegisteredUsersFromStorage(),
  ].filter((user) => {
    return !deletedUserIds.includes(user.id)
  })

  return sortUsersByDate(users.map(removePasswordFromUser))
}

export const deleteUser = async (userId: number) => {
  await wait()

  const registeredUsers = getRegisteredUsersFromStorage()
  const updatedRegisteredUsers = registeredUsers.filter((user) => {
    return user.id !== userId
  })

  saveRegisteredUsersToStorage(updatedRegisteredUsers)

  const isMockUser = mockUsers.some((user) => {
    return user.id === userId
  })

  if (isMockUser) {
    const deletedUserIds = getDeletedUserIds()

    saveDeletedUserIds(Array.from(new Set([
      ...deletedUserIds,
      userId,
    ])))
  }

  return true
}