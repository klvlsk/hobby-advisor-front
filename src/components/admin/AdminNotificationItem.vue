<template>
  <article
    class="admin-notification-item"
    :class="{ 'admin-notification-item--new': notification.status === 'new' }"
  >
    <div class="admin-notification-item__header">
      <div class="admin-notification-item__main">
        <p
          class="admin-notification-item__type"
          :class="`admin-notification-item__type--${notification.type}`"
        >
          {{ typeText }}
        </p>

        <h3 class="admin-notification-item__title">
          {{ notification.title }}
        </h3>
      </div>

      <span class="admin-notification-item__date">
        {{ formattedDate }}
      </span>
    </div>

    <p class="admin-notification-item__text">
      {{ notification.text }}
    </p>

    <p
      v-if="notification.sourceLabel"
      class="admin-notification-item__source"
    >
      Источник: {{ notification.sourceLabel }}
    </p>

    <div class="admin-notification-item__footer">
      <span
        class="admin-notification-item__status"
        :class="`admin-notification-item__status--${notification.status}`"
      >
        {{ statusText }}
      </span>

      <div class="admin-notification-item__actions">
        <a
          v-if="notification.relatedSection"
          :href="notification.relatedSection"
          class="admin-notification-item__link"
        >
          Перейти к разделу
        </a>

        <BaseButton
          v-if="notification.status === 'new'"
          type="button"
          variant="secondary"
          @click="emit('mark-read', notification.id)"
        >
          Отметить как прочитанное
        </BaseButton>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { AdminNotification } from '@/stores/adminStore'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps<{
  notification: AdminNotification
}>()

const emit = defineEmits<{
  'mark-read': [notificationId: string]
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

const typeText = computed(() => {
  const labels: Record<AdminNotification['type'], string> = {
    'post-moderation': 'Новый пост на модерацию',
    feedback: 'Новый отзыв',
    complaint: 'Жалоба',
    system: 'Системное уведомление',
  }

  return labels[props.notification.type]
})

const statusText = computed(() => {
  if (props.notification.status === 'new') {
    return 'Новое'
  }

  return 'Прочитано'
})
</script>

<style scoped>
.admin-notification-item {
  display: grid;
  gap: 14px;

  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.admin-notification-item--new {
  border-color: rgba(108, 99, 255, 0.35);
  background: rgba(108, 99, 255, 0.045);
}

.admin-notification-item__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.admin-notification-item__main {
  display: grid;
  gap: 8px;
}

.admin-notification-item__type {
  width: fit-content;
  margin: 0;
  padding: 5px 9px;
  border-radius: 999px;

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
}

.admin-notification-item__type--post-moderation {
  background: rgba(245, 158, 11, 0.12);
  color: #b45309;
}

.admin-notification-item__type--feedback {
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

.admin-notification-item__type--complaint {
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.admin-notification-item__type--system {
  background: rgba(22, 163, 74, 0.1);
  color: var(--color-success);
}

.admin-notification-item__title {
  margin: 0;

  color: var(--color-text);
  font-size: 21px;
  line-height: 1.25;
}

.admin-notification-item__date {
  flex-shrink: 0;

  color: var(--color-muted);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.35;
  text-align: right;
}

.admin-notification-item__text,
.admin-notification-item__source {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.admin-notification-item__source {
  font-weight: 700;
}

.admin-notification-item__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;

  padding-top: 12px;
  border-top: 1px solid var(--color-border);
}

.admin-notification-item__status {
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

.admin-notification-item__status--new {
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

.admin-notification-item__status--read {
  background: var(--color-background);
  color: var(--color-muted);
}

.admin-notification-item__actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
}

.admin-notification-item__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 38px;
  padding: 9px 12px;
  border-radius: var(--radius-sm);

  background: var(--color-primary);
  color: #ffffff;

  font-size: 14px;
  font-weight: 800;
  line-height: 1;
  text-decoration: none;
}

@media (max-width: 720px) {
  .admin-notification-item__header,
  .admin-notification-item__footer {
    display: grid;
  }

  .admin-notification-item__date {
    text-align: left;
  }

  .admin-notification-item__actions {
    justify-content: flex-start;
  }
}

@media (max-width: 520px) {
  .admin-notification-item {
    padding: 20px;
  }

  .admin-notification-item__actions,
  .admin-notification-item__actions :deep(.base-button),
  .admin-notification-item__link {
    width: 100%;
  }
}
</style>