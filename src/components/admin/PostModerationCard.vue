<template>
  <article class="post-moderation-card">
    <div class="post-moderation-card__header">
      <div class="post-moderation-card__author">
        <div class="post-moderation-card__avatar">
          {{ post.authorAvatar }}
        </div>

        <div class="post-moderation-card__author-info">
          <h3 class="post-moderation-card__author-name">
            {{ post.authorName }}
          </h3>

          <p class="post-moderation-card__author-meta">
            @{{ post.authorUsername }} · {{ post.authorCity }}
          </p>

          <p class="post-moderation-card__date">
            {{ formattedDate }}
          </p>
        </div>
      </div>

      <span class="post-moderation-card__status">
        Ожидает модерации
      </span>
    </div>

    <div class="post-moderation-card__content">
      <span class="post-moderation-card__category">
        {{ post.category }}
      </span>

      <h3 class="post-moderation-card__title">
        {{ post.title }}
      </h3>

      <p class="post-moderation-card__text">
        {{ post.text }}
      </p>
    </div>

    <div class="post-moderation-card__actions">
      <BaseButton
        type="button"
        @click="emit('approve', post.id)"
      >
        Одобрить
      </BaseButton>

      <BaseButton
        type="button"
        variant="secondary"
        @click="emit('reject', post.id)"
      >
        Отклонить
      </BaseButton>

      <BaseButton
        type="button"
        variant="danger"
        @click="emit('delete', post.id)"
      >
        Удалить
      </BaseButton>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { AdminModerationPost } from '@/stores/adminStore'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps<{
  post: AdminModerationPost
}>()

const emit = defineEmits<{
  approve: [postId: number]
  reject: [postId: number]
  delete: [postId: number]
}>()

const formattedDate = computed(() => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(props.post.createdAt))
})
</script>

<style scoped>
.post-moderation-card {
  display: grid;
  gap: 18px;

  padding: 22px;
  border: 1px solid rgba(245, 158, 11, 0.28);
  border-radius: var(--radius-lg);
  background: rgba(245, 158, 11, 0.045);
  box-shadow: var(--shadow-card);
}

.post-moderation-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.post-moderation-card__author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.post-moderation-card__avatar {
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

.post-moderation-card__author-info {
  display: grid;
  gap: 4px;
}

.post-moderation-card__author-name,
.post-moderation-card__author-meta,
.post-moderation-card__date {
  margin: 0;
}

.post-moderation-card__author-name {
  color: var(--color-text);
  font-size: 17px;
  line-height: 1.25;
}

.post-moderation-card__author-meta,
.post-moderation-card__date {
  color: var(--color-muted);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.35;
}

.post-moderation-card__status,
.post-moderation-card__category {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: fit-content;
  min-height: 28px;
  padding: 6px 10px;
  border-radius: 999px;

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
}

.post-moderation-card__status {
  flex-shrink: 0;

  background: rgba(245, 158, 11, 0.14);
  color: #b45309;
}

.post-moderation-card__category {
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

.post-moderation-card__content {
  display: grid;
  gap: 10px;
}

.post-moderation-card__title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.post-moderation-card__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.65;
}

.post-moderation-card__actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;

  padding-top: 14px;
  border-top: 1px solid var(--color-border);
}

@media (max-width: 720px) {
  .post-moderation-card__header {
    display: grid;
  }
}

@media (max-width: 520px) {
  .post-moderation-card {
    padding: 20px;
  }

  .post-moderation-card__actions,
  .post-moderation-card__actions :deep(.base-button) {
    width: 100%;
  }
}
</style>