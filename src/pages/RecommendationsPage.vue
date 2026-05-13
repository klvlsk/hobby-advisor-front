<template>
  <main class="recommendations-page">
    <div class="recommendations-page__container">
      <BaseLoader
        v-if="recommendationStore.isLoading"
        text="Загружаем последние рекомендации..."
      />

      <p
        v-else-if="recommendationStore.errorMessage"
        class="recommendations-page__error"
      >
        {{ recommendationStore.errorMessage }}
      </p>

      <RecommendationsList
        v-else-if="recommendationStore.hasRecommendations"
        :recommendations="recommendationStore.sortedRecommendations"
      />

      <EmptyRecommendations v-else />
    </div>
  </main>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRecommendationStore } from '@/stores/recommendationStore'
import BaseLoader from '@/components/ui/BaseLoader.vue'
import RecommendationsList from '@/components/recommendations/RecommendationsList.vue'
import EmptyRecommendations from '@/components/recommendations/EmptyRecommendations.vue'

const recommendationStore = useRecommendationStore()

onMounted(() => {
  recommendationStore.loadLastRecommendations()
})
</script>

<style scoped>
.recommendations-page {
  padding: 64px 0;
}

.recommendations-page__container {
  width: min(100% - 32px, var(--container-width));
  margin: 0 auto;
}

.recommendations-page__error {
  max-width: 720px;
  width: 100%;
  margin: 0 auto;
  padding: 14px 16px;
  border: 1px solid rgba(220, 38, 38, 0.25);
  border-radius: var(--radius-sm);

  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
  text-align: center;
}

@media (max-width: 760px) {
  .recommendations-page {
    padding: 40px 0;
  }
}

@media (max-width: 520px) {
  .recommendations-page__container {
    width: min(100% - 24px, var(--container-width));
  }
}
</style>