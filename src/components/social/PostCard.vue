<template>
  <article class="post-card">
    <div class="post-card__header">
      <div class="post-card__author">
        <div class="post-card__avatar">
          {{ post.authorAvatar }}
        </div>

        <div class="post-card__author-info">
          <h3 class="post-card__author-name">
            {{ post.authorName }}
          </h3>

          <p class="post-card__author-meta">
            @{{ post.authorUsername }}
          </p>

          <p class="post-card__author-details">
            {{ post.authorCity }} · {{ formattedDate }}
          </p>
        </div>
      </div>

      <div class="post-card__header-actions">
        <span class="post-card__category">
          {{ post.category }}
        </span>

        <button
          v-if="isOwnPost"
          class="post-card__delete"
          type="button"
          @click="handleDeleteClick"
        >
          Удалить
        </button>
      </div>
    </div>

    <div class="post-card__content">
      <h2 class="post-card__title">
        {{ post.title }}
      </h2>

      <p class="post-card__text">
        {{ post.text }}
      </p>
    </div>

    <p
      v-if="cardMessage"
      class="post-card__message"
      :class="{
        'post-card__message--success': cardMessageType === 'success',
        'post-card__message--error': cardMessageType === 'error',
      }"
    >
      {{ cardMessage }}
    </p>

    <div class="post-card__footer">
      <button
        class="post-card__like"
        :class="{ 'post-card__like--active': isLiked }"
        type="button"
        @click="handleLikeClick"
      >
        <span class="post-card__like-icon">
          ♥
        </span>

        <span>
          {{ likesCount }}
        </span>
      </button>
    </div>
  </article>
</template>

<script setup lang="ts">
import {
  computed,
  ref,
} from 'vue'
import { useAuthStore } from '@/stores/authStore'
import {
  useSocialStore,
  type SocialPost,
} from '@/stores/socialStore'

const props = defineProps<{
  post: SocialPost
}>()

const authStore = useAuthStore()
const socialStore = useSocialStore()

const cardMessage = ref('')
const cardMessageType = ref<'success' | 'error'>('success')

const currentUserId = computed(() => {
  return authStore.currentUser?.id || null
})

const isOwnPost = computed(() => {
  return authStore.currentUser?.username === props.post.authorUsername
})

const formattedDate = computed(() => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(props.post.createdAt))
})

const isLiked = computed(() => {
  return socialStore.isPostLikedByUser(props.post.id, currentUserId.value)
})

const likesCount = computed(() => {
  const actualPost = socialStore.getPostById(props.post.id)

  if (!actualPost) {
    return props.post.likedUserIds.length
  }

  return actualPost.likedUserIds.length
})

const showCardMessage = (text: string, type: 'success' | 'error') => {
  cardMessage.value = text
  cardMessageType.value = type
}

const clearCardMessage = () => {
  cardMessage.value = ''
}

const handleLikeClick = async () => {
  clearCardMessage()
  socialStore.clearMessages()

  if (!currentUserId.value) {
    showCardMessage('Чтобы поставить лайк, войдите в аккаунт.', 'error')
    return
  }

  const wasLikedBefore = isLiked.value
  const updatedPost = await socialStore.togglePostLike(props.post.id, currentUserId.value)

  if (!updatedPost) {
    showCardMessage(socialStore.errorMessage || 'Не удалось изменить лайк.', 'error')
    return
  }

  showCardMessage(
    wasLikedBefore ? 'Лайк удален.' : 'Пост добавлен в понравившиеся.',
    'success',
  )
}

const handleDeleteClick = async () => {
  clearCardMessage()
  socialStore.clearMessages()

  if (!authStore.currentUser) {
    return
  }

  const confirmed = window.confirm('Удалить этот пост?')

  if (!confirmed) {
    return
  }

  const isDeleted = await socialStore.removePost(props.post.id, authStore.currentUser.username)

  if (!isDeleted) {
    showCardMessage(socialStore.errorMessage || 'Не удалось удалить пост.', 'error')
    return
  }

  showCardMessage('Пост удален.', 'success')
}
</script>

<style scoped>
.post-card {
  display: grid;
  gap: 18px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.post-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.post-card__author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.post-card__avatar {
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

.post-card__author-info {
  display: grid;
  gap: 3px;
}

.post-card__author-name {
  margin: 0;

  color: var(--color-text);
  font-size: 17px;
  line-height: 1.25;
}

.post-card__author-meta,
.post-card__author-details {
  margin: 0;

  color: var(--color-muted);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.35;
}

.post-card__author-meta {
  color: var(--color-primary);
  font-weight: 800;
}

.post-card__header-actions {
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}

.post-card__category {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 28px;
  padding: 6px 10px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
}

.post-card__delete {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 28px;
  padding: 6px 10px;
  border: none;
  border-radius: 999px;
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);

  font: inherit;
  font-size: 12px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;

  transition:
    background-color 0.2s ease,
    opacity 0.2s ease;
}

.post-card__delete:hover {
  background: rgba(220, 38, 38, 0.14);
}

.post-card__content {
  display: grid;
  gap: 10px;
}

.post-card__title {
  margin: 0;

  color: var(--color-text);
  font-size: 23px;
  line-height: 1.25;
}

.post-card__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.65;
}

.post-card__message {
  margin: 0;
  padding: 10px 12px;
  border-radius: var(--radius-sm);

  font-size: 13px;
  font-weight: 700;
  line-height: 1.45;
}

.post-card__message--success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.post-card__message--error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.post-card__footer {
  display: flex;
  align-items: center;
  gap: 12px;

  padding-top: 14px;
  border-top: 1px solid var(--color-border);
}

.post-card__like {
  display: inline-flex;
  align-items: center;
  gap: 7px;

  min-height: 36px;
  padding: 8px 12px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-background);
  color: var(--color-muted);

  font: inherit;
  font-size: 14px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;

  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease;
}

.post-card__like:hover,
.post-card__like--active {
  border-color: var(--color-danger);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.post-card__like-icon {
  font-size: 15px;
  line-height: 1;
}

@media (max-width: 620px) {
  .post-card {
    padding: 20px;
  }

  .post-card__header {
    display: grid;
  }

  .post-card__header-actions {
    justify-content: flex-start;
  }

  .post-card__category {
    width: fit-content;
  }

  .post-card__title {
    font-size: 21px;
  }
}
</style>