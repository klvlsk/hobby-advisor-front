import { defineStore } from 'pinia'
import {
  acceptFriendRequestNotification,
  declineFriendRequestNotification,
  getUserNotifications,
  markUserNotificationAsRead,
  sendFriendRequestNotification,
  type AppNotification,
  type NotificationUser,
} from '@/services/notificationService'

interface NotificationState {
  notifications: AppNotification[]
  isLoading: boolean
  errorMessage: string
  successMessage: string
}

const sortNotificationsByDate = (notifications: AppNotification[]) => {
  return [...notifications].sort((firstNotification, secondNotification) => {
    return new Date(secondNotification.createdAt).getTime() - new Date(firstNotification.createdAt).getTime()
  })
}

const getErrorText = (error: unknown) => {
  if (error instanceof Error) {
    return error.message
  }

  return 'Не удалось выполнить действие с уведомлением.'
}

export const useNotificationStore = defineStore('notification', {
  state: (): NotificationState => ({
    notifications: [],
    isLoading: false,
    errorMessage: '',
    successMessage: '',
  }),

  getters: {
    sortedNotifications: (state) => {
      return sortNotificationsByDate(state.notifications)
    },

    unreadNotificationsCount: (state) => {
      return state.notifications.filter((notification) => {
        return notification.status === 'new'
      }).length
    },

    friendRequestNotifications: (state) => {
      return sortNotificationsByDate(
        state.notifications.filter((notification) => {
          return notification.type === 'friend-request'
        }),
      )
    },
  },

  actions: {
    clearMessages() {
      this.errorMessage = ''
      this.successMessage = ''
    },

    async loadNotifications(userId: number | null) {
      this.isLoading = true
      this.clearMessages()

      try {
        const notifications = await getUserNotifications(userId)

        this.notifications = notifications

        return notifications
      } catch (error) {
        this.notifications = []
        this.errorMessage = getErrorText(error)

        return []
      } finally {
        this.isLoading = false
      }
    },

    async markAsRead(notificationId: number, userId: number | null) {
      this.clearMessages()

      try {
        const notifications = await markUserNotificationAsRead(notificationId, userId)

        this.notifications = notifications
      } catch (error) {
        this.errorMessage = getErrorText(error)
      }
    },

    async sendFriendRequest(
      recipientUser: NotificationUser,
      currentUser: NotificationUser | null,
    ) {
      this.clearMessages()

      try {
        const notification = await sendFriendRequestNotification(recipientUser, currentUser)

        this.successMessage = 'Заявка в друзья отправлена.'

        return notification
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return null
      }
    },

    async declineFriendRequest(notificationId: number, userId: number | null) {
      this.clearMessages()

      try {
        const notifications = await declineFriendRequestNotification(notificationId, userId)

        this.notifications = notifications
        this.successMessage = 'Заявка в друзья отклонена.'
      } catch (error) {
        this.errorMessage = getErrorText(error)
      }
    },

    async acceptFriendRequest(
      notificationId: number,
      currentUser: NotificationUser | null,
    ) {
      this.clearMessages()

      try {
        const notifications = await acceptFriendRequestNotification(notificationId, currentUser)

        this.notifications = notifications
        this.successMessage = 'Заявка в друзья принята. Контактные данные открыты для пользователя.'
      } catch (error) {
        this.errorMessage = getErrorText(error)
      }
    },
  },
})

export type {
  AppNotification,
  NotificationUser,
}