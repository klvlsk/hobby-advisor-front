import { defineStore } from 'pinia'
import type { Question } from '@/services/questionnaireService'
import type { QuestionnaireAnswers } from '@/stores/questionnaireStore'
import type { Recommendation } from '@/stores/recommendationStore'

const QUESTIONNAIRE_HISTORY_STORAGE_KEY = 'hobby-advisor-questionnaire-history'

export type ProfileAnswerValue = string | string[] | number

export interface ProfileQuestionnaireAnswer {
  questionId: number
  questionTitle: string
  answer: ProfileAnswerValue
}

export interface ProfileQuestionnaireHistoryItem {
  id: string
  userId: number | null
  completedAt: string
  answers: ProfileQuestionnaireAnswer[]
  recommendations: Recommendation[]
}

interface SaveQuestionnaireHistoryPayload {
  userId: number | null
  questions: Question[]
  answers: QuestionnaireAnswers
  recommendations: Recommendation[]
}

interface ProfileState {
  questionnaireHistory: ProfileQuestionnaireHistoryItem[]
  selectedHistoryItem: ProfileQuestionnaireHistoryItem | null
  isAnswersModalOpen: boolean
  errorMessage: string
  successMessage: string
}

const getAllHistoryFromStorage = (): ProfileQuestionnaireHistoryItem[] => {
  const savedHistory = localStorage.getItem(QUESTIONNAIRE_HISTORY_STORAGE_KEY)

  if (!savedHistory) {
    return []
  }

  try {
    const parsedHistory = JSON.parse(savedHistory)

    if (!Array.isArray(parsedHistory)) {
      localStorage.removeItem(QUESTIONNAIRE_HISTORY_STORAGE_KEY)
      return []
    }

    return parsedHistory as ProfileQuestionnaireHistoryItem[]
  } catch {
    localStorage.removeItem(QUESTIONNAIRE_HISTORY_STORAGE_KEY)
    return []
  }
}

const saveAllHistoryToStorage = (history: ProfileQuestionnaireHistoryItem[]) => {
  localStorage.setItem(QUESTIONNAIRE_HISTORY_STORAGE_KEY, JSON.stringify(history))
}

const createHistoryId = () => {
  return `questionnaire-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

const getAnswerForQuestion = (
  answers: QuestionnaireAnswers,
  questionId: number,
): ProfileAnswerValue | null => {
  const answer = answers[questionId]

  if (answer === undefined) {
    return null
  }

  return answer
}

const buildHistoryAnswers = (
  questions: Question[],
  answers: QuestionnaireAnswers,
): ProfileQuestionnaireAnswer[] => {
  return questions
    .map((question) => {
      const answer = getAnswerForQuestion(answers, question.id)

      if (answer === null) {
        return null
      }

      return {
        questionId: question.id,
        questionTitle: question.title,
        answer,
      }
    })
    .filter((answer): answer is ProfileQuestionnaireAnswer => {
      return answer !== null
    })
}

export const useProfileStore = defineStore('profile', {
  state: (): ProfileState => ({
    questionnaireHistory: [],
    selectedHistoryItem: null,
    isAnswersModalOpen: false,
    errorMessage: '',
    successMessage: '',
  }),

  getters: {
    hasQuestionnaireHistory: (state) => {
      return state.questionnaireHistory.length > 0
    },

    sortedQuestionnaireHistory: (state) => {
      return [...state.questionnaireHistory].sort((firstItem, secondItem) => {
        return new Date(secondItem.completedAt).getTime() - new Date(firstItem.completedAt).getTime()
      })
    },

    questionnaireHistoryCount: (state) => {
      return state.questionnaireHistory.length
    },
  },

  actions: {
    clearMessages() {
      this.errorMessage = ''
      this.successMessage = ''
    },

    loadQuestionnaireHistory(userId: number | null) {
      this.clearMessages()

      const allHistory = getAllHistoryFromStorage()

      this.questionnaireHistory = allHistory.filter((historyItem) => {
        return historyItem.userId === userId
      })
    },

    saveQuestionnaireHistory(payload: SaveQuestionnaireHistoryPayload) {
      this.clearMessages()

      const historyItem: ProfileQuestionnaireHistoryItem = {
        id: createHistoryId(),
        userId: payload.userId,
        completedAt: new Date().toISOString(),
        answers: buildHistoryAnswers(payload.questions, payload.answers),
        recommendations: payload.recommendations,
      }

      const allHistory = getAllHistoryFromStorage()

      saveAllHistoryToStorage([
        historyItem,
        ...allHistory,
      ])

      this.questionnaireHistory = [
        historyItem,
        ...this.questionnaireHistory,
      ]

      this.successMessage = 'Результат анкеты сохранен в истории.'

      return historyItem
    },

    openAnswersModal(historyItem: ProfileQuestionnaireHistoryItem) {
      this.selectedHistoryItem = historyItem
      this.isAnswersModalOpen = true
    },

    closeAnswersModal() {
      this.selectedHistoryItem = null
      this.isAnswersModalOpen = false
    },

    clearQuestionnaireHistory(userId: number | null) {
      this.clearMessages()

      const allHistory = getAllHistoryFromStorage()

      const historyWithoutCurrentUser = allHistory.filter((historyItem) => {
        return historyItem.userId !== userId
      })

      saveAllHistoryToStorage(historyWithoutCurrentUser)

      this.questionnaireHistory = []
      this.selectedHistoryItem = null
      this.isAnswersModalOpen = false
      this.successMessage = 'История анкет очищена.'
    },
  },
})