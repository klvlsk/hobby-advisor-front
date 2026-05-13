<template>
  <section
    id="posts"
    class="post-list"
  >
    <div class="post-list__header">
      <div>
        <h2 class="post-list__title">
          Публикации сообщества
        </h2>

        <p class="post-list__text">
          Истории, советы и обсуждения пользователей Hobby Advisor.
        </p>
      </div>

      <span class="post-list__counter">
        Постов: {{ socialStore.filteredPosts.length }}
      </span>
    </div>

    <BaseLoader
      v-if="socialStore.isLoading"
      text="Загружаем посты..."
    />

    <div
      v-else-if="socialStore.filteredPosts.length > 0"
      class="post-list__items"
    >
      <PostCard
        v-for="post in socialStore.filteredPosts"
        :key="post.id"
        :post="post"
      />
    </div>

    <div
      v-else
      class="post-list__empty"
    >
      <h3 class="post-list__empty-title">
        Посты не найдены
      </h3>

      <p class="post-list__empty-text">
        Измените поисковый запрос или выберите другую категорию.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useSocialStore } from '@/stores/socialStore'
import BaseLoader from '@/components/ui/BaseLoader.vue'
import PostCard from '@/components/social/PostCard.vue'

const socialStore = useSocialStore()
</script>

<style scoped>
.post-list {
  display: grid;
  gap: 20px;
}

.post-list__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.post-list__title {
  margin: 0 0 8px;

  color: var(--color-text);
  font-size: 30px;
  line-height: 1.2;
}

.post-list__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.6;
}

.post-list__counter {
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

.post-list__items {
  display: grid;
  gap: 18px;
}

.post-list__empty {
  display: grid;
  gap: 12px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.post-list__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.post-list__empty-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

@media (max-width: 620px) {
  .post-list__header {
    display: grid;
  }

  .post-list__counter {
    width: fit-content;
  }

  .post-list__title {
    font-size: 26px;
  }
}
</style>