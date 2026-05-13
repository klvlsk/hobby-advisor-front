import { defineStore } from 'pinia'
import {
  createFeedback,
  getUserFeedbacks,
  type CreateFeedbackPayload,
  type Feedback,
  type FeedbackType,
} from '@/services/feedbackService'

interface FeedbackState {
  feedbacks: Feedback[]
  isLoading: boolean
  errorMessage: string
  successMessage: string
}

const getErrorText = (error: unknown) => {
  if (error instanceof Error) {
    return error.message
  }

  return 'Не удалось выполнить действие с обращениями.'
}

export const useFeedbackStore = defineStore('feedback', {
  state: (): FeedbackState => ({
    feedbacks: [],
    isLoading: false,
    errorMessage: '',
    successMessage: '',
  }),

  getters: {
    hasFeedbacks: (state) => {
      return state.feedbacks.length > 0
    },

    feedbacksCount: (state) => {
      return state.feedbacks.length
    },

    newFeedbacksCount: (state) => {
      return state.feedbacks.filter((feedback) => {
        return feedback.status === 'new'
      }).length
    },

    answeredFeedbacksCount: (state) => {
      return state.feedbacks.filter((feedback) => {
        return feedback.status === 'answered'
      }).length
    },
  },

  actions: {
    clearMessages() {
      this.errorMessage = ''
      this.successMessage = ''
    },

    async loadUserFeedbacks(userId: number | null) {
      this.isLoading = true
      this.clearMessages()

      try {
        const loadedFeedbacks = await getUserFeedbacks(userId)

        this.feedbacks = loadedFeedbacks

        return loadedFeedbacks
      } catch (error) {
        this.feedbacks = []
        this.errorMessage = getErrorText(error)

        return []
      } finally {
        this.isLoading = false
      }
    },

    async submitFeedback(payload: CreateFeedbackPayload) {
      this.isLoading = true
      this.clearMessages()

      try {
        const createdFeedback = await createFeedback(payload)

        this.feedbacks = [
          createdFeedback,
          ...this.feedbacks,
        ]

        this.successMessage = 'Обращение отправлено.'

        return createdFeedback
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return null
      } finally {
        this.isLoading = false
      }
    },

    resetFeedbacks() {
      this.feedbacks = []
      this.clearMessages()
    },
  },
})

export type {
  CreateFeedbackPayload,
  Feedback,
  FeedbackType,
}