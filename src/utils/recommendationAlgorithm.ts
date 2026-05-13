import type { Hobby } from '@/mock/hobbies'
import {
  fallbackRecommendations,
  recommendationTemplates,
  type Recommendation,
} from '@/mock/recommendations'

export type RecommendationAnswerValue = string | string[] | number
export type RecommendationAnswers = Record<number, RecommendationAnswerValue>

interface ScoredHobby {
  hobby: Hobby
  score: number
  reasons: string[]
}

const QUESTION_IDS = {
  preferredFormat: 2,
  interests: 3,
  activityLevel: 4,
  timePerWeek: 5,
  budget: 6,
  currentHobbies: 7,
  goals: 8,
  socialLevel: 9,
} as const

const MAX_RECOMMENDATIONS_COUNT = 5

const getStringAnswer = (answers: RecommendationAnswers, questionId: number) => {
  const answer = answers[questionId]

  if (typeof answer !== 'string') {
    return ''
  }

  return answer
}

const getNumberAnswer = (answers: RecommendationAnswers, questionId: number) => {
  const answer = answers[questionId]

  if (typeof answer !== 'number') {
    return 0
  }

  return answer
}

const getArrayAnswer = (answers: RecommendationAnswers, questionId: number) => {
  const answer = answers[questionId]

  if (!Array.isArray(answer)) {
    return []
  }

  return answer
}

const normalizeText = (value: string) => {
  return value.trim().toLowerCase()
}

const isSameText = (firstValue: string, secondValue: string) => {
  return normalizeText(firstValue) === normalizeText(secondValue)
}

const getCurrentHobbies = (answers: RecommendationAnswers) => {
  return getArrayAnswer(answers, QUESTION_IDS.currentHobbies).filter((hobby) => {
    return !isSameText(hobby, 'Пока нет хобби')
  })
}

const isAlreadyUserHobby = (hobby: Hobby, currentHobbies: string[]) => {
  return currentHobbies.some((currentHobby) => {
    return isSameText(currentHobby, hobby.title)
  })
}

const getSelectedTags = (answers: RecommendationAnswers) => {
  return [
    getStringAnswer(answers, QUESTION_IDS.preferredFormat),
    ...getArrayAnswer(answers, QUESTION_IDS.interests),
    ...getArrayAnswer(answers, QUESTION_IDS.goals),
  ].filter(Boolean)
}

const getTemplateReasons = (hobbyId: number) => {
  const template = recommendationTemplates.find((recommendationTemplate) => {
    return recommendationTemplate.hobbyId === hobbyId
  })

  return template?.defaultReasons || []
}

const getTimeScore = (hobby: Hobby, selectedTime: string) => {
  if (!selectedTime) {
    return 0
  }

  if (hobby.timePerWeek.includes(selectedTime)) {
    return 3
  }

  return 0
}

const getBudgetScore = (hobby: Hobby, selectedBudget: string) => {
  if (!selectedBudget || selectedBudget === 'Бюджет не важен') {
    return 1
  }

  if (selectedBudget === 'Без затрат') {
    if (hobby.estimatedCost === 'Без затрат') {
      return 4
    }

    if (hobby.estimatedCost === 'Минимальная') {
      return 1
    }

    return -3
  }

  if (selectedBudget === 'Минимальный') {
    if (hobby.estimatedCost === 'Без затрат') {
      return 3
    }

    if (hobby.estimatedCost === 'Минимальная') {
      return 4
    }

    if (hobby.estimatedCost === 'Средняя') {
      return 1
    }

    return -2
  }

  if (selectedBudget === 'Средний') {
    if (hobby.estimatedCost === 'Средняя') {
      return 4
    }

    if (hobby.estimatedCost === 'Минимальная' || hobby.estimatedCost === 'Без затрат') {
      return 2
    }

    return -1
  }

  if (selectedBudget === 'Выше среднего') {
    if (hobby.estimatedCost === 'Высокая') {
      return 4
    }

    if (hobby.estimatedCost === 'Средняя') {
      return 3
    }

    return 1
  }

  return 0
}

const getLevelScore = (hobbyLevel: number, selectedLevel: number) => {
  if (!selectedLevel) {
    return 0
  }

  const difference = Math.abs(hobbyLevel - selectedLevel)

  if (difference === 0) {
    return 4
  }

  if (difference === 1) {
    return 2
  }

  if (difference === 2) {
    return 1
  }

  return -1
}

const getMatchedTags = (hobby: Hobby, selectedTags: string[]) => {
  return selectedTags.filter((selectedTag) => {
    return hobby.tags.some((hobbyTag) => {
      return isSameText(hobbyTag, selectedTag)
    })
  })
}

const getTagScore = (matchedTags: string[]) => {
  return matchedTags.length * 3
}

const getMatchedTagsReason = (matchedTags: string[]) => {
  if (matchedTags.length === 0) {
    return ''
  }

  const visibleTags = matchedTags.slice(0, 3).join(', ')

  return `Совпадает с вашими интересами: ${visibleTags}.`
}

const getTimeReason = (hobby: Hobby, selectedTime: string) => {
  if (!selectedTime || !hobby.timePerWeek.includes(selectedTime)) {
    return ''
  }

  return `Подходит под выбранное время занятий: ${selectedTime} в неделю.`
}

const getBudgetReason = (selectedBudget: string) => {
  if (!selectedBudget || selectedBudget === 'Бюджет не важен') {
    return ''
  }

  return `Учитывает выбранный бюджет: ${selectedBudget}.`
}

const getActivityReason = (hobby: Hobby, selectedActivityLevel: number) => {
  if (!selectedActivityLevel) {
    return ''
  }

  const difference = Math.abs(hobby.activityLevel - selectedActivityLevel)

  if (difference > 1) {
    return ''
  }

  return 'Уровень активности хобби близок к тому, который вы выбрали в анкете.'
}

const getSocialReason = (hobby: Hobby, selectedSocialLevel: number) => {
  if (!selectedSocialLevel) {
    return ''
  }

  const difference = Math.abs(hobby.socialLevel - selectedSocialLevel)

  if (difference > 1) {
    return ''
  }

  return 'Формат общения в этом хобби соответствует вашим предпочтениям.'
}

const getUniqueReasons = (reasons: string[]) => {
  return reasons.filter((reason, index, allReasons) => {
    return reason && allReasons.indexOf(reason) === index
  })
}

const buildRecommendation = (scoredHobby: ScoredHobby, recommendationId: number): Recommendation => {
  const templateReasons = getTemplateReasons(scoredHobby.hobby.id)

  return {
    id: recommendationId,
    hobbyId: scoredHobby.hobby.id,
    title: scoredHobby.hobby.title,
    description: scoredHobby.hobby.description,
    category: scoredHobby.hobby.category,
    difficulty: scoredHobby.hobby.difficulty,
    estimatedCost: scoredHobby.hobby.estimatedCost,
    score: scoredHobby.score,
    reasons: getUniqueReasons([
      ...scoredHobby.reasons,
      ...templateReasons,
    ]).slice(0, 4),
  }
}

const scoreHobby = (hobby: Hobby, answers: RecommendationAnswers): ScoredHobby => {
  const selectedTags = getSelectedTags(answers)
  const matchedTags = getMatchedTags(hobby, selectedTags)

  const selectedActivityLevel = getNumberAnswer(answers, QUESTION_IDS.activityLevel)
  const selectedSocialLevel = getNumberAnswer(answers, QUESTION_IDS.socialLevel)
  const selectedTime = getStringAnswer(answers, QUESTION_IDS.timePerWeek)
  const selectedBudget = getStringAnswer(answers, QUESTION_IDS.budget)

  const tagScore = getTagScore(matchedTags)
  const activityScore = getLevelScore(hobby.activityLevel, selectedActivityLevel)
  const socialScore = getLevelScore(hobby.socialLevel, selectedSocialLevel)
  const timeScore = getTimeScore(hobby, selectedTime)
  const budgetScore = getBudgetScore(hobby, selectedBudget)

  const score = tagScore + activityScore + socialScore + timeScore + budgetScore

  const reasons = getUniqueReasons([
    getMatchedTagsReason(matchedTags),
    getActivityReason(hobby, selectedActivityLevel),
    getSocialReason(hobby, selectedSocialLevel),
    getTimeReason(hobby, selectedTime),
    getBudgetReason(selectedBudget),
  ])

  return {
    hobby,
    score,
    reasons,
  }
}

export const getRecommendedHobbies = (
  answers: RecommendationAnswers,
  hobbies: Hobby[],
): Recommendation[] => {
  const currentHobbies = getCurrentHobbies(answers)

  const scoredHobbies = hobbies
    .filter((hobby) => {
      return !isAlreadyUserHobby(hobby, currentHobbies)
    })
    .map((hobby) => {
      return scoreHobby(hobby, answers)
    })
    .filter((scoredHobby) => {
      return scoredHobby.score > 0
    })
    .sort((firstHobby, secondHobby) => {
      if (secondHobby.score !== firstHobby.score) {
        return secondHobby.score - firstHobby.score
      }

      return firstHobby.hobby.title.localeCompare(secondHobby.hobby.title)
    })

  const recommendations = scoredHobbies
    .slice(0, MAX_RECOMMENDATIONS_COUNT)
    .map((scoredHobby, index) => {
      return buildRecommendation(scoredHobby, index + 1)
    })

  if (recommendations.length > 0) {
    return recommendations
  }

  return fallbackRecommendations
}