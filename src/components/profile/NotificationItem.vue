<template>
  <article
    class="notification-item"
    :class="{ 'notification-item--new': notification.status === 'new' }"
  >
    <div class="notification-item__header">
      <div class="notification-item__main">
        <p class="notification-item__type">
          {{ notificationTypeText }}
        </p>

        <h3 class="notification-item__title">
          {{ notification.title }}
        </h3>
      </div>

      <span class="notification-item__date">
        {{ formattedDate }}
      </span>
    </div>

    <p class="notification-item__text">
      {{ notification.text }}
    </p>

    <div class="notification-item__footer">
      <span
        class="notification-item__status"
        :class="`notification-item__status--${notification.status}`"
      >
        {{ statusText }}
      </span>

      <BaseButton
        v-if="notification.status === 'new'"
        type="button"
        variant="secondary"
        @click="emit('mark-read', notification.id)"
      >
        Отметить как прочитанное
      </BaseButton>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { AppNotification } from '@/stores/notificationStore'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps<{
  notification: AppNotification
}>()

const emit = defineEmits<{
  'mark-read': [notificationId: number]
}>()

const formattedDate = computed(() => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(props.notification.createdAt))
})

const notificationTypeText = computed(() => {
  if (props.notification.type === 'system') {
    return 'Системное уведомление'
  }

  if (props.notification.type === 'feedback-reply') {
    return 'Ответ на обращение'
  }

  if (props.notification.type === 'friend-accepted') {
    return 'Заявка принята'
  }

  return 'Уведомление'
})

const statusText = computed(() => {
  const statusLabels: Record<AppNotification['status'], string> = {
    new: 'Новое',
    read: 'Прочитано',
    accepted: 'Принято',
    declined: 'Отклонено',
  }

  return statusLabels[props.notification.status]
})
</script>

<style scoped>
.notification-item {
  display: grid;
  gap: 14px;

  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.notification-item--new {
  border-color: rgba(108, 99, 255, 0.35);
  background: rgba(108, 99, 255, 0.045);
}

.notification-item__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.notification-item__main {
  display: grid;
  gap: 8px;
}

.notification-item__type {
  width: fit-content;
  margin: 0;
  padding: 5px 9px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
}

.notification-item__title {
  margin: 0;

  color: var(--color-text);
  font-size: 21px;
  line-height: 1.25;
}

.notification-item__date {
  flex-shrink: 0;

  color: var(--color-muted);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.35;
  text-align: right;
}

.notification-item__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.notification-item__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;

  padding-top: 12px;
  border-top: 1px solid var(--color-border);
}

.notification-item__status {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 30px;
  padding: 7px 10px;
  border-radius: 999px;

  font-size: 13px;
  font-weight: 800;
  line-height: 1;
}

.notification-item__status--new {
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

.notification-item__status--read {
  background: var(--color-background);
  color: var(--color-muted);
}

.notification-item__status--accepted {
  background: rgba(22, 163, 74, 0.1);
  color: var(--color-success);
}

.notification-item__status--declined {
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

@media (max-width: 680px) {
  .notification-item__header,
  .notification-item__footer {
    display: grid;
  }

  .notification-item__date {
    text-align: left;
  }

  .notification-item__footer :deep(.base-button) {
    width: fit-content;
  }
}

@media (max-width: 520px) {
  .notification-item {
    padding: 20px;
  }

  .notification-item__footer :deep(.base-button) {
    width: 100%;
  }
}
</style>