import {
  feedbackStatusLabels,
  feedbackTypeLabels,
  mockFeedbacks,
  type Feedback,
  type FeedbackType,
} from '@/mock/feedbacks'

const FEEDBACKS_STORAGE_KEY = 'hobby-advisor-feedbacks'
const REQUEST_DELAY = 300

export interface CreateFeedbackPayload {
  userId: number | null
  userName: string
  topic: string
  type: FeedbackType
  text: string
  rating: number
}

const wait = () => {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, REQUEST_DELAY)
  })
}

const getFeedbacksFromStorage = () => {
  const savedFeedbacks = localStorage.getItem(FEEDBACKS_STORAGE_KEY)

  if (!savedFeedbacks) {
    return null
  }

  try {
    const parsedFeedbacks = JSON.parse(savedFeedbacks)

    if (!Array.isArray(parsedFeedbacks)) {
      localStorage.removeItem(FEEDBACKS_STORAGE_KEY)
      return null
    }

    return parsedFeedbacks as Feedback[]
  } catch {
    localStorage.removeItem(FEEDBACKS_STORAGE_KEY)
    return null
  }
}

const saveFeedbacksToStorage = (feedbacks: Feedback[]) => {
  localStorage.setItem(FEEDBACKS_STORAGE_KEY, JSON.stringify(feedbacks))
}

const getAllFeedbacks = () => {
  const savedFeedbacks = getFeedbacksFromStorage()

  if (savedFeedbacks) {
    return savedFeedbacks
  }

  saveFeedbacksToStorage(mockFeedbacks)

  return mockFeedbacks
}

const sortFeedbacksByDate = (feedbacks: Feedback[]) => {
  return [...feedbacks].sort((firstFeedback, secondFeedback) => {
    return new Date(secondFeedback.createdAt).getTime() - new Date(firstFeedback.createdAt).getTime()
  })
}

const createFeedbackId = (feedbacks: Feedback[]) => {
  const maxId = feedbacks.reduce((currentMaxId, feedback) => {
    return Math.max(currentMaxId, feedback.id)
  }, 0)

  return maxId + 1
}

export const getUserFeedbacks = async (userId: number | null): Promise<Feedback[]> => {
  await wait()

  const feedbacks = getAllFeedbacks()

  return sortFeedbacksByDate(
    feedbacks.filter((feedback) => {
      return feedback.userId === userId
    }),
  )
}

export const createFeedback = async (payload: CreateFeedbackPayload): Promise<Feedback> => {
  await wait()

  const feedbacks = getAllFeedbacks()

  const newFeedback: Feedback = {
    id: createFeedbackId(feedbacks),
    userId: payload.userId,
    userName: payload.userName,
    topic: payload.topic,
    type: payload.type,
    text: payload.text,
    rating: payload.rating,
    status: 'new',
    createdAt: new Date().toISOString(),
  }

  saveFeedbacksToStorage([
    newFeedback,
    ...feedbacks,
  ])

  return newFeedback
}

export const getFeedbackTypeText = (type: FeedbackType) => {
  return feedbackTypeLabels[type]
}

export const getFeedbackStatusText = (status: Feedback['status']) => {
  return feedbackStatusLabels[status]
}

export const getFeedbackRatingText = (rating: number) => {
  if (rating === 1) {
    return '1 из 5'
  }

  return `${rating} из 5`
}

export type {
  Feedback,
  FeedbackType,
}