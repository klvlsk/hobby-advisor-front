<template>
  <div class="profile-dropdown">
    <div
      v-if="authStore.isAuthenticated"
      class="profile-dropdown__wrapper"
    >
      <button
        class="profile-dropdown__button"
        type="button"
      >
        <span class="profile-dropdown__initials">
          {{ authStore.userInitials }}
        </span>

        <span class="profile-dropdown__button-text">
          ЛК
        </span>

        <span
          v-if="notificationStore.unreadNotificationsCount > 0"
          class="profile-dropdown__badge"
        >
          {{ notificationStore.unreadNotificationsCount }}
        </span>
      </button>

      <div class="profile-dropdown__menu">
        <div class="profile-dropdown__user">
          <p class="profile-dropdown__name">
            {{ authStore.currentUser?.fullName }}
          </p>

          <p class="profile-dropdown__username">
            @{{ authStore.currentUser?.username }}
          </p>
        </div>

        <nav class="profile-dropdown__nav">
          <RouterLink
            v-for="item in menuItems"
            :key="item.to"
            :to="item.to"
            class="profile-dropdown__link"
          >
            <span>
              {{ item.label }}
            </span>

            <span
              v-if="item.isNotifications && notificationStore.unreadNotificationsCount > 0"
              class="profile-dropdown__link-badge"
            >
              {{ notificationStore.unreadNotificationsCount }}
            </span>
          </RouterLink>

          <button
            class="profile-dropdown__logout"
            type="button"
            @click="handleLogout"
          >
            Выйти
          </button>
        </nav>
      </div>
    </div>

    <div
      v-else
      class="profile-dropdown__auth"
    >
      <RouterLink
        to="/login"
        class="profile-dropdown__auth-link"
      >
        Вход
      </RouterLink>

      <span class="profile-dropdown__auth-separator">
        /
      </span>

      <RouterLink
        to="/register"
        class="profile-dropdown__auth-link"
      >
        Регистрация
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  onMounted,
  watch,
} from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useNotificationStore } from '@/stores/notificationStore'

const router = useRouter()
const authStore = useAuthStore()
const notificationStore = useNotificationStore()

const currentUserId = computed(() => {
  return authStore.currentUser?.id || null
})

const userMenuItems = [
  {
    label: 'Мой профиль',
    to: '/profile#profile-info',
    isNotifications: false,
  },
  {
    label: 'Мои рекомендации',
    to: '/profile#recommendations',
    isNotifications: false,
  },
  {
    label: 'История анкет',
    to: '/profile#history',
    isNotifications: false,
  },
  {
    label: 'Мои хобби',
    to: '/profile#hobbies',
    isNotifications: false,
  },
  {
    label: 'Лайкнутые посты',
    to: '/profile#liked-posts',
    isNotifications: false,
  },
  {
    label: 'Уведомления',
    to: '/profile#notifications',
    isNotifications: true,
  },
  {
    label: 'Обратная связь',
    to: '/profile#feedback',
    isNotifications: false,
  },
]

const adminMenuItems = [
  {
    label: 'Админ-панель',
    to: '/admin',
    isNotifications: false,
  },
  {
    label: 'Модерация постов',
    to: '/admin#moderation',
    isNotifications: false,
  },
  {
    label: 'Пользователи',
    to: '/admin#users',
    isNotifications: false,
  },
  {
    label: 'Уведомления админа',
    to: '/profile#notifications',
    isNotifications: true,
  },
]

const menuItems = computed(() => {
  if (authStore.currentUser?.role === 'admin') {
    return adminMenuItems
  }

  return userMenuItems
})

const loadNotifications = () => {
  if (!authStore.isAuthenticated) {
    return
  }

  notificationStore.loadNotifications(currentUserId.value)
}

const handleLogout = async () => {
  authStore.logout()
  notificationStore.loadNotifications(null)

  await router.push('/')
}

watch(
  currentUserId,
  () => {
    loadNotifications()
  },
)

onMounted(() => {
  authStore.loadCurrentUser()
  loadNotifications()
})
</script>

<style scoped>
.profile-dropdown {
  position: relative;
}

.profile-dropdown__wrapper {
  position: relative;
}

.profile-dropdown__button {
  position: relative;

  display: inline-flex;
  align-items: center;
  gap: 8px;

  min-height: 42px;
  padding: 7px 12px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-surface);
  color: var(--color-text);

  font: inherit;
  font-size: 14px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.profile-dropdown__button:hover {
  border-color: var(--color-primary);
  box-shadow: 0 8px 18px rgba(108, 99, 255, 0.12);
}

.profile-dropdown__initials {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 28px;
  height: 28px;
  border-radius: 50%;

  background: var(--color-primary);
  color: #ffffff;

  font-size: 12px;
  font-weight: 900;
  line-height: 1;
}

.profile-dropdown__button-text {
  line-height: 1;
}

.profile-dropdown__badge {
  position: absolute;
  top: -6px;
  right: -6px;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border: 2px solid var(--color-surface);
  border-radius: 999px;

  background: var(--color-danger);
  color: #ffffff;

  font-size: 12px;
  font-weight: 900;
  line-height: 1;
}

.profile-dropdown__menu {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  z-index: 20;

  display: none;

  min-width: 260px;
  padding: 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.profile-dropdown__wrapper:hover .profile-dropdown__menu,
.profile-dropdown__wrapper:focus-within .profile-dropdown__menu {
  display: grid;
  gap: 12px;
}

.profile-dropdown__user {
  display: grid;
  gap: 4px;

  padding: 8px 8px 12px;
  border-bottom: 1px solid var(--color-border);
}

.profile-dropdown__name {
  margin: 0;

  color: var(--color-text);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.35;
}

.profile-dropdown__username {
  margin: 0;

  color: var(--color-muted);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.35;
}

.profile-dropdown__nav {
  display: grid;
  gap: 4px;
}

.profile-dropdown__link,
.profile-dropdown__logout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;

  width: 100%;
  min-height: 38px;
  padding: 9px 10px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-muted);

  font: inherit;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.35;
  text-align: left;
  text-decoration: none;
  cursor: pointer;

  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.profile-dropdown__link:hover {
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

.profile-dropdown__logout:hover {
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.profile-dropdown__link-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;

  background: var(--color-danger);
  color: #ffffff;

  font-size: 12px;
  font-weight: 900;
  line-height: 1;
}

.profile-dropdown__auth {
  display: inline-flex;
  align-items: center;
  gap: 6px;

  color: var(--color-muted);

  font-size: 14px;
  font-weight: 800;
  line-height: 1;
}

.profile-dropdown__auth-link {
  color: var(--color-text);
  text-decoration: none;

  transition: color 0.2s ease;
}

.profile-dropdown__auth-link:hover {
  color: var(--color-primary);
}

.profile-dropdown__auth-separator {
  color: var(--color-muted);
}

@media (max-width: 680px) {
  .profile-dropdown__button-text {
    display: none;
  }

  .profile-dropdown__menu {
    right: -8px;
  }
}
</style>