<template>
  <section class="recommendations-list">
    <div class="recommendations-list__header">
      <h2 class="recommendations-list__title">
        Хобби, которые подошли вам по анкете
      </h2>

      <p class="recommendations-list__text">
        Эти рекомендации сформированы по последним сохраненным ответам анкеты.
        Вы можете добавить понравившиеся хобби к себе в профиль.
      </p>

      <p class="recommendations-list__score-note">
        Совпадения — это внутренний показатель подбора. Он складывается из совпавших
        интересов, бюджета, времени, активности и формата общения. Чем больше совпадений,
        тем выше рекомендация в списке.
      </p>
    </div>

    <div class="recommendations-list__grid">
      <RecommendationCard
        v-for="recommendation in recommendations"
        :key="recommendation.id"
        :recommendation="recommendation"
        :is-added="isHobbyAdded(recommendation.title)"
        :notice-text="cardMessages[recommendation.hobbyId]?.text"
        :notice-type="cardMessages[recommendation.hobbyId]?.type"
        @add-hobby="handleAddHobby"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import type { Recommendation } from '@/stores/recommendationStore'
import RecommendationCard from '@/components/recommendations/RecommendationCard.vue'

const CURRENT_USER_STORAGE_KEY = 'hobby-advisor-current-user'
const REGISTERED_USERS_STORAGE_KEY = 'hobby-advisor-registered-users'

interface CardMessage {
  text: string
  type: 'success' | 'error'
}

interface StoredUser {
  id: number
  hobbies?: string[]
  [key: string]: unknown
}

defineProps<{
  recommendations: Recommendation[]
}>()

const authStore = useAuthStore()

const cardMessages = ref<Record<number, CardMessage>>({})

const normalizeText = (value: string) => {
  return value.trim().toLowerCase()
}

const isHobbyAdded = (hobbyTitle: string) => {
  if (!authStore.currentUser) {
    return false
  }

  return authStore.currentUser.hobbies.some((hobby) => {
    return normalizeText(hobby) === normalizeText(hobbyTitle)
  })
}

const setCardMessage = (
  hobbyId: number,
  text: string,
  type: 'success' | 'error',
) => {
  cardMessages.value = {
    [hobbyId]: {
      text,
      type,
    },
  }
}

const getRegisteredUsersFromStorage = (): StoredUser[] => {
  const savedUsers = localStorage.getItem(REGISTERED_USERS_STORAGE_KEY)

  if (!savedUsers) {
    return []
  }

  try {
    const parsedUsers = JSON.parse(savedUsers)

    if (!Array.isArray(parsedUsers)) {
      return []
    }

    return parsedUsers as StoredUser[]
  } catch {
    return []
  }
}

const updateUserInLocalStorage = (hobbyTitle: string) => {
  if (!authStore.currentUser) {
    return
  }

  const updatedUser = {
    ...authStore.currentUser,
    hobbies: [
      ...authStore.currentUser.hobbies,
      hobbyTitle,
    ],
  }

  authStore.setCurrentUser(updatedUser)
  localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(updatedUser))

  const registeredUsers = getRegisteredUsersFromStorage()

  const updatedRegisteredUsers = registeredUsers.map((user) => {
    if (user.id !== updatedUser.id) {
      return user
    }

    return {
      ...user,
      hobbies: updatedUser.hobbies,
    }
  })

  localStorage.setItem(REGISTERED_USERS_STORAGE_KEY, JSON.stringify(updatedRegisteredUsers))
}

const handleAddHobby = (recommendation: Recommendation) => {
  if (!authStore.isAuthenticated || !authStore.currentUser) {
    setCardMessage(
      recommendation.hobbyId,
      'Чтобы добавить хобби к себе, войдите в аккаунт.',
      'error',
    )
    return
  }

  if (isHobbyAdded(recommendation.title)) {
    setCardMessage(
      recommendation.hobbyId,
      'Это хобби уже добавлено в ваш список.',
      'error',
    )
    return
  }

  updateUserInLocalStorage(recommendation.title)

  setCardMessage(
    recommendation.hobbyId,
    `Хобби «${recommendation.title}» добавлено в ваш список.`,
    'success',
  )
}
</script>

<style scoped>
.recommendations-list {
  display: grid;
  gap: 28px;
}

.recommendations-list__header {
  max-width: 760px;
  margin: 0 auto;

  text-align: center;
}

.recommendations-list__title {
  margin: 0 0 18px;

  color: var(--color-text);
  font-size: 40px;
  line-height: 1.15;
}

.recommendations-list__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.7;
}

.recommendations-list__score-note {
  margin: 16px 0 0;
  padding: 14px 16px;
  border-radius: var(--radius-md);

  background: rgba(108, 99, 255, 0.08);
  color: var(--color-muted);

  font-size: 14px;
  line-height: 1.6;
  text-align: left;
}

.recommendations-list__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  gap: 22px;
}

@media (max-width: 860px) {
  .recommendations-list__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 760px) {
  .recommendations-list__title {
    font-size: 34px;
  }

  .recommendations-list__text {
    font-size: 16px;
  }
}

@media (max-width: 520px) {
  .recommendations-list__title {
    font-size: 28px;
  }
}
</style>