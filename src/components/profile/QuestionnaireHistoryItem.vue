<template>
  <article class="questionnaire-history-item">
    <div class="questionnaire-history-item__main">
      <div class="questionnaire-history-item__date-block">
        <p class="questionnaire-history-item__label">
          Дата прохождения
        </p>

        <h3 class="questionnaire-history-item__date">
          {{ formattedDate }}
        </h3>
      </div>

      <div class="questionnaire-history-item__stats">
        <div class="questionnaire-history-item__stat">
          <span class="questionnaire-history-item__stat-value">
            {{ historyItem.answers.length }}
          </span>

          <span class="questionnaire-history-item__stat-label">
            ответов
          </span>
        </div>

        <div class="questionnaire-history-item__stat">
          <span class="questionnaire-history-item__stat-value">
            {{ historyItem.recommendations.length }}
          </span>

          <span class="questionnaire-history-item__stat-label">
            рекомендаций
          </span>
        </div>
      </div>
    </div>

    <div
      v-if="historyItem.recommendations.length > 0"
      class="questionnaire-history-item__recommendations"
    >
      <p class="questionnaire-history-item__recommendations-title">
        Полученные рекомендации
      </p>

      <div class="questionnaire-history-item__tags">
        <span
          v-for="recommendation in visibleRecommendations"
          :key="recommendation.hobbyId"
          class="questionnaire-history-item__tag"
        >
          {{ recommendation.title }}
        </span>

        <span
          v-if="hiddenRecommendationsCount > 0"
          class="questionnaire-history-item__tag questionnaire-history-item__tag--muted"
        >
          +{{ hiddenRecommendationsCount }}
        </span>
      </div>
    </div>

    <div class="questionnaire-history-item__actions">
      <BaseButton
        type="button"
        variant="secondary"
        @click="emit('open-details', historyItem)"
      >
        Посмотреть подробности
      </BaseButton>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ProfileQuestionnaireHistoryItem } from '@/stores/profileStore'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps<{
  historyItem: ProfileQuestionnaireHistoryItem
}>()

const emit = defineEmits<{
  'open-details': [historyItem: ProfileQuestionnaireHistoryItem]
}>()

const formattedDate = computed(() => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(props.historyItem.completedAt))
})

const visibleRecommendations = computed(() => {
  return props.historyItem.recommendations.slice(0, 3)
})

const hiddenRecommendationsCount = computed(() => {
  const hiddenCount = props.historyItem.recommendations.length - visibleRecommendations.value.length

  if (hiddenCount < 0) {
    return 0
  }

  return hiddenCount
})
</script>

<style scoped>
.questionnaire-history-item {
  display: grid;
  gap: 18px;

  padding: 22px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.questionnaire-history-item__main {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
}

.questionnaire-history-item__date-block {
  display: grid;
  gap: 6px;
}

.questionnaire-history-item__label,
.questionnaire-history-item__recommendations-title {
  margin: 0;

  color: var(--color-muted);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.35;
}

.questionnaire-history-item__date {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.questionnaire-history-item__stats {
  display: flex;
  flex-shrink: 0;
  gap: 10px;
}

.questionnaire-history-item__stat {
  display: grid;
  justify-items: center;
  gap: 4px;

  min-width: 92px;
  padding: 12px;
  border-radius: var(--radius-md);
  background: rgba(108, 99, 255, 0.08);
}

.questionnaire-history-item__stat-value {
  color: var(--color-primary);
  font-size: 22px;
  font-weight: 900;
  line-height: 1;
}

.questionnaire-history-item__stat-label {
  color: var(--color-muted);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.2;
}

.questionnaire-history-item__recommendations {
  display: grid;
  gap: 10px;
}

.questionnaire-history-item__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.questionnaire-history-item__tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 30px;
  padding: 7px 10px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 13px;
  font-weight: 800;
  line-height: 1;
}

.questionnaire-history-item__tag--muted {
  background: var(--color-background);
  color: var(--color-muted);
}

.questionnaire-history-item__actions {
  display: flex;
  justify-content: flex-start;
}

@media (max-width: 680px) {
  .questionnaire-history-item__main {
    display: grid;
  }

  .questionnaire-history-item__stats {
    width: 100%;
  }

  .questionnaire-history-item__stat {
    width: 100%;
  }
}

@media (max-width: 520px) {
  .questionnaire-history-item {
    padding: 20px;
  }

  .questionnaire-history-item__stats {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .questionnaire-history-item__actions :deep(.base-button) {
    width: 100%;
  }
}
</style>