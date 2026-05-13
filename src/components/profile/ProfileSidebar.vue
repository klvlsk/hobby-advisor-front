<template>
  <aside class="profile-sidebar">
    <div class="profile-sidebar__card">
      <p class="profile-sidebar__label">
        Личный кабинет
      </p>

      <nav class="profile-sidebar__nav">
        <a
          v-for="item in menuItems"
          :key="item.href"
          :href="item.href"
          class="profile-sidebar__link"
        >
          <span>
            {{ item.label }}
          </span>

          <span
            v-if="item.isNotifications && notificationStore.unreadNotificationsCount > 0"
            class="profile-sidebar__badge"
          >
            {{ notificationStore.unreadNotificationsCount }}
          </span>
        </a>
      </nav>
    </div>
  </aside>
</template>

<script setup lang="ts">
import {
  computed,
  onMounted,
  watch,
} from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useNotificationStore } from '@/stores/notificationStore'

const authStore = useAuthStore()
const notificationStore = useNotificationStore()

const currentUserId = computed(() => {
  return authStore.currentUser?.id || null
})

const menuItems = [
  {
    label: 'Мои данные',
    href: '#profile-info',
    isNotifications: false,
  },
  {
    label: 'Мои хобби',
    href: '#hobbies',
    isNotifications: false,
  },
  {
    label: 'История анкет',
    href: '#history',
    isNotifications: false,
  },
  {
    label: 'Последние рекомендации',
    href: '#recommendations',
    isNotifications: false,
  },
  {
    label: 'Лайкнутые посты',
    href: '#liked-posts',
    isNotifications: false,
  },
  {
    label: 'Уведомления',
    href: '#notifications',
    isNotifications: true,
  },
  {
    label: 'Обратная связь',
    href: '#feedback',
    isNotifications: false,
  },
]

const loadNotifications = () => {
  notificationStore.loadNotifications(currentUserId.value)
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
.profile-sidebar {
  position: sticky;
  top: 96px;
}

.profile-sidebar__card {
  display: grid;
  gap: 16px;

  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.profile-sidebar__label {
  margin: 0;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--color-border);

  color: var(--color-text);
  font-size: 17px;
  font-weight: 800;
  line-height: 1.3;
}

.profile-sidebar__nav {
  display: grid;
  gap: 6px;
}

.profile-sidebar__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;

  min-height: 40px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);

  color: var(--color-muted);

  font-size: 15px;
  font-weight: 700;
  line-height: 1.35;
  text-decoration: none;

  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.profile-sidebar__link:hover {
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

.profile-sidebar__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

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

@media (max-width: 900px) {
  .profile-sidebar {
    position: static;
  }

  .profile-sidebar__nav {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .profile-sidebar__nav {
    grid-template-columns: 1fr;
  }
}
</style>