<template>
  <article
    class="friend-accepted-notification"
    :class="{ 'friend-accepted-notification--new': notification.status === 'new' }"
  >
    <div class="friend-accepted-notification__header">
      <div class="friend-accepted-notification__main">
        <p class="friend-accepted-notification__type">
          Заявка принята
        </p>

        <h3 class="friend-accepted-notification__title">
          {{ notification.title }}
        </h3>
      </div>

      <span class="friend-accepted-notification__date">
        {{ formattedDate }}
      </span>
    </div>

    <p class="friend-accepted-notification__text">
      {{ notification.text }}
    </p>

    <div
      v-if="notification.sender"
      class="friend-accepted-notification__user"
    >
      <div class="friend-accepted-notification__avatar">
        {{ senderInitials }}
      </div>

      <div class="friend-accepted-notification__user-info">
        <h4 class="friend-accepted-notification__user-name">
          {{ notification.sender.fullName }}
        </h4>

        <p class="friend-accepted-notification__user-meta">
          @{{ notification.sender.username }} · {{ notification.sender.city }}
        </p>
      </div>
    </div>

    <div
      v-if="visibleHobbies.length > 0"
      class="friend-accepted-notification__hobbies"
    >
      <p class="friend-accepted-notification__hobbies-title">
        Общие или выбранные хобби
      </p>

      <div class="friend-accepted-notification__tags">
        <span
          v-for="hobby in visibleHobbies"
          :key="hobby"
          class="friend-accepted-notification__tag"
        >
          {{ hobby }}
        </span>
      </div>
    </div>

    <div
      v-if="notification.sender && notification.isContactsAvailable"
      class="friend-accepted-notification__contacts"
    >
      <h4 class="friend-accepted-notification__contacts-title">
        Контактные данные
      </h4>

      <dl class="friend-accepted-notification__contacts-list">
        <div class="friend-accepted-notification__contacts-item">
          <dt>Email</dt>
          <dd>{{ notification.sender.email }}</dd>
        </div>

        <div class="friend-accepted-notification__contacts-item">
          <dt>Телефон</dt>
          <dd>{{ notification.sender.phone }}</dd>
        </div>
      </dl>
    </div>

    <div class="friend-accepted-notification__footer">
      <span
        class="friend-accepted-notification__status"
        :class="`friend-accepted-notification__status--${notification.status}`"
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

const senderInitials = computed(() => {
  if (!props.notification.sender) {
    return '?'
  }

  return props.notification.sender.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => {
      return part[0]?.toUpperCase()
    })
    .join('')
})

const visibleHobbies = computed(() => {
  if (props.notification.sharedHobbies && props.notification.sharedHobbies.length > 0) {
    return props.notification.sharedHobbies
  }

  return props.notification.sender?.hobbies || []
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
.friend-accepted-notification {
  display: grid;
  gap: 16px;

  padding: 22px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.friend-accepted-notification--new {
  border-color: rgba(22, 163, 74, 0.35);
  background: rgba(22, 163, 74, 0.045);
}

.friend-accepted-notification__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.friend-accepted-notification__main {
  display: grid;
  gap: 8px;
}

.friend-accepted-notification__type {
  width: fit-content;
  margin: 0;
  padding: 5px 9px;
  border-radius: 999px;

  background: rgba(22, 163, 74, 0.1);
  color: var(--color-success);

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
}

.friend-accepted-notification__title {
  margin: 0;

  color: var(--color-text);
  font-size: 21px;
  line-height: 1.25;
}

.friend-accepted-notification__date {
  flex-shrink: 0;

  color: var(--color-muted);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.35;
  text-align: right;
}

.friend-accepted-notification__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.friend-accepted-notification__user {
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.friend-accepted-notification__avatar {
  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  width: 48px;
  height: 48px;
  border-radius: 50%;

  background: var(--color-success);
  color: #ffffff;

  font-size: 15px;
  font-weight: 900;
  line-height: 1;
}

.friend-accepted-notification__user-info {
  display: grid;
  gap: 4px;
}

.friend-accepted-notification__user-name {
  margin: 0;

  color: var(--color-text);
  font-size: 17px;
  line-height: 1.25;
}

.friend-accepted-notification__user-meta {
  margin: 0;

  color: var(--color-muted);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.35;
}

.friend-accepted-notification__hobbies,
.friend-accepted-notification__contacts {
  display: grid;
  gap: 10px;
}

.friend-accepted-notification__hobbies-title,
.friend-accepted-notification__contacts-title {
  margin: 0;

  color: var(--color-text);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.35;
}

.friend-accepted-notification__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.friend-accepted-notification__tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 30px;
  padding: 7px 10px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 13px;
  font-weight: 800;
  line-height: 1;
}

.friend-accepted-notification__contacts {
  padding: 14px;
  border: 1px solid rgba(22, 163, 74, 0.22);
  border-radius: var(--radius-md);
  background: rgba(22, 163, 74, 0.06);
}

.friend-accepted-notification__contacts-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;

  margin: 0;
}

.friend-accepted-notification__contacts-item {
  display: grid;
  gap: 4px;

  padding: 10px;
  border-radius: var(--radius-sm);
  background: var(--color-surface);
}

.friend-accepted-notification__contacts-item dt {
  color: var(--color-muted);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.3;
}

.friend-accepted-notification__contacts-item dd {
  margin: 0;

  color: var(--color-text);
  font-size: 14px;
  font-weight: 800;
  line-height: 1.4;
  word-break: break-word;
}

.friend-accepted-notification__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;

  padding-top: 12px;
  border-top: 1px solid var(--color-border);
}

.friend-accepted-notification__status {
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

.friend-accepted-notification__status--new {
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

.friend-accepted-notification__status--read {
  background: var(--color-background);
  color: var(--color-muted);
}

.friend-accepted-notification__status--accepted {
  background: rgba(22, 163, 74, 0.1);
  color: var(--color-success);
}

.friend-accepted-notification__status--declined {
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

@media (max-width: 720px) {
  .friend-accepted-notification__header,
  .friend-accepted-notification__footer {
    display: grid;
  }

  .friend-accepted-notification__date {
    text-align: left;
  }

  .friend-accepted-notification__contacts-list {
    grid-template-columns: 1fr;
  }

  .friend-accepted-notification__footer :deep(.base-button) {
    width: fit-content;
  }
}

@media (max-width: 520px) {
  .friend-accepted-notification {
    padding: 20px;
  }

  .friend-accepted-notification__footer :deep(.base-button) {
    width: 100%;
  }
}
</style>