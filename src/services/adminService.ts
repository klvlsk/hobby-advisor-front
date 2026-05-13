import type { SocialPost } from '@/mock/posts'
import {
  mockBlockedContacts,
  type BlockedContact,
  type BlockedContactType,
} from '@/mock/adminData'
import {
  mockFeedbacks,
  type Feedback,
} from '@/mock/feedbacks'
import { mockAdminNotifications } from '@/mock/notifications'
import {
  deleteUser,
  getUsers,
  type AdminUser,
} from '@/services/userService'

const SOCIAL_POSTS_STORAGE_KEY = 'hobby-advisor-social-posts'
const BLOCKED_CONTACTS_STORAGE_KEY = 'hobby-advisor-blocked-contacts'
const FEEDBACKS_STORAGE_KEY = 'hobby-advisor-feedbacks'
const COMPLAINTS_STORAGE_KEY = 'hobby-advisor-complaints'
const ADMIN_SYSTEM_NOTIFICATIONS_STORAGE_KEY = 'hobby-advisor-admin-system-notifications'
const READ_ADMIN_NOTIFICATIONS_STORAGE_KEY = 'hobby-advisor-read-admin-notifications'
const REQUEST_DELAY = 300

export type AdminNotificationType =
  | 'post-moderation'
  | 'feedback'
  | 'complaint'
  | 'system'

export type AdminNotificationStatus =
  | 'new'
  | 'read'

export interface AdminNotification {
  id: string
  type: AdminNotificationType
  status: AdminNotificationStatus
  title: string
  text: string
  createdAt: string
  sourceLabel?: string
  relatedSection?: string
}

export interface AdminStats {
  usersCount: number
  pendingPostsCount: number
  approvedPostsCount: number
  rejectedPostsCount: number
  blockedContactsCount: number
  adminNotificationsCount: number
  feedbacksCount: number
  newFeedbacksCount: number
}

export interface BlockUserPayload {
  user: AdminUser
  blockEmail: boolean
  blockPhone: boolean
  reason: string
}

export interface AdminDashboardData {
  stats: AdminStats
  users: AdminUser[]
  pendingPosts: SocialPost[]
  blockedContacts: BlockedContact[]
  feedbacks: Feedback[]
  adminNotifications: AdminNotification[]
}

const defaultStats: AdminStats = {
  usersCount: 0,
  pendingPostsCount: 0,
  approvedPostsCount: 0,
  rejectedPostsCount: 0,
  blockedContactsCount: 0,
  adminNotificationsCount: 0,
  feedbacksCount: 0,
  newFeedbacksCount: 0,
}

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

const getPostsFromStorage = (): SocialPost[] => {
  return getArrayFromStorage(SOCIAL_POSTS_STORAGE_KEY) as SocialPost[]
}

const savePostsToStorage = (posts: SocialPost[]) => {
  saveArrayToStorage(SOCIAL_POSTS_STORAGE_KEY, posts)
}

const getBlockedContactsFromStorage = (): BlockedContact[] => {
  const savedBlockedContacts = getArrayFromStorage(BLOCKED_CONTACTS_STORAGE_KEY) as BlockedContact[]

  if (savedBlockedContacts.length > 0) {
    return savedBlockedContacts
  }

  saveArrayToStorage(BLOCKED_CONTACTS_STORAGE_KEY, mockBlockedContacts)

  return mockBlockedContacts
}

const saveBlockedContactsToStorage = (blockedContacts: BlockedContact[]) => {
  saveArrayToStorage(BLOCKED_CONTACTS_STORAGE_KEY, blockedContacts)
}

const getFeedbacksFromStorage = (): Feedback[] => {
  const savedFeedbacks = getArrayFromStorage(FEEDBACKS_STORAGE_KEY) as Feedback[]

  if (savedFeedbacks.length > 0) {
    return savedFeedbacks
  }

  saveArrayToStorage(FEEDBACKS_STORAGE_KEY, mockFeedbacks)

  return mockFeedbacks
}

const saveFeedbacksToStorage = (feedbacks: Feedback[]) => {
  saveArrayToStorage(FEEDBACKS_STORAGE_KEY, feedbacks)
}

const getAdminSystemNotificationsFromStorage = () => {
  const savedNotifications = getArrayFromStorage(ADMIN_SYSTEM_NOTIFICATIONS_STORAGE_KEY)

  if (savedNotifications.length > 0) {
    return savedNotifications
  }

  const systemNotifications = mockAdminNotifications.filter((notification) => {
    return notification.type === 'system'
  })

  saveArrayToStorage(ADMIN_SYSTEM_NOTIFICATIONS_STORAGE_KEY, systemNotifications)

  return systemNotifications
}

const sortPostsByDate = (posts: SocialPost[]) => {
  return [...posts].sort((firstPost, secondPost) => {
    return new Date(secondPost.createdAt).getTime() - new Date(firstPost.createdAt).getTime()
  })
}

const sortBlockedContactsByDate = (blockedContacts: BlockedContact[]) => {
  return [...blockedContacts].sort((firstContact, secondContact) => {
    return new Date(secondContact.createdAt).getTime() - new Date(firstContact.createdAt).getTime()
  })
}

const sortFeedbacksByDate = (feedbacks: Feedback[]) => {
  return [...feedbacks].sort((firstFeedback, secondFeedback) => {
    return new Date(secondFeedback.createdAt).getTime() - new Date(firstFeedback.createdAt).getTime()
  })
}

const getReadAdminNotificationIds = (): string[] => {
  return getArrayFromStorage(READ_ADMIN_NOTIFICATIONS_STORAGE_KEY).filter((id) => {
    return typeof id === 'string'
  })
}

const saveReadAdminNotificationIds = (ids: string[]) => {
  saveArrayToStorage(READ_ADMIN_NOTIFICATIONS_STORAGE_KEY, ids)
}

const getStringValue = (
  value: unknown,
  fallback: string,
) => {
  if (typeof value === 'string' && value.trim()) {
    return value
  }

  return fallback
}

const getNumberValue = (
  value: unknown,
  fallback: number,
) => {
  if (typeof value === 'number') {
    return value
  }

  return fallback
}

const getNotificationStatus = (
  notificationId: string,
  defaultStatus: AdminNotificationStatus = 'new',
): AdminNotificationStatus => {
  const readIds = getReadAdminNotificationIds()

  if (readIds.includes(notificationId)) {
    return 'read'
  }

  return defaultStatus
}

const sortAdminNotificationsByDate = (notifications: AdminNotification[]) => {
  return [...notifications].sort((firstNotification, secondNotification) => {
    return new Date(secondNotification.createdAt).getTime() - new Date(firstNotification.createdAt).getTime()
  })
}

const buildPostModerationNotifications = (): AdminNotification[] => {
  return getPostsFromStorage()
    .filter((post) => {
      return post.status === 'pending'
    })
    .map((post) => {
      const notificationId = `post-${getNumberValue(post.id, Date.now())}`

      return {
        id: notificationId,
        type: 'post-moderation' as const,
        status: getNotificationStatus(notificationId),
        title: 'Новый пост на модерацию',
        text: `Пользователь @${getStringValue(post.authorUsername, 'unknown')} отправил пост «${getStringValue(post.title, 'Без названия')}».`,
        createdAt: getStringValue(post.createdAt, new Date().toISOString()),
        sourceLabel: `@${getStringValue(post.authorUsername, 'unknown')}`,
        relatedSection: '#moderation',
      }
    })
}

const buildFeedbackNotifications = (): AdminNotification[] => {
  return getFeedbacksFromStorage()
    .filter((feedback) => {
      return feedback.status === 'new'
    })
    .map((feedback) => {
      const notificationId = `feedback-${getNumberValue(feedback.id, Date.now())}`

      return {
        id: notificationId,
        type: 'feedback' as const,
        status: getNotificationStatus(notificationId),
        title: 'Новый отзыв',
        text: `Пользователь ${getStringValue(feedback.userName, 'Гость')} отправил обращение «${getStringValue(feedback.topic, 'Без темы')}».`,
        createdAt: getStringValue(feedback.createdAt, new Date().toISOString()),
        sourceLabel: getStringValue(feedback.userName, 'Гость'),
        relatedSection: '#feedbacks',
      }
    })
}

const buildComplaintNotifications = (): AdminNotification[] => {
  const complaints = getArrayFromStorage(COMPLAINTS_STORAGE_KEY)

  return complaints
    .filter((complaint) => {
      return complaint.status !== 'resolved'
    })
    .map((complaint) => {
      const notificationId = `complaint-${getNumberValue(complaint.id, Date.now())}`

      return {
        id: notificationId,
        type: 'complaint' as const,
        status: getNotificationStatus(notificationId),
        title: 'Новая жалоба',
        text: getStringValue(complaint.text, 'Поступила новая жалоба от пользователя.'),
        createdAt: getStringValue(complaint.createdAt, new Date().toISOString()),
        sourceLabel: getStringValue(complaint.authorUsername, 'Пользователь'),
        relatedSection: '#admin-notifications',
      }
    })
}

const buildSystemNotifications = (): AdminNotification[] => {
  return getAdminSystemNotificationsFromStorage().map((notification) => {
    const notificationId = `system-${getNumberValue(notification.id, Date.now())}`
    const defaultStatus = notification.status === 'read' ? 'read' : 'new'

    return {
      id: notificationId,
      type: 'system' as const,
      status: getNotificationStatus(notificationId, defaultStatus),
      title: getStringValue(notification.title, 'Системное уведомление'),
      text: getStringValue(notification.text, 'Системное событие администратора.'),
      createdAt: getStringValue(notification.createdAt, new Date().toISOString()),
      sourceLabel: getStringValue(notification.sourceLabel, 'Система'),
      relatedSection: getStringValue(notification.relatedSection, '#dashboard'),
    }
  })
}

const buildAdminNotifications = () => {
  return sortAdminNotificationsByDate([
    ...buildPostModerationNotifications(),
    ...buildFeedbackNotifications(),
    ...buildComplaintNotifications(),
    ...buildSystemNotifications(),
  ])
}

const getPendingPosts = () => {
  return sortPostsByDate(
    getPostsFromStorage().filter((post) => {
      return post.status === 'pending'
    }),
  )
}

const normalizeContactValue = (value: string) => {
  return value.trim().toLowerCase()
}

const createBlockedContactId = (blockedContacts: BlockedContact[]) => {
  const maxId = blockedContacts.reduce((currentMaxId, blockedContact) => {
    return Math.max(currentMaxId, blockedContact.id)
  }, 0)

  return maxId + 1
}

const createBlockedContact = (
  type: BlockedContactType,
  value: string,
  reason: string,
  blockedContacts: BlockedContact[],
): BlockedContact | null => {
  const preparedValue = value.trim()

  if (!preparedValue) {
    return null
  }

  const isAlreadyBlocked = blockedContacts.some((blockedContact) => {
    return blockedContact.type === type &&
      normalizeContactValue(blockedContact.value) === normalizeContactValue(preparedValue)
  })

  if (isAlreadyBlocked) {
    return null
  }

  return {
    id: createBlockedContactId(blockedContacts),
    type,
    value: preparedValue,
    reason,
    createdAt: new Date().toISOString(),
  }
}

export const getAdminDashboardData = async (): Promise<AdminDashboardData> => {
  await wait()

  const posts = getPostsFromStorage()
  const users = await getUsers()
  const blockedContacts = sortBlockedContactsByDate(getBlockedContactsFromStorage())
  const feedbacks = sortFeedbacksByDate(getFeedbacksFromStorage())
  const adminNotifications = buildAdminNotifications()

  const stats: AdminStats = {
    usersCount: users.length,

    pendingPostsCount: posts.filter((post) => {
      return post.status === 'pending'
    }).length,

    approvedPostsCount: posts.filter((post) => {
      return post.status === 'approved' || !post.status
    }).length,

    rejectedPostsCount: posts.filter((post) => {
      return post.status === 'rejected'
    }).length,

    blockedContactsCount: blockedContacts.length,

    adminNotificationsCount: adminNotifications.filter((notification) => {
      return notification.status === 'new'
    }).length,

    feedbacksCount: feedbacks.length,

    newFeedbacksCount: feedbacks.filter((feedback) => {
      return feedback.status === 'new'
    }).length,
  }

  return {
    stats,
    users,
    pendingPosts: getPendingPosts(),
    blockedContacts,
    feedbacks,
    adminNotifications,
  }
}

export const getDefaultAdminStats = () => {
  return {
    ...defaultStats,
  }
}

export const removeUser = async (userId: number) => {
  await deleteUser(userId)

  return getAdminDashboardData()
}

export const blockUserContacts = async (payload: BlockUserPayload) => {
  await wait()

  const preparedReason = payload.reason.trim()

  if (!payload.blockEmail && !payload.blockPhone) {
    throw new Error('Выберите email или телефон для блокировки.')
  }

  if (!preparedReason) {
    throw new Error('Укажите причину блокировки.')
  }

  const blockedContacts = getBlockedContactsFromStorage()
  const newBlockedContacts: BlockedContact[] = []

  if (payload.blockEmail) {
    const blockedEmail = createBlockedContact(
      'email',
      payload.user.email,
      preparedReason,
      [
        ...blockedContacts,
        ...newBlockedContacts,
      ],
    )

    if (blockedEmail) {
      newBlockedContacts.push(blockedEmail)
    }
  }

  if (payload.blockPhone) {
    const blockedPhone = createBlockedContact(
      'phone',
      payload.user.phone,
      preparedReason,
      [
        ...blockedContacts,
        ...newBlockedContacts,
      ],
    )

    if (blockedPhone) {
      newBlockedContacts.push(blockedPhone)
    }
  }

  if (newBlockedContacts.length === 0) {
    throw new Error('Выбранные контакты уже находятся в списке блокировок.')
  }

  saveBlockedContactsToStorage([
    ...newBlockedContacts,
    ...blockedContacts,
  ])

  return getAdminDashboardData()
}

export const removeBlockedContact = async (blockedContactId: number) => {
  await wait()

  const blockedContacts = getBlockedContactsFromStorage()

  saveBlockedContactsToStorage(
    blockedContacts.filter((blockedContact) => {
      return blockedContact.id !== blockedContactId
    }),
  )

  return getAdminDashboardData()
}

export const approvePost = async (postId: number) => {
  await wait()

  const posts = getPostsFromStorage()

  savePostsToStorage(
    posts.map((post) => {
      if (post.id !== postId) {
        return post
      }

      return {
        ...post,
        status: 'approved' as const,
      }
    }),
  )

  return getAdminDashboardData()
}

export const rejectPost = async (postId: number) => {
  await wait()

  const posts = getPostsFromStorage()

  savePostsToStorage(
    posts.map((post) => {
      if (post.id !== postId) {
        return post
      }

      return {
        ...post,
        status: 'rejected' as const,
      }
    }),
  )

  return getAdminDashboardData()
}

export const deletePost = async (postId: number) => {
  await wait()

  const posts = getPostsFromStorage()

  savePostsToStorage(
    posts.filter((post) => {
      return post.id !== postId
    }),
  )

  return getAdminDashboardData()
}

export const markAdminNotificationAsRead = async (notificationId: string) => {
  await wait()

  const readIds = getReadAdminNotificationIds()

  if (!readIds.includes(notificationId)) {
    saveReadAdminNotificationIds([
      ...readIds,
      notificationId,
    ])
  }

  return getAdminDashboardData()
}

export const markAllAdminNotificationsAsRead = async (notificationIds: string[]) => {
  await wait()

  const readIds = getReadAdminNotificationIds()

  saveReadAdminNotificationIds(Array.from(new Set([
    ...readIds,
    ...notificationIds,
  ])))

  return getAdminDashboardData()
}

export const setFeedbackInProgress = async (feedbackId: number) => {
  await wait()

  const feedbacks = getFeedbacksFromStorage()

  const targetFeedback = feedbacks.find((feedback) => {
    return feedback.id === feedbackId
  })

  if (!targetFeedback) {
    throw new Error('Обращение не найдено.')
  }

  if (targetFeedback.status === 'answered') {
    throw new Error('На это обращение уже отправлен ответ.')
  }

  saveFeedbacksToStorage(
    feedbacks.map((feedback) => {
      if (feedback.id !== feedbackId) {
        return feedback
      }

      return {
        ...feedback,
        status: 'in-progress' as const,
      }
    }),
  )

  return getAdminDashboardData()
}

export const answerFeedback = async (
  feedbackId: number,
  answer: string,
) => {
  await wait()

  const preparedAnswer = answer.trim()

  if (!preparedAnswer) {
    throw new Error('Введите текст ответа.')
  }

  const feedbacks = getFeedbacksFromStorage()

  const targetFeedback = feedbacks.find((feedback) => {
    return feedback.id === feedbackId
  })

  if (!targetFeedback) {
    throw new Error('Обращение не найдено.')
  }

  saveFeedbacksToStorage(
    feedbacks.map((feedback) => {
      if (feedback.id !== feedbackId) {
        return feedback
      }

      return {
        ...feedback,
        status: 'answered' as const,
        answer: preparedAnswer,
        answeredAt: new Date().toISOString(),
      }
    }),
  )

  return getAdminDashboardData()
}

export type {
  AdminUser,
  BlockedContact,
  Feedback,
  SocialPost,
}