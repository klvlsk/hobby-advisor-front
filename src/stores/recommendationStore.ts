import { defineStore } from 'pinia'
import {
  clearLastRecommendations,
  createRecommendations,
  getHobbies,
  getLastRecommendations,
  type Hobby,
  type Recommendation,
  type RecommendationAnswers,
} from '@/services/recommendationService'

interface RecommendationState {
  hobbies: Hobby[]
  recommendations: Recommendation[]
  isLoading: boolean
  errorMessage: string
  successMessage: string
}

const getErrorText = (error: unknown) => {
  if (error instanceof Error) {
    return error.message
  }

  return 'Не удалось выполнить действие с рекомендациями.'
}

export const useRecommendationStore = defineStore('recommendation', {
  state: (): RecommendationState => ({
    hobbies: [],
    recommendations: [],
    isLoading: false,
    errorMessage: '',
    successMessage: '',
  }),

  getters: {
    hasRecommendations: (state) => {
      return state.recommendations.length > 0
    },

    recommendationsCount: (state) => {
      return state.recommendations.length
    },

    sortedRecommendations: (state) => {
      return [...state.recommendations].sort((firstRecommendation, secondRecommendation) => {
      return secondRecommendation.score - firstRecommendation.score
      })
    },

    topRecommendation: (state) => {
      const sortedRecommendations = [...state.recommendations].sort((firstRecommendation, secondRecommendation) => {
      return secondRecommendation.score - firstRecommendation.score
      })

      return sortedRecommendations[0] || null
    },

    hobbiesByCategory: (state) => {
      return state.hobbies.reduce<Record<string, Hobby[]>>((categories, hobby) => {
      const categoryHobbies = categories[hobby.category] || []

      categories[hobby.category] = [
          ...categoryHobbies,
          hobby,
      ]

      return categories
      }, {})
    },
  },

  actions: {
    clearMessages() {
      this.errorMessage = ''
      this.successMessage = ''
    },

    async loadHobbies() {
      this.isLoading = true
      this.clearMessages()

      try {
        const loadedHobbies = await getHobbies()

        this.hobbies = loadedHobbies

        return loadedHobbies
      } catch (error) {
        this.hobbies = []
        this.errorMessage = getErrorText(error)

        return []
      } finally {
        this.isLoading = false
      }
    },

    async loadLastRecommendations() {
      this.isLoading = true
      this.clearMessages()

      try {
        const loadedRecommendations = await getLastRecommendations()

        this.recommendations = loadedRecommendations

        return loadedRecommendations
      } catch (error) {
        this.recommendations = []
        this.errorMessage = getErrorText(error)

        return []
      } finally {
        this.isLoading = false
      }
    },

    async generateRecommendations(answers: RecommendationAnswers) {
      this.isLoading = true
      this.clearMessages()

      try {
        const generatedRecommendations = await createRecommendations(answers)

        this.recommendations = generatedRecommendations
        this.successMessage = 'Рекомендации успешно сформированы.'

        return generatedRecommendations
      } catch (error) {
        this.recommendations = []
        this.errorMessage = getErrorText(error)

        return []
      } finally {
        this.isLoading = false
      }
    },

    async resetRecommendations() {
      this.isLoading = true
      this.clearMessages()

      try {
        await clearLastRecommendations()

        this.recommendations = []
        this.successMessage = 'Рекомендации очищены.'
      } catch (error) {
        this.errorMessage = getErrorText(error)
      } finally {
        this.isLoading = false
      }
    },

    getRecommendationByHobbyId(hobbyId: number) {
      return this.recommendations.find((recommendation) => {
        return recommendation.hobbyId === hobbyId
      }) || null
    },
  },
})

export type {
  Hobby,
  Recommendation,
  RecommendationAnswers,
}