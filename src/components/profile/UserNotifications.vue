<template>
  <section class="user-notifications">
    <div class="user-notifications__top">
      <ProfileSectionTitle
        label="Уведомления"
        title="Сообщения и заявки"
        text="Здесь отображаются заявки в друзья, системные уведомления, ответы на обращения и сообщения о принятых заявках."
      />

      <div
        v-if="authStore.currentUser && notificationStore.notifications.length > 0"
        class="user-notifications__counter"
      >
        Новых: {{ notificationStore.unreadNotificationsCount }}
      </div>
    </div>

    <BaseLoader
      v-if="notificationStore.isLoading"
      text="Загружаем уведомления..."
    />

    <p
      v-if="notificationStore.successMessage"
      class="user-notifications__message user-notifications__message--success"
    >
      {{ notificationStore.successMessage }}
    </p>

    <p
      v-if="notificationStore.errorMessage"
      class="user-notifications__message user-notifications__message--error"
    >
      {{ notificationStore.errorMessage }}
    </p>

    <div
      v-if="!notificationStore.isLoading && authStore.currentUser && notificationStore.notifications.length > 0"
      class="user-notifications__list"
    >
      <FriendRequestNotification
        v-for="notification in friendRequestNotifications"
        :key="notification.id"
        :notification="notification"
        @accept-request="handleAcceptFriendRequest"
        @decline-request="handleDeclineFriendRequest"
      />

      <FriendAcceptedNotification
        v-for="notification in friendAcceptedNotifications"
        :key="notification.id"
        :notification="notification"
        @mark-read="handleMarkAsRead"
      />

      <NotificationItem
        v-for="notification in commonNotifications"
        :key="notification.id"
        :notification="notification"
        @mark-read="handleMarkAsRead"
      />
    </div>

    <div
      v-else-if="!notificationStore.isLoading && authStore.currentUser"
      class="user-notifications__empty"
    >
      <h3 class="user-notifications__empty-title">
        Новых уведомлений нет
      </h3>

      <p class="user-notifications__empty-text">
        Здесь появляются заявки в друзья, ответы на обращения и системные сообщения.
      </p>
    </div>

    <div
      v-else-if="!notificationStore.isLoading"
      class="user-notifications__empty"
    >
      <h3 class="user-notifications__empty-title">
        Войдите в аккаунт
      </h3>

      <p class="user-notifications__empty-text">
        После входа в личном кабинете будут отображаться ваши уведомления и заявки в друзья.
      </p>

      <RouterLink
        to="/login"
        class="user-notifications__empty-link"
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
} from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useNotificationStore } from '@/stores/notificationStore'
import BaseLoader from '@/components/ui/BaseLoader.vue'
import ProfileSectionTitle from '@/components/profile/ProfileSectionTitle.vue'
import NotificationItem from '@/components/profile/NotificationItem.vue'
import FriendRequestNotification from '@/components/profile/FriendRequestNotification.vue'
import FriendAcceptedNotification from '@/components/profile/FriendAcceptedNotification.vue'

const authStore = useAuthStore()
const notificationStore = useNotificationStore()

const currentUserId = computed(() => {
  return authStore.currentUser?.id || null
})

const friendRequestNotifications = computed(() => {
  return notificationStore.sortedNotifications.filter((notification) => {
    return notification.type === 'friend-request'
  })
})

const friendAcceptedNotifications = computed(() => {
  return notificationStore.sortedNotifications.filter((notification) => {
    return notification.type === 'friend-accepted'
  })
})

const commonNotifications = computed(() => {
  return notificationStore.sortedNotifications.filter((notification) => {
    return notification.type === 'system' || notification.type === 'feedback-reply'
  })
})

const handleMarkAsRead = (notificationId: number) => {
  notificationStore.markAsRead(notificationId, currentUserId.value)
}

const handleDeclineFriendRequest = (notificationId: number) => {
  notificationStore.declineFriendRequest(notificationId, currentUserId.value)
}

const handleAcceptFriendRequest = (notificationId: number) => {
  if (!authStore.currentUser) {
    return
  }

  notificationStore.acceptFriendRequest(notificationId, authStore.currentUser)
}

onMounted(() => {
  authStore.loadCurrentUser()
  notificationStore.loadNotifications(currentUserId.value)
})
</script>

<style scoped>
.user-notifications {
  display: grid;
  gap: 22px;
}

.user-notifications__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.user-notifications__counter {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  min-height: 34px;
  padding: 8px 12px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 14px;
  font-weight: 800;
  line-height: 1;
}

.user-notifications__message {
  margin: 0;
  padding: 12px 14px;
  border-radius: var(--radius-sm);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.user-notifications__message--success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.user-notifications__message--error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.user-notifications__list {
  display: grid;
  gap: 16px;
}

.user-notifications__empty {
  display: grid;
  justify-items: start;
  gap: 12px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.user-notifications__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.user-notifications__empty-text {
  max-width: 680px;
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.user-notifications__empty-link {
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
    opacity 0.2s ease;
}

.user-notifications__empty-link:hover {
  background: var(--color-primary-dark);
}

@media (max-width: 760px) {
  .user-notifications__top {
    display: grid;
  }

  .user-notifications__counter {
    width: fit-content;
  }
}

@media (max-width: 520px) {
  .user-notifications__empty {
    padding: 20px;
  }

  .user-notifications__empty-link {
    width: 100%;
  }
}
</style>