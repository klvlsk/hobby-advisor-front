<template>
  <section class="recommendation-result">
    <div class="recommendation-result__header">
      <h2 class="recommendation-result__title">
        Мы подобрали хобби на основе анкеты
      </h2>

      <p class="recommendation-result__text">
        Ниже показаны варианты, которые лучше всего совпали с вашими интересами,
        временем, бюджетом и предпочтениями по формату занятий.
      </p>

      <p class="recommendation-result__score-note">
        Совпадения — это внутренний показатель подбора. Он складывается из совпавших
        интересов, бюджета, времени, активности и формата общения. Чем больше совпадений,
        тем выше рекомендация в списке.
      </p>
    </div>

    <div
      v-if="recommendations.length > 0"
      class="recommendation-result__list"
    >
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

    <div
      v-else
      class="recommendation-result__empty"
    >
      <h3 class="recommendation-result__empty-title">
        Рекомендации пока не сформированы
      </h3>

      <p class="recommendation-result__empty-text">
        Пройдите анкету, чтобы получить список подходящих хобби.
      </p>
    </div>

    <div class="recommendation-result__actions">
      <BaseButton
        type="button"
        variant="secondary"
        @click="emit('restart-questionnaire')"
      >
        Пройти анкету заново
      </BaseButton>

      <RouterLink
        to="/recommendations"
        class="recommendation-result__link"
      >
        Перейти к странице рекомендаций
      </RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import type { Recommendation } from '@/stores/recommendationStore'
import BaseButton from '@/components/ui/BaseButton.vue'
import RecommendationCard from '@/components/recommendations/RecommendationCard.vue'

const CURRENT_USER_STORAGE_KEY = 'hobby-advisor-current-user'
const REGISTERED_USERS_STORAGE_KEY = 'hobby-advisor-registered-users'

interface CardMessage {
  text: string
  type: 'success' | 'error'
}

defineProps<{
  recommendations: Recommendation[]
}>()

const emit = defineEmits<{
  'restart-questionnaire': []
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

const getRegisteredUsersFromStorage = () => {
  const savedUsers = localStorage.getItem(REGISTERED_USERS_STORAGE_KEY)

  if (!savedUsers) {
    return []
  }

  try {
    const parsedUsers = JSON.parse(savedUsers)

    if (!Array.isArray(parsedUsers)) {
      return []
    }

    return parsedUsers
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
.recommendation-result {
  display: grid;
  gap: 28px;

  max-width: 980px;
  width: 100%;
  margin: 0 auto;
}

.recommendation-result__header {
  max-width: 760px;
  margin: 0 auto;

  text-align: center;
}

.recommendation-result__title {
  margin: 0 0 16px;

  color: var(--color-text);
  font-size: 36px;
  line-height: 1.15;
}

.recommendation-result__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.7;
}

.recommendation-result__score-note {
  margin: 16px 0 0;
  padding: 14px 16px;
  border-radius: var(--radius-md);

  background: rgba(108, 99, 255, 0.08);
  color: var(--color-muted);

  font-size: 14px;
  line-height: 1.6;
  text-align: left;
}

.recommendation-result__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  gap: 22px;
}

.recommendation-result__empty {
  padding: 32px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);

  text-align: center;
}

.recommendation-result__empty-title {
  margin: 0 0 10px;

  color: var(--color-text);
  font-size: 24px;
  line-height: 1.25;
}

.recommendation-result__empty-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.6;
}

.recommendation-result__actions {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 14px;
}

.recommendation-result__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 42px;
  padding: 10px 16px;
  border-radius: var(--radius-sm);

  background: var(--color-primary);
  color: #ffffff;

  font-weight: 700;
  line-height: 1;
  text-decoration: none;

  transition:
    background-color 0.2s ease,
    opacity 0.2s ease;
}

.recommendation-result__link:hover {
  background: var(--color-primary-dark);
}

@media (max-width: 860px) {
  .recommendation-result__list {
    grid-template-columns: 1fr;
  }

  .recommendation-result__title {
    font-size: 30px;
  }
}

@media (max-width: 520px) {
  .recommendation-result__title {
    font-size: 26px;
  }

  .recommendation-result__actions {
    align-items: stretch;
    flex-direction: column;
  }

  .recommendation-result__actions :deep(.base-button),
  .recommendation-result__link {
    width: 100%;
  }
}
</style>