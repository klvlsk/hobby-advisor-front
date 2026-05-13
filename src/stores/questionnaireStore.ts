import { defineStore } from 'pinia'
import {
  getQuestions,
  type Question,
} from '@/services/questionnaireService'

export type QuestionnaireAnswerValue = string | string[] | number

export type QuestionnaireAnswers = Record<number, QuestionnaireAnswerValue>

interface QuestionnaireState {
  questions: Question[]
  currentQuestionIndex: number
  answers: QuestionnaireAnswers
  isLoading: boolean
  isCompleted: boolean
  errorMessage: string
}

const getErrorText = (error: unknown) => {
  if (error instanceof Error) {
    return error.message
  }

  return 'Не удалось выполнить действие с анкетой.'
}

const isEmptyAnswer = (value: QuestionnaireAnswerValue | undefined) => {
  if (value === undefined) {
    return true
  }

  if (Array.isArray(value)) {
    return value.length === 0
  }

  if (typeof value === 'string') {
    return value.trim().length === 0
  }

  return false
}

export const useQuestionnaireStore = defineStore('questionnaire', {
  state: (): QuestionnaireState => ({
    questions: [],
    currentQuestionIndex: 0,
    answers: {},
    isLoading: false,
    isCompleted: false,
    errorMessage: '',
  }),

  getters: {
    totalQuestions: (state) => {
      return state.questions.length
    },

    currentQuestion: (state) => {
      return state.questions[state.currentQuestionIndex] || null
    },

    currentAnswer: (state) => {
      const question = state.questions[state.currentQuestionIndex]

      if (!question) {
        return undefined
      }

      return state.answers[question.id]
    },

    isFirstQuestion: (state) => {
      return state.currentQuestionIndex === 0
    },

    isLastQuestion: (state) => {
      return state.questions.length > 0 && state.currentQuestionIndex === state.questions.length - 1
    },

    progressPercent: (state) => {
      if (state.questions.length === 0) {
        return 0
      }

      return Math.round(((state.currentQuestionIndex + 1) / state.questions.length) * 100)
    },

    answeredQuestionsCount: (state) => {
      return state.questions.filter((question) => {
        return !isEmptyAnswer(state.answers[question.id])
      }).length
    },

    requiredQuestions: (state) => {
      return state.questions.filter((question) => {
        return question.isRequired
      })
    },

    isCurrentQuestionAnswered(): boolean {
      if (!this.currentQuestion) {
        return false
      }

      if (!this.currentQuestion.isRequired) {
        return true
      }

      return !isEmptyAnswer(this.answers[this.currentQuestion.id])
    },

    canSubmit(): boolean {
      return this.requiredQuestions.every((question) => {
        return !isEmptyAnswer(this.answers[question.id])
      })
    },
  },

  actions: {
    clearError() {
      this.errorMessage = ''
    },

    async loadQuestions() {
      this.isLoading = true
      this.errorMessage = ''

      try {
        const loadedQuestions = await getQuestions()

        this.questions = loadedQuestions

        if (this.currentQuestionIndex >= loadedQuestions.length) {
          this.currentQuestionIndex = 0
        }

        return loadedQuestions
      } catch (error) {
        this.questions = []
        this.currentQuestionIndex = 0
        this.errorMessage = getErrorText(error)

        return []
      } finally {
        this.isLoading = false
      }
    },

    setAnswer(questionId: number, value: QuestionnaireAnswerValue) {
      this.answers = {
        ...this.answers,
        [questionId]: value,
      }

      this.errorMessage = ''
    },

    clearAnswer(questionId: number) {
      const updatedAnswers = {
        ...this.answers,
      }

      delete updatedAnswers[questionId]

      this.answers = updatedAnswers
    },

    hasAnswer(questionId: number) {
      return !isEmptyAnswer(this.answers[questionId])
    },

    validateCurrentQuestion() {
      const question = this.currentQuestion

      if (!question) {
        this.errorMessage = 'Вопрос не найден.'
        return false
      }

      if (!question.isRequired) {
        this.errorMessage = ''
        return true
      }

      if (isEmptyAnswer(this.answers[question.id])) {
        this.errorMessage = 'Заполните этот вопрос, чтобы продолжить.'
        return false
      }

      this.errorMessage = ''
      return true
    },

    goToQuestion(questionIndex: number) {
      if (questionIndex < 0 || questionIndex >= this.questions.length) {
        return
      }

      this.currentQuestionIndex = questionIndex
      this.errorMessage = ''
    },

    goToNextQuestion() {
      if (!this.validateCurrentQuestion()) {
        return false
      }

      if (this.currentQuestionIndex < this.questions.length - 1) {
        this.currentQuestionIndex += 1
        this.errorMessage = ''
        return true
      }

      return false
    },

    goToPreviousQuestion() {
      if (this.currentQuestionIndex > 0) {
        this.currentQuestionIndex -= 1
        this.errorMessage = ''
        return true
      }

      return false
    },

    submitQuestionnaire() {
      const missedRequiredQuestion = this.questions.find((question) => {
        return question.isRequired && isEmptyAnswer(this.answers[question.id])
      })

      if (missedRequiredQuestion) {
        const missedQuestionIndex = this.questions.findIndex((question) => {
          return question.id === missedRequiredQuestion.id
        })

        this.currentQuestionIndex = missedQuestionIndex
        this.errorMessage = `Заполните обязательный вопрос: «${missedRequiredQuestion.title}».`

        return false
      }

      this.isCompleted = true
      this.errorMessage = ''

      return true
    },

    resetQuestionnaire() {
      this.currentQuestionIndex = 0
      this.answers = {}
      this.isCompleted = false
      this.errorMessage = ''
    },
  },
})