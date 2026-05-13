<template>
  <section class="friend-search-result-list">
    <div
      v-if="hasSearched && users.length > 0"
      class="friend-search-result-list__content"
    >
      <p class="friend-search-result-list__summary">
        Найдено по хобби «{{ activeHobby }}»: {{ users.length }}
      </p>

      <div class="friend-search-result-list__items">
        <FriendSearchResultCard
          v-for="user in users"
          :key="user.id"
          :user="user"
          :is-request-sent="requestedUserIds.includes(user.id)"
          :message="requestMessages[user.id]"
          :message-type="requestMessageTypes[user.id]"
          @send-request="emit('send-request', $event)"
        />
      </div>
    </div>

    <div
      v-else-if="hasSearched"
      class="friend-search-result-list__empty"
    >
      <h3 class="friend-search-result-list__empty-title">
        Пользователи не найдены
      </h3>

      <p class="friend-search-result-list__empty-text">
        Попробуйте указать другое хобби или выбрать вариант из списка.
      </p>
    </div>

    <div
      v-else
      class="friend-search-result-list__empty"
    >
      <h3 class="friend-search-result-list__empty-title">
        Начните поиск
      </h3>

      <p class="friend-search-result-list__empty-text">
        Введите хобби, чтобы найти пользователей с похожими интересами.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { FriendSearchUser } from '@/components/social/FindFriendsBlock.vue'
import FriendSearchResultCard from '@/components/social/FriendSearchResultCard.vue'

defineProps<{
  users: FriendSearchUser[]
  hasSearched: boolean
  activeHobby: string
  requestedUserIds: number[]
  requestMessages: Record<number, string>
  requestMessageTypes: Record<number, 'success' | 'error'>
}>()

const emit = defineEmits<{
  'send-request': [user: FriendSearchUser]
}>()
</script>

<style scoped>
.friend-search-result-list {
  display: grid;
  gap: 12px;
}

.friend-search-result-list__content,
.friend-search-result-list__items,
.friend-search-result-list__empty {
  display: grid;
  gap: 12px;
}

.friend-search-result-list__summary {
  margin: 0;

  color: var(--color-muted);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.friend-search-result-list__empty {
  padding: 16px;
  border-radius: var(--radius-md);
  background: var(--color-background);
}

.friend-search-result-list__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 18px;
  line-height: 1.25;
}

.friend-search-result-list__empty-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.5;
}
</style>