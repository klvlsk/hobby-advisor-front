<template>
  <section class="user-hobbies">
    <div class="user-hobbies__top">
      <ProfileSectionTitle
        label="Мои хобби"
        title="Список выбранных хобби"
        text="Здесь отображаются хобби, которые пользователь указал в профиле или добавил из рекомендаций."
      />

      <div
        v-if="authStore.currentUser"
        class="user-hobbies__top-actions"
      >
        <BaseButton
          v-if="!isAdding"
          type="button"
          @click="startAdding"
        >
          Добавить хобби
        </BaseButton>

        <BaseButton
          v-if="userHobbies.length > 0 && !isDeleteMode"
          type="button"
          variant="secondary"
          @click="startDeleteMode"
        >
          Удалить хобби
        </BaseButton>
      </div>
    </div>

    <p
      v-if="message"
      class="user-hobbies__message"
      :class="{
        'user-hobbies__message--success': messageType === 'success',
        'user-hobbies__message--error': messageType === 'error',
      }"
    >
      {{ message }}
    </p>

    <form
      v-if="authStore.currentUser && isAdding"
      class="user-hobbies__add-form"
      @submit.prevent="handleAddHobby"
    >
      <div class="user-hobbies__add-field">
        <label
          class="user-hobbies__add-label"
          for="newHobby"
        >
          Название хобби
        </label>

        <BaseInput
          id="newHobby"
          v-model="newHobbyTitle"
          placeholder="Например: плавание"
          autocomplete="off"
        />
      </div>

      <div class="user-hobbies__add-actions">
        <BaseButton type="submit">
          Добавить
        </BaseButton>

        <BaseButton
          type="button"
          variant="secondary"
          @click="cancelAdding"
        >
          Отменить
        </BaseButton>
      </div>
    </form>

    <div
      v-if="authStore.currentUser && isDeleteMode"
      class="user-hobbies__delete-panel"
    >
      <div class="user-hobbies__delete-text">
        <h3 class="user-hobbies__delete-title">
          Выберите хобби для удаления
        </h3>

        <p class="user-hobbies__delete-description">
          Выбрано: {{ selectedHobbies.length }}. После подтверждения выбранные хобби будут удалены из списка.
        </p>
      </div>

      <div class="user-hobbies__delete-actions">
        <BaseButton
          type="button"
          variant="danger"
          :disabled="selectedHobbies.length === 0"
          @click="handleDeleteSelectedHobbies"
        >
          Удалить выбранные
        </BaseButton>

        <BaseButton
          type="button"
          variant="secondary"
          @click="cancelDeleteMode"
        >
          Отменить
        </BaseButton>
      </div>
    </div>

    <div
      v-if="authStore.currentUser && userHobbies.length > 0"
      class="user-hobbies__grid"
    >
      <UserHobbyCard
        v-for="hobby in userHobbies"
        :key="hobby"
        :title="hobby"
        :source="getHobbySource(hobby)"
        :is-selectable="isDeleteMode"
        :is-selected="isHobbySelected(hobby)"
        @toggle="toggleSelectedHobby"
      />
    </div>

    <div
      v-else-if="authStore.currentUser"
      class="user-hobbies__empty"
    >
      <h3 class="user-hobbies__empty-title">
        Хобби пока не добавлены
      </h3>

      <p class="user-hobbies__empty-text">
        Добавьте хобби вручную или пройдите анкету, чтобы получить персональную подборку.
      </p>

      <div class="user-hobbies__empty-actions">
        <BaseButton
          type="button"
          @click="startAdding"
        >
          Добавить хобби
        </BaseButton>

        <RouterLink
          to="/questionnaire"
          class="user-hobbies__empty-link user-hobbies__empty-link--secondary"
        >
          Пройти анкету
        </RouterLink>
      </div>
    </div>

    <div
      v-else
      class="user-hobbies__empty"
    >
      <h3 class="user-hobbies__empty-title">
        Войдите в аккаунт
      </h3>

      <p class="user-hobbies__empty-text">
        После входа в личном кабинете будет отображаться список ваших хобби.
      </p>

      <RouterLink
        to="/login"
        class="user-hobbies__empty-link"
      >
        Перейти ко входу
      </RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  computed,
  onMounted,
  ref,
} from 'vue'
import {
  useAuthStore,
  type AuthUser,
} from '@/stores/authStore'
import { useRecommendationStore } from '@/stores/recommendationStore'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import ProfileSectionTitle from '@/components/profile/ProfileSectionTitle.vue'
import UserHobbyCard from '@/components/profile/UserHobbyCard.vue'

const CURRENT_USER_STORAGE_KEY = 'hobby-advisor-current-user'
const REGISTERED_USERS_STORAGE_KEY = 'hobby-advisor-registered-users'

interface StoredUser extends AuthUser {
  password?: string
}

const authStore = useAuthStore()
const recommendationStore = useRecommendationStore()

const message = ref('')
const messageType = ref<'success' | 'error'>('success')
const isAdding = ref(false)
const isDeleteMode = ref(false)
const newHobbyTitle = ref('')
const selectedHobbies = ref<string[]>([])

const userHobbies = computed(() => {
  return authStore.currentUser?.hobbies || []
})

const normalizeText = (value: string) => {
  return value.trim().toLowerCase()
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

const saveCurrentUserToStorage = (user: AuthUser) => {
  localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user))
}

const updateRegisteredUserInStorage = (updatedUser: AuthUser) => {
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

const saveUserHobbies = (hobbies: string[]) => {
  if (!authStore.currentUser) {
    return
  }

  const updatedUser: AuthUser = {
    ...authStore.currentUser,
    hobbies,
  }

  authStore.setCurrentUser(updatedUser)
  saveCurrentUserToStorage(updatedUser)
  updateRegisteredUserInStorage(updatedUser)
}

const getHobbySource = (hobbyTitle: string): 'profile' | 'recommendation' => {
  const isFromLastRecommendations = recommendationStore.recommendations.some((recommendation) => {
    return normalizeText(recommendation.title) === normalizeText(hobbyTitle)
  })

  if (isFromLastRecommendations) {
    return 'recommendation'
  }

  return 'profile'
}

const showMessage = (text: string, type: 'success' | 'error') => {
  message.value = text
  messageType.value = type
}

const clearMessage = () => {
  message.value = ''
}

const startAdding = () => {
  clearMessage()
  isAdding.value = true
  isDeleteMode.value = false
  selectedHobbies.value = []
}

const cancelAdding = () => {
  clearMessage()
  isAdding.value = false
  newHobbyTitle.value = ''
}

const handleAddHobby = () => {
  if (!authStore.currentUser) {
    showMessage('Войдите в аккаунт, чтобы добавить хобби.', 'error')
    return
  }

  const preparedTitle = newHobbyTitle.value.trim()

  if (!preparedTitle) {
    showMessage('Введите название хобби.', 'error')
    return
  }

  const isAlreadyAdded = userHobbies.value.some((hobby) => {
    return normalizeText(hobby) === normalizeText(preparedTitle)
  })

  if (isAlreadyAdded) {
    showMessage('Такое хобби уже есть в вашем списке.', 'error')
    return
  }

  saveUserHobbies([
    ...userHobbies.value,
    preparedTitle,
  ])

  newHobbyTitle.value = ''
  isAdding.value = false

  showMessage(`Хобби «${preparedTitle}» добавлено в список.`, 'success')
}

const startDeleteMode = () => {
  clearMessage()
  isDeleteMode.value = true
  isAdding.value = false
  newHobbyTitle.value = ''
  selectedHobbies.value = []
}

const cancelDeleteMode = () => {
  clearMessage()
  isDeleteMode.value = false
  selectedHobbies.value = []
}

const isHobbySelected = (hobbyTitle: string) => {
  return selectedHobbies.value.some((hobby) => {
    return normalizeText(hobby) === normalizeText(hobbyTitle)
  })
}

const toggleSelectedHobby = (hobbyTitle: string) => {
  if (isHobbySelected(hobbyTitle)) {
    selectedHobbies.value = selectedHobbies.value.filter((hobby) => {
      return normalizeText(hobby) !== normalizeText(hobbyTitle)
    })

    return
  }

  selectedHobbies.value = [
    ...selectedHobbies.value,
    hobbyTitle,
  ]
}

const handleDeleteSelectedHobbies = () => {
  if (!authStore.currentUser) {
    showMessage('Войдите в аккаунт, чтобы изменить список хобби.', 'error')
    return
  }

  if (selectedHobbies.value.length === 0) {
    showMessage('Выберите хотя бы одно хобби для удаления.', 'error')
    return
  }

  const selectedTitles = selectedHobbies.value.map((hobby) => {
    return normalizeText(hobby)
  })

  const confirmed = window.confirm(
    `Удалить выбранные хобби из списка? Количество: ${selectedHobbies.value.length}.`,
  )

  if (!confirmed) {
    return
  }

  const updatedHobbies = userHobbies.value.filter((hobby) => {
    return !selectedTitles.includes(normalizeText(hobby))
  })

  saveUserHobbies(updatedHobbies)

  const deletedCount = selectedHobbies.value.length

  selectedHobbies.value = []
  isDeleteMode.value = false

  showMessage(`Удалено хобби: ${deletedCount}.`, 'success')
}

onMounted(() => {
  authStore.loadCurrentUser()

  if (!recommendationStore.hasRecommendations) {
    recommendationStore.loadLastRecommendations()
  }
})
</script>

<style scoped>
.user-hobbies {
  display: grid;
  gap: 22px;
}

.user-hobbies__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.user-hobbies__top-actions {
  display: flex;
  flex-shrink: 0;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
}

.user-hobbies__message {
  margin: 0;
  padding: 12px 14px;
  border-radius: var(--radius-sm);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.user-hobbies__message--success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.user-hobbies__message--error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.user-hobbies__add-form,
.user-hobbies__delete-panel {
  display: grid;
  gap: 16px;

  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.user-hobbies__add-field {
  display: grid;
  gap: 8px;
}

.user-hobbies__add-label {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 800;
  line-height: 1.3;
}

.user-hobbies__add-actions,
.user-hobbies__delete-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.user-hobbies__delete-panel {
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
}

.user-hobbies__delete-text {
  display: grid;
  gap: 6px;
}

.user-hobbies__delete-title {
  margin: 0;

  color: var(--color-text);
  font-size: 20px;
  line-height: 1.25;
}

.user-hobbies__delete-description {
  margin: 0;

  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.5;
}

.user-hobbies__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.user-hobbies__empty {
  display: grid;
  justify-items: start;
  gap: 12px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.user-hobbies__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.user-hobbies__empty-text {
  max-width: 680px;
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.user-hobbies__empty-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.user-hobbies__empty-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 40px;
  padding: 10px 14px;
  border-radius: var(--radius-sm);

  background: var(--color-primary);
  color: #ffffff;

  font-size: 14px;
  font-weight: 800;
  line-height: 1;
  text-decoration: none;

  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
}

.user-hobbies__empty-link:hover {
  background: var(--color-primary-dark);
}

.user-hobbies__empty-link--secondary {
  border: 1px solid var(--color-primary);
  background: transparent;
  color: var(--color-primary);
}

.user-hobbies__empty-link--secondary:hover {
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

@media (max-width: 860px) {
  .user-hobbies__top,
  .user-hobbies__delete-panel {
    grid-template-columns: 1fr;
  }

  .user-hobbies__top {
    display: grid;
  }

  .user-hobbies__top-actions {
    justify-content: flex-start;
  }

  .user-hobbies__delete-panel {
    align-items: start;
  }
}

@media (max-width: 760px) {
  .user-hobbies__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .user-hobbies__empty,
  .user-hobbies__add-form,
  .user-hobbies__delete-panel {
    padding: 20px;
  }

  .user-hobbies__top-actions,
  .user-hobbies__top-actions :deep(.base-button),
  .user-hobbies__add-actions,
  .user-hobbies__add-actions :deep(.base-button),
  .user-hobbies__delete-actions,
  .user-hobbies__delete-actions :deep(.base-button),
  .user-hobbies__empty-actions,
  .user-hobbies__empty-link {
    width: 100%;
  }
}
</style>