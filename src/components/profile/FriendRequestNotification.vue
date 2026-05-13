<template>
  <article class="friend-request-notification">
    <div class="friend-request-notification__header">
      <div class="friend-request-notification__main">
        <p class="friend-request-notification__type">
          Заявка в друзья
        </p>

        <h3 class="friend-request-notification__title">
          {{ notification.title }}
        </h3>
      </div>

      <span class="friend-request-notification__date">
        {{ formattedDate }}
      </span>
    </div>

    <p class="friend-request-notification__text">
      {{ notification.text }}
    </p>

    <div
      v-if="notification.sender"
      class="friend-request-notification__sender"
    >
      <div class="friend-request-notification__avatar">
        {{ senderInitials }}
      </div>

      <div class="friend-request-notification__sender-info">
        <h4 class="friend-request-notification__sender-name">
          {{ notification.sender.fullName }}
        </h4>

        <p class="friend-request-notification__sender-meta">
          @{{ notification.sender.username }} · {{ notification.sender.city }}
        </p>
      </div>
    </div>

    <div
      v-if="visibleHobbies.length > 0"
      class="friend-request-notification__hobbies"
    >
      <p class="friend-request-notification__hobbies-title">
        Общие или выбранные хобби
      </p>

      <div class="friend-request-notification__tags">
        <span
          v-for="hobby in visibleHobbies"
          :key="hobby"
          class="friend-request-notification__tag"
        >
          {{ hobby }}
        </span>
      </div>
    </div>

    <div
      v-if="notification.status === 'new' && isConfirming"
      class="friend-request-notification__confirm"
    >
      <label class="friend-request-notification__confirm-label">
        <input
          v-model="isConsentGiven"
          class="friend-request-notification__confirm-input"
          type="checkbox"
        >

        <span class="friend-request-notification__confirm-marker">
          <svg
            class="friend-request-notification__confirm-check"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path
              d="M3.5 8.2L6.6 11.2L12.8 4.8"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>

        <span class="friend-request-notification__confirm-text">
          Я согласен/согласна, что мои контактные данные будут показаны этому пользователю.
        </span>
      </label>
    </div>

    <div
      v-if="notification.status === 'accepted' && notification.sender && notification.isContactsAvailable"
      class="friend-request-notification__contacts"
    >
      <h4 class="friend-request-notification__contacts-title">
        Контактные данные доступны
      </h4>

      <dl class="friend-request-notification__contacts-list">
        <div class="friend-request-notification__contacts-item">
          <dt>Email</dt>
          <dd>{{ notification.sender.email }}</dd>
        </div>

        <div class="friend-request-notification__contacts-item">
          <dt>Телефон</dt>
          <dd>{{ notification.sender.phone }}</dd>
        </div>
      </dl>
    </div>

    <div class="friend-request-notification__footer">
      <span
        class="friend-request-notification__status"
        :class="`friend-request-notification__status--${notification.status}`"
      >
        {{ statusText }}
      </span>

      <div
        v-if="notification.status === 'new'"
        class="friend-request-notification__actions"
      >
        <template v-if="isConfirming">
          <BaseButton
            type="button"
            :disabled="!isConsentGiven"
            @click="handleConfirmAccept"
          >
            Подтвердить принятие
          </BaseButton>

          <BaseButton
            type="button"
            variant="secondary"
            @click="cancelConfirming"
          >
            Отменить
          </BaseButton>
        </template>

        <template v-else>
          <BaseButton
            type="button"
            @click="startConfirming"
          >
            Принять
          </BaseButton>

          <BaseButton
            type="button"
            variant="secondary"
            @click="emit('decline-request', notification.id)"
          >
            Отклонить
          </BaseButton>
        </template>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import {
  computed,
  ref,
} from 'vue'
import type { AppNotification } from '@/stores/notificationStore'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps<{
  notification: AppNotification
}>()

const emit = defineEmits<{
  'accept-request': [notificationId: number]
  'decline-request': [notificationId: number]
}>()

const isConfirming = ref(false)
const isConsentGiven = ref(false)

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
    new: 'Новая заявка',
    read: 'Прочитано',
    accepted: 'Принято',
    declined: 'Отклонено',
  }

  return statusLabels[props.notification.status]
})

const startConfirming = () => {
  isConfirming.value = true
  isConsentGiven.value = false
}

const cancelConfirming = () => {
  isConfirming.value = false
  isConsentGiven.value = false
}

const handleConfirmAccept = () => {
  if (!isConsentGiven.value) {
    return
  }

  emit('accept-request', props.notification.id)

  isConfirming.value = false
  isConsentGiven.value = false
}
</script>

<style scoped>
.friend-request-notification {
  display: grid;
  gap: 16px;

  padding: 22px;
  border: 1px solid rgba(108, 99, 255, 0.35);
  border-radius: var(--radius-lg);
  background: rgba(108, 99, 255, 0.045);
  box-shadow: var(--shadow-card);
}

.friend-request-notification__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.friend-request-notification__main {
  display: grid;
  gap: 8px;
}

.friend-request-notification__type {
  width: fit-content;
  margin: 0;
  padding: 5px 9px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.12);
  color: var(--color-primary);

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
}

.friend-request-notification__title {
  margin: 0;

  color: var(--color-text);
  font-size: 21px;
  line-height: 1.25;
}

.friend-request-notification__date {
  flex-shrink: 0;

  color: var(--color-muted);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.35;
  text-align: right;
}

.friend-request-notification__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.friend-request-notification__sender {
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.friend-request-notification__avatar {
  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  width: 48px;
  height: 48px;
  border-radius: 50%;

  background: var(--color-primary);
  color: #ffffff;

  font-size: 15px;
  font-weight: 900;
  line-height: 1;
}

.friend-request-notification__sender-info {
  display: grid;
  gap: 4px;
}

.friend-request-notification__sender-name {
  margin: 0;

  color: var(--color-text);
  font-size: 17px;
  line-height: 1.25;
}

.friend-request-notification__sender-meta {
  margin: 0;

  color: var(--color-muted);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.35;
}

.friend-request-notification__hobbies {
  display: grid;
  gap: 10px;
}

.friend-request-notification__hobbies-title {
  margin: 0;

  color: var(--color-text);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.35;
}

.friend-request-notification__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.friend-request-notification__tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 30px;
  padding: 7px 10px;
  border-radius: 999px;

  background: var(--color-surface);
  color: var(--color-primary);

  font-size: 13px;
  font-weight: 800;
  line-height: 1;
}

.friend-request-notification__confirm,
.friend-request-notification__contacts {
  padding: 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.friend-request-notification__confirm-label {
  display: flex;
  align-items: flex-start;
  gap: 12px;

  cursor: pointer;
}

.friend-request-notification__confirm-input {
  position: absolute;

  width: 1px;
  height: 1px;

  opacity: 0;
  pointer-events: none;
}

.friend-request-notification__confirm-marker {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  box-sizing: border-box;
  flex-shrink: 0;

  width: 22px;
  height: 22px;
  border: 2px solid var(--color-border);
  border-radius: 6px;
  background: #ffffff;
  color: #ffffff;

  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.friend-request-notification__confirm-check {
  width: 15px;
  height: 15px;

  opacity: 0;
  transform: scale(0.7);

  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.friend-request-notification__confirm-input:checked + .friend-request-notification__confirm-marker {
  border-color: var(--color-primary);
  background: var(--color-primary);
}

.friend-request-notification__confirm-input:checked + .friend-request-notification__confirm-marker .friend-request-notification__confirm-check {
  opacity: 1;
  transform: scale(1);
}

.friend-request-notification__confirm-text {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.friend-request-notification__contacts {
  display: grid;
  gap: 12px;
}

.friend-request-notification__contacts-title {
  margin: 0;

  color: var(--color-text);
  font-size: 16px;
  line-height: 1.3;
}

.friend-request-notification__contacts-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;

  margin: 0;
}

.friend-request-notification__contacts-item {
  display: grid;
  gap: 4px;

  padding: 10px;
  border-radius: var(--radius-sm);
  background: var(--color-background);
}

.friend-request-notification__contacts-item dt {
  color: var(--color-muted);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.3;
}

.friend-request-notification__contacts-item dd {
  margin: 0;

  color: var(--color-text);
  font-size: 14px;
  font-weight: 800;
  line-height: 1.4;
  word-break: break-word;
}

.friend-request-notification__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;

  padding-top: 12px;
  border-top: 1px solid var(--color-border);
}

.friend-request-notification__status {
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

.friend-request-notification__status--new {
  background: rgba(108, 99, 255, 0.12);
  color: var(--color-primary);
}

.friend-request-notification__status--read {
  background: var(--color-background);
  color: var(--color-muted);
}

.friend-request-notification__status--accepted {
  background: rgba(22, 163, 74, 0.1);
  color: var(--color-success);
}

.friend-request-notification__status--declined {
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.friend-request-notification__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
}

@media (max-width: 720px) {
  .friend-request-notification__header,
  .friend-request-notification__footer {
    display: grid;
  }

  .friend-request-notification__date {
    text-align: left;
  }

  .friend-request-notification__actions {
    justify-content: flex-start;
  }

  .friend-request-notification__contacts-list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .friend-request-notification {
    padding: 20px;
  }

  .friend-request-notification__actions,
  .friend-request-notification__actions :deep(.base-button) {
    width: 100%;
  }
}
</style>