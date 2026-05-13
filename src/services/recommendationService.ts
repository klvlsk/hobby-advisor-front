import {
  mockHobbies,
  type Hobby,
} from '@/mock/hobbies'
import {
  getRecommendedHobbies,
  type RecommendationAnswers,
} from '@/utils/recommendationAlgorithm'
import type { Recommendation } from '@/mock/recommendations'

const REQUEST_DELAY = 300
const LAST_RECOMMENDATIONS_STORAGE_KEY = 'hobby-advisor-last-recommendations'

const wait = () => {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, REQUEST_DELAY)
  })
}

const sortHobbiesByTitle = (hobbies: Hobby[]) => {
  return [...hobbies].sort((firstHobby, secondHobby) => {
    return firstHobby.title.localeCompare(secondHobby.title)
  })
}

const saveLastRecommendations = (recommendations: Recommendation[]) => {
  localStorage.setItem(LAST_RECOMMENDATIONS_STORAGE_KEY, JSON.stringify(recommendations))
}

export const getHobbies = async (): Promise<Hobby[]> => {
  await wait()

  return sortHobbiesByTitle(mockHobbies)
}

export const getHobbyById = async (hobbyId: number): Promise<Hobby | null> => {
  await wait()

  const foundHobby = mockHobbies.find((hobby) => {
    return hobby.id === hobbyId
  })

  return foundHobby || null
}

export const createRecommendations = async (
  answers: RecommendationAnswers,
): Promise<Recommendation[]> => {
  await wait()

  const recommendations = getRecommendedHobbies(answers, mockHobbies)

  saveLastRecommendations(recommendations)

  return recommendations
}

export const getLastRecommendations = async (): Promise<Recommendation[]> => {
  await wait()

  const savedRecommendations = localStorage.getItem(LAST_RECOMMENDATIONS_STORAGE_KEY)

  if (!savedRecommendations) {
    return []
  }

  try {
    const parsedRecommendations = JSON.parse(savedRecommendations)

    if (!Array.isArray(parsedRecommendations)) {
      localStorage.removeItem(LAST_RECOMMENDATIONS_STORAGE_KEY)
      return []
    }

    return parsedRecommendations as Recommendation[]
  } catch {
    localStorage.removeItem(LAST_RECOMMENDATIONS_STORAGE_KEY)

    return []
  }
}

export const clearLastRecommendations = async () => {
  await wait()

  localStorage.removeItem(LAST_RECOMMENDATIONS_STORAGE_KEY)
}

export type {
  Hobby,
  Recommendation,
  RecommendationAnswers,
}