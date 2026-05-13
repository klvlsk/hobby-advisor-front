import {
  mockNotifications,
  type AppNotification,
  type NotificationUser,
} from '@/mock/notifications'

const NOTIFICATIONS_STORAGE_KEY = 'hobby-advisor-notifications'
const REQUEST_DELAY = 300

const wait = () => {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, REQUEST_DELAY)
  })
}

const getAllNotificationsFromStorage = (): AppNotification[] => {
  const savedNotifications = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY)

  if (!savedNotifications) {
    localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(mockNotifications))
    return mockNotifications
  }

  try {
    const parsedNotifications = JSON.parse(savedNotifications)

    if (!Array.isArray(parsedNotifications)) {
      localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(mockNotifications))
      return mockNotifications
    }

    return parsedNotifications as AppNotification[]
  } catch {
    localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(mockNotifications))
    return mockNotifications
  }
}

const saveAllNotificationsToStorage = (notifications: AppNotification[]) => {
  localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(notifications))
}

const sortNotificationsByDate = (notifications: AppNotification[]) => {
  return [...notifications].sort((firstNotification, secondNotification) => {
    return new Date(secondNotification.createdAt).getTime() - new Date(firstNotification.createdAt).getTime()
  })
}

const createNotificationId = (notifications: AppNotification[]) => {
  const maxId = notifications.reduce((currentMaxId, notification) => {
    return Math.max(currentMaxId, notification.id)
  }, 0)

  return maxId + 1
}

const createNotificationUser = (user: NotificationUser): NotificationUser => {
  return {
    id: user.id,
    fullName: user.fullName,
    username: user.username,
    city: user.city,
    email: user.email,
    phone: user.phone,
    hobbies: user.hobbies,
  }
}

const getSharedHobbies = (
  firstUserHobbies: string[],
  secondUserHobbies: string[],
) => {
  return firstUserHobbies.filter((firstUserHobby) => {
    return secondUserHobbies.some((secondUserHobby) => {
      return secondUserHobby.trim().toLowerCase() === firstUserHobby.trim().toLowerCase()
    })
  })
}

export const getUserNotifications = async (userId: number | null) => {
  await wait()

  if (!userId) {
    return []
  }

  const allNotifications = getAllNotificationsFromStorage()

  return sortNotificationsByDate(
    allNotifications.filter((notification) => {
      return notification.recipientUserId === userId
    }),
  )
}

export const markUserNotificationAsRead = async (
  notificationId: number,
  userId: number | null,
) => {
  await wait()

  if (!userId) {
    throw new Error('Войдите в аккаунт, чтобы изменить уведомление.')
  }

  const allNotifications = getAllNotificationsFromStorage()

  const updatedNotifications = allNotifications.map((notification) => {
    if (notification.id !== notificationId || notification.recipientUserId !== userId) {
      return notification
    }

    if (notification.status !== 'new') {
      return notification
    }

    return {
      ...notification,
      status: 'read' as const,
    }
  })

  saveAllNotificationsToStorage(updatedNotifications)

  return getUserNotifications(userId)
}

export const sendFriendRequestNotification = async (
  recipientUser: NotificationUser,
  currentUser: NotificationUser | null,
) => {
  await wait()

  if (!currentUser) {
    throw new Error('Войдите в аккаунт, чтобы отправить заявку.')
  }

  if (recipientUser.id === currentUser.id) {
    throw new Error('Нельзя отправить заявку самому себе.')
  }

  const allNotifications = getAllNotificationsFromStorage()

  const existingRequest = allNotifications.find((notification) => {
    return notification.type === 'friend-request' &&
      notification.recipientUserId === recipientUser.id &&
      notification.sender?.id === currentUser.id &&
      (notification.status === 'new' || notification.status === 'accepted')
  })

  if (existingRequest) {
    throw new Error('Заявка этому пользователю уже отправлена.')
  }

  const sender = createNotificationUser(currentUser)

  const newNotification: AppNotification = {
    id: createNotificationId(allNotifications),
    recipientUserId: recipientUser.id,
    type: 'friend-request',
    status: 'new',
    title: 'Новая заявка в друзья',
    text: 'Пользователь хочет добавить вас в друзья и открыть возможность обмена контактами.',
    createdAt: new Date().toISOString(),
    sender,
    sharedHobbies: getSharedHobbies(currentUser.hobbies, recipientUser.hobbies),
    isContactsAvailable: false,
  }

  saveAllNotificationsToStorage([
    newNotification,
    ...allNotifications,
  ])

  return newNotification
}

export const declineFriendRequestNotification = async (
  notificationId: number,
  userId: number | null,
) => {
  await wait()

  if (!userId) {
    throw new Error('Войдите в аккаунт, чтобы отклонить заявку.')
  }

  const allNotifications = getAllNotificationsFromStorage()

  const foundNotification = allNotifications.find((notification) => {
    return notification.id === notificationId && notification.recipientUserId === userId
  })

  if (!foundNotification || foundNotification.type !== 'friend-request') {
    throw new Error('Заявка в друзья не найдена.')
  }

  const updatedNotifications = allNotifications.map((notification) => {
    if (notification.id !== notificationId || notification.recipientUserId !== userId) {
      return notification
    }

    return {
      ...notification,
      status: 'declined' as const,
    }
  })

  saveAllNotificationsToStorage(updatedNotifications)

  return getUserNotifications(userId)
}

export const acceptFriendRequestNotification = async (
  notificationId: number,
  currentUser: NotificationUser | null,
) => {
  await wait()

  if (!currentUser) {
    throw new Error('Войдите в аккаунт, чтобы принять заявку.')
  }

  const allNotifications = getAllNotificationsFromStorage()

  const foundNotification = allNotifications.find((notification) => {
    return notification.id === notificationId && notification.recipientUserId === currentUser.id
  })

  if (!foundNotification || foundNotification.type !== 'friend-request' || !foundNotification.sender) {
    throw new Error('Заявка в друзья не найдена.')
  }

  if (foundNotification.status === 'accepted') {
    throw new Error('Эта заявка уже принята.')
  }

  const currentUserAsSender = createNotificationUser(currentUser)
  const senderUser = foundNotification.sender

  const updatedRequestNotifications = allNotifications.map((notification) => {
    if (notification.id !== notificationId || notification.recipientUserId !== currentUser.id) {
      return notification
    }

    return {
      ...notification,
      status: 'accepted' as const,
      isContactsAvailable: true,
    }
  })

  const acceptedNotification: AppNotification = {
    id: createNotificationId(updatedRequestNotifications),
    recipientUserId: senderUser.id,
    type: 'friend-accepted',
    status: 'new',
    title: 'Заявка в друзья принята',
    text: 'Пользователь принял вашу заявку. Контактные данные теперь доступны в уведомлении.',
    createdAt: new Date().toISOString(),
    sender: currentUserAsSender,
    sharedHobbies: getSharedHobbies(currentUser.hobbies, senderUser.hobbies),
    isContactsAvailable: true,
  }

  saveAllNotificationsToStorage([
    acceptedNotification,
    ...updatedRequestNotifications,
  ])

  return getUserNotifications(currentUser.id)
}

export type {
  AppNotification,
  NotificationUser,
}