import {
  mockQuestions,
  type Question,
} from '@/mock/questions'

const REQUEST_DELAY = 300

const wait = () => {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, REQUEST_DELAY)
  })
}

const sortQuestionsById = (questions: Question[]) => {
  return [...questions].sort((firstQuestion, secondQuestion) => {
    return firstQuestion.id - secondQuestion.id
  })
}

export const getQuestions = async (): Promise<Question[]> => {
  await wait()

  return sortQuestionsById(mockQuestions)
}

export const getQuestionById = async (questionId: number): Promise<Question | null> => {
  await wait()

  const foundQuestion = mockQuestions.find((question) => {
    return question.id === questionId
  })

  return foundQuestion || null
}

export const getRequiredQuestions = async (): Promise<Question[]> => {
  await wait()

  const requiredQuestions = mockQuestions.filter((question) => {
    return question.isRequired
  })

  return sortQuestionsById(requiredQuestions)
}

export const getQuestionsCount = async (): Promise<number> => {
  await wait()

  return mockQuestions.length
}

export type {
  Question,
  QuestionType,
  ScaleQuestionSettings,
} from '@/mock/questions'