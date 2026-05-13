<template>
  <article class="friend-search-result-card">
    <div class="friend-search-result-card__main">
      <div class="friend-search-result-card__avatar">
        {{ userInitials }}
      </div>

      <div class="friend-search-result-card__content">
        <h3 class="friend-search-result-card__name">
          @{{ user.username }}
        </h3>

        <p class="friend-search-result-card__city">
          {{ user.city }}
        </p>

        <p class="friend-search-result-card__description">
          {{ user.description }}
        </p>
      </div>
    </div>

    <div class="friend-search-result-card__hobbies">
      <span
        v-for="hobby in user.hobbies"
        :key="hobby"
        class="friend-search-result-card__hobby"
      >
        {{ hobby }}
      </span>
    </div>

    <p
      v-if="message"
      class="friend-search-result-card__message"
      :class="{
        'friend-search-result-card__message--success': messageType === 'success',
        'friend-search-result-card__message--error': messageType === 'error',
      }"
    >
      {{ message }}
    </p>

    <BaseButton
      type="button"
      :disabled="isRequestSent"
      @click="emit('send-request', user)"
    >
      {{ buttonText }}
    </BaseButton>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { FriendSearchUser } from '@/components/social/FindFriendsBlock.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps<{
  user: FriendSearchUser
  isRequestSent: boolean
  message?: string
  messageType?: 'success' | 'error'
}>()

const emit = defineEmits<{
  'send-request': [user: FriendSearchUser]
}>()

const userInitials = computed(() => {
  return props.user.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => {
      return part[0]?.toUpperCase()
    })
    .join('')
})

const buttonText = computed(() => {
  if (props.isRequestSent) {
    return 'Заявка отправлена'
  }

  return 'Отправить заявку в друзья'
})
</script>

<style scoped>
.friend-search-result-card {
  display: grid;
  gap: 14px;

  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-background);
}

.friend-search-result-card__main {
  display: flex;
  gap: 12px;
}

.friend-search-result-card__avatar {
  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  width: 44px;
  height: 44px;
  border-radius: 50%;

  background: var(--color-primary);
  color: #ffffff;

  font-size: 14px;
  font-weight: 900;
  line-height: 1;
}

.friend-search-result-card__content {
  display: grid;
  gap: 5px;
}

.friend-search-result-card__name,
.friend-search-result-card__city,
.friend-search-result-card__description {
  margin: 0;
}

.friend-search-result-card__name {
  color: var(--color-text);
  font-size: 17px;
  line-height: 1.25;
}

.friend-search-result-card__city {
  color: var(--color-primary);
  font-size: 13px;
  font-weight: 800;
  line-height: 1.3;
}

.friend-search-result-card__description {
  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.5;
}

.friend-search-result-card__hobbies {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.friend-search-result-card__hobby {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 26px;
  padding: 6px 8px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
}

.friend-search-result-card__message {
  margin: 0;
  padding: 10px 12px;
  border-radius: var(--radius-sm);

  font-size: 13px;
  font-weight: 700;
  line-height: 1.45;
}

.friend-search-result-card__message--success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.friend-search-result-card__message--error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.friend-search-result-card :deep(.base-button) {
  width: 100%;
}
</style>