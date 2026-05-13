<template>
  <div class="post-filters">
    <div class="post-filters__group">
      <p class="post-filters__label">
        Категории
      </p>

      <div class="post-filters__buttons">
        <button
          class="post-filters__button"
          :class="{ 'post-filters__button--active': socialStore.activeCategory === 'all' }"
          type="button"
          @click="socialStore.setActiveCategory('all')"
        >
          Все
        </button>

        <button
          v-for="category in socialStore.categories"
          :key="category"
          class="post-filters__button"
          :class="{ 'post-filters__button--active': socialStore.activeCategory === category }"
          type="button"
          @click="socialStore.setActiveCategory(category)"
        >
          {{ category }}
        </button>
      </div>
    </div>

    <div class="post-filters__group">
      <p class="post-filters__label">
        Сортировка
      </p>

      <div class="post-filters__buttons">
        <button
          v-for="option in sortOptions"
          :key="option.value"
          class="post-filters__button"
          :class="{ 'post-filters__button--active': socialStore.activeSort === option.value }"
          type="button"
          @click="socialStore.setActiveSort(option.value)"
        >
          {{ option.label }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSocialStore } from '@/stores/socialStore'
import {
  postSortLabels,
  type PostSortOption,
} from '@/utils/sortPosts'

const socialStore = useSocialStore()

const sortOptions: Array<{
  value: PostSortOption
  label: string
}> = [
  {
    value: 'newest',
    label: postSortLabels.newest,
  },
  {
    value: 'oldest',
    label: postSortLabels.oldest,
  },
  {
    value: 'most-liked',
    label: postSortLabels['most-liked'],
  },
]
</script>

<style scoped>
.post-filters {
  display: grid;
  gap: 18px;
}

.post-filters__group {
  display: grid;
  gap: 10px;
}

.post-filters__label {
  margin: 0;

  color: var(--color-text);
  font-size: 14px;
  font-weight: 800;
  line-height: 1.3;
}

.post-filters__buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.post-filters__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 34px;
  padding: 8px 12px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-surface);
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

.post-filters__button:hover,
.post-filters__button--active {
  border-color: var(--color-primary);
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

@media (max-width: 520px) {
  .post-filters__button {
    width: 100%;
  }
}
</style>