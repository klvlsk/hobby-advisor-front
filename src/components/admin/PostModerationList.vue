<template>
  <section class="post-moderation-list">
    <div class="post-moderation-list__top">
      <div class="post-moderation-list__header">
        <p class="post-moderation-list__label">
          Модерация постов
        </p>

        <h2 class="post-moderation-list__title">
          Публикации на проверке
        </h2>

        <p class="post-moderation-list__text">
          Здесь отображаются посты со статусом ожидания модерации.
          После одобрения публикация появляется на социальной странице.
        </p>
      </div>

      <span
        v-if="adminStore.pendingPosts.length > 0"
        class="post-moderation-list__counter"
      >
        Ожидают: {{ adminStore.pendingPosts.length }}
      </span>
    </div>

    <BaseLoader
      v-if="adminStore.isLoading"
      text="Загружаем посты на модерации..."
    />

    <p
      v-else-if="adminStore.errorMessage"
      class="post-moderation-list__message post-moderation-list__message--error"
    >
      {{ adminStore.errorMessage }}
    </p>

    <p
      v-if="adminStore.successMessage"
      class="post-moderation-list__message post-moderation-list__message--success"
    >
      {{ adminStore.successMessage }}
    </p>

    <div
      v-if="!adminStore.isLoading && adminStore.pendingPosts.length > 0"
      class="post-moderation-list__items"
    >
      <PostModerationCard
        v-for="post in adminStore.pendingPosts"
        :key="post.id"
        :post="post"
        @approve="handleApprovePost"
        @reject="handleRejectPost"
        @delete="handleDeletePost"
      />
    </div>

    <div
      v-else-if="!adminStore.isLoading"
      class="post-moderation-list__empty"
    >
      <h3 class="post-moderation-list__empty-title">
        Постов на модерации нет
      </h3>

      <p class="post-moderation-list__empty-text">
        Когда пользователи отправят новые публикации, они появятся в этом разделе.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAdminStore } from '@/stores/adminStore'
import BaseLoader from '@/components/ui/BaseLoader.vue'
import PostModerationCard from '@/components/admin/PostModerationCard.vue'

const adminStore = useAdminStore()

const handleApprovePost = (postId: number) => {
  adminStore.approvePost(postId)
}

const handleRejectPost = (postId: number) => {
  const confirmed = window.confirm('Отклонить этот пост?')

  if (!confirmed) {
    return
  }

  adminStore.rejectPost(postId)
}

const handleDeletePost = (postId: number) => {
  const confirmed = window.confirm('Удалить этот пост без возможности восстановления?')

  if (!confirmed) {
    return
  }

  adminStore.deletePost(postId)
}

onMounted(() => {
  adminStore.loadPendingPosts()
})
</script>

<style scoped>
.post-moderation-list {
  display: grid;
  gap: 22px;
}

.post-moderation-list__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.post-moderation-list__header {
  display: grid;
  gap: 10px;
}

.post-moderation-list__label {
  width: fit-content;
  margin: 0;
  padding: 6px 10px;
  border-radius: 999px;

  background: rgba(245, 158, 11, 0.12);
  color: #b45309;

  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.post-moderation-list__title {
  margin: 0;

  color: var(--color-text);
  font-size: 30px;
  line-height: 1.2;
}

.post-moderation-list__text {
  max-width: 720px;
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.6;
}

.post-moderation-list__counter {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  min-height: 34px;
  padding: 8px 12px;
  border-radius: 999px;

  background: rgba(245, 158, 11, 0.12);
  color: #b45309;

  font-size: 14px;
  font-weight: 800;
  line-height: 1;
}

.post-moderation-list__message {
  margin: 0;
  padding: 12px 14px;
  border-radius: var(--radius-sm);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.post-moderation-list__message--success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.post-moderation-list__message--error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.post-moderation-list__items {
  display: grid;
  gap: 16px;
}

.post-moderation-list__empty {
  display: grid;
  gap: 12px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.post-moderation-list__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.post-moderation-list__empty-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

@media (max-width: 760px) {
  .post-moderation-list__top {
    display: grid;
  }

  .post-moderation-list__counter {
    width: fit-content;
  }
}

@media (max-width: 520px) {
  .post-moderation-list__title {
    font-size: 26px;
  }

  .post-moderation-list__empty {
    padding: 20px;
  }
}
</style>