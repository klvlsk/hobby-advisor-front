<template>
  <section class="profile-info">
    <div class="profile-info__top">
      <ProfileSectionTitle
        label="Мои данные"
        title="Профиль пользователя"
        text="Здесь отображаются основные данные аккаунта, которые используются в личном кабинете и разделах сайта."
      />

      <BaseButton
        v-if="authStore.currentUser && !isEditing"
        type="button"
        variant="secondary"
        @click="startEditing"
      >
        Редактировать
      </BaseButton>
    </div>

    <p
      v-if="successMessage"
      class="profile-info__success"
    >
      {{ successMessage }}
    </p>

    <ProfileEditForm
      v-if="authStore.currentUser && isEditing"
      :user="authStore.currentUser"
      @save="handleSave"
      @cancel="cancelEditing"
    />

    <div
      v-else-if="authStore.currentUser"
      class="profile-info__card"
    >
      <div class="profile-info__avatar">
        {{ authStore.userInitials }}
      </div>

      <div class="profile-info__content">
        <div class="profile-info__main">
          <h3 class="profile-info__name">
            {{ authStore.currentUser.fullName }}
          </h3>

          <p class="profile-info__username">
            @{{ authStore.currentUser.username }}
          </p>
        </div>

        <dl class="profile-info__list">
          <div class="profile-info__item">
            <dt class="profile-info__term">
              Email
            </dt>

            <dd class="profile-info__value">
              {{ authStore.currentUser.email }}
            </dd>
          </div>

          <div class="profile-info__item">
            <dt class="profile-info__term">
              Телефон
            </dt>

            <dd class="profile-info__value">
              {{ authStore.currentUser.phone }}
            </dd>
          </div>

          <div class="profile-info__item">
            <dt class="profile-info__term">
              Город
            </dt>

            <dd class="profile-info__value">
              {{ authStore.currentUser.city }}
            </dd>
          </div>

          <div class="profile-info__item">
            <dt class="profile-info__term">
              Дата регистрации
            </dt>

            <dd class="profile-info__value">
              {{ registrationDate }}
            </dd>
          </div>
        </dl>
      </div>
    </div>

    <div
      v-else
      class="profile-info__empty"
    >
      <h3 class="profile-info__empty-title">
        Войдите в аккаунт
      </h3>

      <p class="profile-info__empty-text">
        Личный кабинет доступен после входа. В аккаунте отображаются ваши данные,
        хобби, рекомендации и другие разделы профиля.
      </p>

      <RouterLink
        to="/login"
        class="profile-info__empty-link"
      >
        Перейти ко входу
      </RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  computed,
  ref,
} from 'vue'
import {
  useAuthStore,
  type AuthUser,
} from '@/stores/authStore'
import BaseButton from '@/components/ui/BaseButton.vue'
import ProfileSectionTitle from '@/components/profile/ProfileSectionTitle.vue'
import ProfileEditForm from '@/components/profile/ProfileEditForm.vue'

const CURRENT_USER_STORAGE_KEY = 'hobby-advisor-current-user'
const REGISTERED_USERS_STORAGE_KEY = 'hobby-advisor-registered-users'

interface StoredUser extends AuthUser {
  password?: string
}

const authStore = useAuthStore()

const isEditing = ref(false)
const successMessage = ref('')

const registrationDate = computed(() => {
  if (!authStore.currentUser?.createdAt) {
    return 'Не указана'
  }

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(authStore.currentUser.createdAt))
})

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
      fullName: updatedUser.fullName,
      username: updatedUser.username,
      email: updatedUser.email,
      phone: updatedUser.phone,
      city: updatedUser.city,
    }
  })

  localStorage.setItem(REGISTERED_USERS_STORAGE_KEY, JSON.stringify(updatedRegisteredUsers))
}

const startEditing = () => {
  successMessage.value = ''
  isEditing.value = true
}

const cancelEditing = () => {
  successMessage.value = ''
  isEditing.value = false
}

const handleSave = (updatedUser: AuthUser) => {
  authStore.setCurrentUser(updatedUser)
  saveCurrentUserToStorage(updatedUser)
  updateRegisteredUserInStorage(updatedUser)

  isEditing.value = false
  successMessage.value = 'Данные профиля сохранены.'
}
</script>

<style scoped>
.profile-info {
  display: grid;
  gap: 22px;
}

.profile-info__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.profile-info__success {
  margin: 0;
  padding: 12px 14px;
  border: 1px solid rgba(22, 163, 74, 0.25);
  border-radius: var(--radius-sm);

  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.profile-info__card {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 24px;
  align-items: start;

  padding: 28px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.profile-info__avatar {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 86px;
  height: 86px;
  border-radius: 50%;

  background: var(--color-primary);
  color: #ffffff;

  font-size: 28px;
  font-weight: 900;
  line-height: 1;
}

.profile-info__content {
  display: grid;
  gap: 22px;
}

.profile-info__main {
  display: grid;
  gap: 6px;
}

.profile-info__name {
  margin: 0;

  color: var(--color-text);
  font-size: 26px;
  line-height: 1.2;
}

.profile-info__username {
  margin: 0;

  color: var(--color-primary);
  font-size: 16px;
  font-weight: 800;
  line-height: 1.4;
}

.profile-info__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  margin: 0;
}

.profile-info__item {
  display: grid;
  gap: 6px;

  padding: 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-background);
}

.profile-info__term {
  color: var(--color-muted);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.3;
}

.profile-info__value {
  margin: 0;

  color: var(--color-text);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.4;
  word-break: break-word;
}

.profile-info__empty {
  display: grid;
  justify-items: start;
  gap: 14px;

  padding: 28px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.profile-info__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 24px;
  line-height: 1.25;
}

.profile-info__empty-text {
  max-width: 620px;
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.6;
}

.profile-info__empty-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 42px;
  padding: 10px 16px;
  border-radius: var(--radius-sm);

  background: var(--color-primary);
  color: #ffffff;

  font-weight: 800;
  line-height: 1;
  text-decoration: none;

  transition:
    background-color 0.2s ease,
    opacity 0.2s ease;
}

.profile-info__empty-link:hover {
  background: var(--color-primary-dark);
}

@media (max-width: 760px) {
  .profile-info__top {
    display: grid;
  }

  .profile-info__top :deep(.base-button) {
    width: fit-content;
  }

  .profile-info__card {
    grid-template-columns: 1fr;
  }

  .profile-info__avatar {
    width: 76px;
    height: 76px;

    font-size: 24px;
  }

  .profile-info__list {
    grid-template-columns: 1fr;
  }

  .profile-info__name {
    font-size: 23px;
  }
}

@media (max-width: 520px) {
  .profile-info__card,
  .profile-info__empty {
    padding: 20px;
  }

  .profile-info__top :deep(.base-button) {
    width: 100%;
  }
}
</style>