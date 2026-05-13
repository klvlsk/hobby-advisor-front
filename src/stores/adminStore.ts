import { defineStore } from 'pinia'
import {
  answerFeedback,
  approvePost,
  blockUserContacts,
  deletePost,
  getAdminDashboardData,
  getDefaultAdminStats,
  markAdminNotificationAsRead,
  markAllAdminNotificationsAsRead,
  rejectPost,
  removeBlockedContact,
  removeUser,
  setFeedbackInProgress,
  type AdminDashboardData,
  type AdminNotification,
  type AdminStats,
  type AdminUser,
  type BlockUserPayload,
  type BlockedContact,
  type Feedback,
  type SocialPost,
} from '@/services/adminService'

export type AdminModerationPost = SocialPost

interface AdminState {
  stats: AdminStats
  users: AdminUser[]
  pendingPosts: AdminModerationPost[]
  blockedContacts: BlockedContact[]
  feedbacks: Feedback[]
  adminNotifications: AdminNotification[]
  selectedUser: AdminUser | null
  isBlockUserModalOpen: boolean
  isLoading: boolean
  errorMessage: string
  successMessage: string
}

const sortAdminNotificationsByDate = (notifications: AdminNotification[]) => {
  return [...notifications].sort((firstNotification, secondNotification) => {
    return new Date(secondNotification.createdAt).getTime() - new Date(firstNotification.createdAt).getTime()
  })
}

const getErrorText = (error: unknown) => {
  if (error instanceof Error) {
    return error.message
  }

  return 'Не удалось выполнить действие в админ-панели.'
}

export const useAdminStore = defineStore('admin', {
  state: (): AdminState => ({
    stats: getDefaultAdminStats(),
    users: [],
    pendingPosts: [],
    blockedContacts: [],
    feedbacks: [],
    adminNotifications: [],
    selectedUser: null,
    isBlockUserModalOpen: false,
    isLoading: false,
    errorMessage: '',
    successMessage: '',
  }),

  getters: {
    hasPendingPosts: (state) => {
      return state.stats.pendingPostsCount > 0
    },

    hasNewFeedbacks: (state) => {
      return state.stats.newFeedbacksCount > 0
    },

    hasAdminNotifications: (state) => {
      return state.stats.adminNotificationsCount > 0
    },

    sortedAdminNotifications: (state) => {
      return sortAdminNotificationsByDate(state.adminNotifications)
    },

    newAdminNotificationsCount: (state) => {
      return state.adminNotifications.filter((notification) => {
        return notification.status === 'new'
      }).length
    },
  },

  actions: {
    clearMessages() {
      this.errorMessage = ''
      this.successMessage = ''
    },

    applyAdminData(data: AdminDashboardData) {
      this.stats = data.stats
      this.users = data.users
      this.pendingPosts = data.pendingPosts
      this.blockedContacts = data.blockedContacts
      this.feedbacks = data.feedbacks
      this.adminNotifications = data.adminNotifications
    },

    async refreshAdminData() {
      const data = await getAdminDashboardData()

      this.applyAdminData(data)

      return data
    },

    async loadDashboardStats() {
      this.isLoading = true
      this.clearMessages()

      try {
        await this.refreshAdminData()

        return this.stats
      } catch (error) {
        this.stats = getDefaultAdminStats()
        this.users = []
        this.pendingPosts = []
        this.blockedContacts = []
        this.feedbacks = []
        this.adminNotifications = []
        this.errorMessage = getErrorText(error)

        return this.stats
      } finally {
        this.isLoading = false
      }
    },

    async loadUsers() {
      this.isLoading = true
      this.clearMessages()

      try {
        await this.refreshAdminData()

        return this.users
      } catch (error) {
        this.users = []
        this.errorMessage = getErrorText(error)

        return []
      } finally {
        this.isLoading = false
      }
    },

    async loadFeedbacks() {
      this.isLoading = true
      this.clearMessages()

      try {
        await this.refreshAdminData()

        return this.feedbacks
      } catch (error) {
        this.feedbacks = []
        this.errorMessage = getErrorText(error)

        return []
      } finally {
        this.isLoading = false
      }
    },

    async deleteUser(userId: number) {
      this.clearMessages()

      try {
        const data = await removeUser(userId)

        this.applyAdminData(data)
        this.successMessage = 'Пользователь удален.'

        return true
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return false
      }
    },

    openBlockUserModal(user: AdminUser) {
      this.selectedUser = user
      this.isBlockUserModalOpen = true
      this.clearMessages()
    },

    closeBlockUserModal() {
      this.selectedUser = null
      this.isBlockUserModalOpen = false
    },

    async blockUserContacts(payload: BlockUserPayload) {
      this.clearMessages()

      try {
        const data = await blockUserContacts(payload)

        this.applyAdminData(data)
        this.closeBlockUserModal()
        this.successMessage = 'Контактные данные пользователя заблокированы.'

        return true
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return false
      }
    },

    async removeBlockedContact(blockedContactId: number) {
      this.clearMessages()

      try {
        const data = await removeBlockedContact(blockedContactId)

        this.applyAdminData(data)
        this.successMessage = 'Контакт удален из списка блокировок.'

        return true
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return false
      }
    },

    async loadPendingPosts() {
      this.isLoading = true
      this.clearMessages()

      try {
        await this.refreshAdminData()

        return this.pendingPosts
      } catch (error) {
        this.pendingPosts = []
        this.errorMessage = getErrorText(error)

        return []
      } finally {
        this.isLoading = false
      }
    },

    async approvePost(postId: number) {
      this.clearMessages()

      try {
        const data = await approvePost(postId)

        this.applyAdminData(data)
        this.successMessage = 'Пост одобрен и опубликован на социальной странице.'

        return true
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return false
      }
    },

    async rejectPost(postId: number) {
      this.clearMessages()

      try {
        const data = await rejectPost(postId)

        this.applyAdminData(data)
        this.successMessage = 'Пост отклонен.'

        return true
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return false
      }
    },

    async deletePost(postId: number) {
      this.clearMessages()

      try {
        const data = await deletePost(postId)

        this.applyAdminData(data)
        this.successMessage = 'Пост удален.'

        return true
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return false
      }
    },

    async loadAdminNotifications() {
      this.isLoading = true
      this.clearMessages()

      try {
        await this.refreshAdminData()

        return this.adminNotifications
      } catch (error) {
        this.adminNotifications = []
        this.errorMessage = getErrorText(error)

        return []
      } finally {
        this.isLoading = false
      }
    },

    async markAdminNotificationAsRead(notificationId: string) {
      this.clearMessages()

      try {
        const data = await markAdminNotificationAsRead(notificationId)

        this.applyAdminData(data)
        this.successMessage = 'Уведомление отмечено как прочитанное.'

        return true
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return false
      }
    },

    async markAllAdminNotificationsAsRead() {
      this.clearMessages()

      try {
        const notificationIds = this.adminNotifications.map((notification) => {
          return notification.id
        })

        const data = await markAllAdminNotificationsAsRead(notificationIds)

        this.applyAdminData(data)
        this.successMessage = 'Все уведомления админа отмечены как прочитанные.'

        return true
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return false
      }
    },

    async setFeedbackInProgress(feedbackId: number) {
      this.clearMessages()

      try {
        const data = await setFeedbackInProgress(feedbackId)

        this.applyAdminData(data)
        this.successMessage = 'Обращение взято в обработку.'

        return true
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return false
      }
    },

    async answerFeedback(
      feedbackId: number,
      answer: string,
    ) {
      this.clearMessages()

      try {
        const data = await answerFeedback(feedbackId, answer)

        this.applyAdminData(data)
        this.successMessage = 'Ответ отправлен пользователю.'

        return true
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return false
      }
    },
  },
})

export type {
  AdminNotification,
  AdminStats,
  AdminUser,
  BlockUserPayload,
  BlockedContact,
  Feedback,
}