<template>
  <article class="recommendation-card">
    <div class="recommendation-card__header">
      <div class="recommendation-card__main">
        <p class="recommendation-card__category">
          {{ recommendation.category }}
        </p>

        <h3 class="recommendation-card__title">
          {{ recommendation.title }}
        </h3>
      </div>

      <p
        v-if="recommendation.score > 0"
        class="recommendation-card__score"
        title="Количество совпадений с вашими ответами в анкете"
      >
        {{ recommendation.score }} совпадений
      </p>
    </div>

    <p class="recommendation-card__description">
      {{ recommendation.description }}
    </p>

    <div class="recommendation-card__meta">
      <div class="recommendation-card__meta-item">
        <span class="recommendation-card__meta-label">
          Сложность
        </span>

        <span class="recommendation-card__meta-value">
          {{ recommendation.difficulty }}
        </span>
      </div>

      <div class="recommendation-card__meta-item">
        <span class="recommendation-card__meta-label">
          Стоимость
        </span>

        <span class="recommendation-card__meta-value">
          {{ recommendation.estimatedCost }}
        </span>
      </div>
    </div>

    <RecommendationReasonList :reasons="recommendation.reasons" />

    <div class="recommendation-card__footer">
      <p
        v-if="noticeText"
        class="recommendation-card__notice"
        :class="{
          'recommendation-card__notice--success': noticeType === 'success',
          'recommendation-card__notice--error': noticeType === 'error',
        }"
      >
        {{ noticeText }}
      </p>

      <AddHobbyButton
        :is-added="isAdded"
        :is-disabled="isDisabled"
        @add="emit('add-hobby', recommendation)"
      />
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Recommendation } from '@/stores/recommendationStore'
import RecommendationReasonList from '@/components/recommendations/RecommendationReasonList.vue'
import AddHobbyButton from '@/components/recommendations/AddHobbyButton.vue'

withDefaults(
  defineProps<{
    recommendation: Recommendation
    isAdded?: boolean
    isDisabled?: boolean
    noticeText?: string
    noticeType?: 'success' | 'error'
  }>(),
  {
    isAdded: false,
    isDisabled: false,
    noticeText: '',
    noticeType: 'success',
  },
)

const emit = defineEmits<{
  'add-hobby': [recommendation: Recommendation]
}>()
</script>

<style scoped>
.recommendation-card {
  display: flex;
  flex-direction: column;
  gap: 18px;

  height: 100%;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.recommendation-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
}

.recommendation-card__main {
  display: grid;
  gap: 8px;
}

.recommendation-card__category {
  width: fit-content;
  margin: 0;
  padding: 6px 10px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 13px;
  font-weight: 800;
  line-height: 1;
}

.recommendation-card__title {
  margin: 0;

  color: var(--color-text);
  font-size: 24px;
  line-height: 1.2;
}

.recommendation-card__score {
  flex-shrink: 0;

  margin: 0;
  padding: 7px 10px;
  border-radius: var(--radius-sm);

  background: rgba(22, 163, 74, 0.1);
  color: var(--color-success);

  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
}

.recommendation-card__description {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.recommendation-card__meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.recommendation-card__meta-item {
  display: grid;
  gap: 5px;

  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-background);
}

.recommendation-card__meta-label {
  color: var(--color-muted);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
}

.recommendation-card__meta-value {
  color: var(--color-text);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.3;
}

.recommendation-card__footer {
  display: grid;
  gap: 10px;

  margin-top: auto;
}

.recommendation-card__notice {
  margin: 0;
  padding: 10px 12px;
  border-radius: var(--radius-sm);

  font-size: 13px;
  font-weight: 700;
  line-height: 1.45;
}

.recommendation-card__notice--success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.recommendation-card__notice--error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

@media (max-width: 620px) {
  .recommendation-card {
    padding: 20px;
  }

  .recommendation-card__header {
    flex-direction: column;
    gap: 12px;
  }

  .recommendation-card__score {
    width: fit-content;
  }

  .recommendation-card__meta {
    grid-template-columns: 1fr;
  }

  .recommendation-card__title {
    font-size: 21px;
  }
}
</style>