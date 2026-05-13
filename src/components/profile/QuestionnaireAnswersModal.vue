<template>
  <Teleport to="body">
    <div
      v-if="isOpen && historyItem"
      class="questionnaire-answers-modal"
      @click="emit('close')"
    >
      <div
        class="questionnaire-answers-modal__dialog"
        @click.stop
      >
        <div class="questionnaire-answers-modal__header">
          <div>
            <p class="questionnaire-answers-modal__label">
              История анкеты
            </p>

            <h2 class="questionnaire-answers-modal__title">
              Подробности анкеты
            </h2>
          </div>

          <button
            class="questionnaire-answers-modal__close"
            type="button"
            aria-label="Закрыть окно"
            @click="emit('close')"
          >
            ×
          </button>
        </div>

        <div class="questionnaire-answers-modal__content">
          <div class="questionnaire-answers-modal__summary">
            <div class="questionnaire-answers-modal__summary-item">
              <span class="questionnaire-answers-modal__summary-label">
                Дата прохождения
              </span>

              <span class="questionnaire-answers-modal__summary-value">
                {{ formattedDate }}
              </span>
            </div>

            <div class="questionnaire-answers-modal__summary-item">
              <span class="questionnaire-answers-modal__summary-label">
                Ответов
              </span>

              <span class="questionnaire-answers-modal__summary-value">
                {{ historyItem.answers.length }}
              </span>
            </div>

            <div class="questionnaire-answers-modal__summary-item">
              <span class="questionnaire-answers-modal__summary-label">
                Рекомендаций
              </span>

              <span class="questionnaire-answers-modal__summary-value">
                {{ historyItem.recommendations.length }}
              </span>
            </div>
          </div>

          <section class="questionnaire-answers-modal__section">
            <h3 class="questionnaire-answers-modal__section-title">
              Ответы пользователя
            </h3>

            <div
              v-if="historyItem.answers.length > 0"
              class="questionnaire-answers-modal__answers"
            >
              <article
                v-for="answer in historyItem.answers"
                :key="answer.questionId"
                class="questionnaire-answers-modal__answer"
              >
                <h4 class="questionnaire-answers-modal__question">
                  {{ answer.questionTitle }}
                </h4>

                <p class="questionnaire-answers-modal__answer-value">
                  {{ formatAnswer(answer.answer) }}
                </p>
              </article>
            </div>

            <p
              v-else
              class="questionnaire-answers-modal__empty"
            >
              Ответы по этой анкете не найдены.
            </p>
          </section>

          <section class="questionnaire-answers-modal__section">
            <h3 class="questionnaire-answers-modal__section-title">
              Полученные рекомендации
            </h3>

            <div
              v-if="historyItem.recommendations.length > 0"
              class="questionnaire-answers-modal__recommendations"
            >
              <article
                v-for="recommendation in historyItem.recommendations"
                :key="recommendation.hobbyId"
                class="questionnaire-answers-modal__recommendation"
              >
                <div class="questionnaire-answers-modal__recommendation-header">
                  <h4 class="questionnaire-answers-modal__recommendation-title">
                    {{ recommendation.title }}
                  </h4>

                  <span class="questionnaire-answers-modal__recommendation-category">
                    {{ recommendation.category }}
                  </span>
                </div>

                <p class="questionnaire-answers-modal__recommendation-text">
                  {{ recommendation.description }}
                </p>

                <div class="questionnaire-answers-modal__recommendation-meta">
                  <span>
                    Сложность: {{ recommendation.difficulty }}
                  </span>

                  <span>
                    Стоимость: {{ recommendation.estimatedCost }}
                  </span>
                </div>
              </article>
            </div>

            <p
              v-else
              class="questionnaire-answers-modal__empty"
            >
              Рекомендации по этой анкете не найдены.
            </p>
          </section>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type {
  ProfileAnswerValue,
  ProfileQuestionnaireHistoryItem,
} from '@/stores/profileStore'

const props = defineProps<{
  isOpen: boolean
  historyItem: ProfileQuestionnaireHistoryItem | null
}>()

const emit = defineEmits<{
  close: []
}>()

const formattedDate = computed(() => {
  if (!props.historyItem) {
    return ''
  }

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(props.historyItem.completedAt))
})

const formatAnswer = (answer: ProfileAnswerValue) => {
  if (Array.isArray(answer)) {
    return answer.join(', ')
  }

  return String(answer)
}
</script>

<style scoped>
.questionnaire-answers-modal {
  position: fixed;
  z-index: 1000;
  inset: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 24px;
  background: rgba(15, 23, 42, 0.52);
}

.questionnaire-answers-modal__dialog {
  width: min(100%, 860px);
  max-height: min(760px, calc(100vh - 48px));
  overflow: hidden;

  display: grid;
  grid-template-rows: auto minmax(0, 1fr);

  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: 0 24px 80px rgba(15, 23, 42, 0.25);
}

.questionnaire-answers-modal__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;

  padding: 24px;
  border-bottom: 1px solid var(--color-border);
}

.questionnaire-answers-modal__label {
  margin: 0 0 8px;

  color: var(--color-primary);
  font-size: 13px;
  font-weight: 800;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.questionnaire-answers-modal__title {
  margin: 0;

  color: var(--color-text);
  font-size: 28px;
  line-height: 1.2;
}

.questionnaire-answers-modal__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 38px;
  height: 38px;
  border: none;
  border-radius: 50%;
  background: var(--color-background);
  color: var(--color-muted);

  font: inherit;
  font-size: 28px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;

  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.questionnaire-answers-modal__close:hover {
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.questionnaire-answers-modal__content {
  display: grid;
  gap: 24px;

  overflow-y: auto;

  padding: 24px;
}

.questionnaire-answers-modal__summary {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.questionnaire-answers-modal__summary-item {
  display: grid;
  gap: 6px;

  padding: 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-background);
}

.questionnaire-answers-modal__summary-label {
  color: var(--color-muted);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.3;
}

.questionnaire-answers-modal__summary-value {
  color: var(--color-text);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.4;
}

.questionnaire-answers-modal__section {
  display: grid;
  gap: 14px;
}

.questionnaire-answers-modal__section-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.questionnaire-answers-modal__answers,
.questionnaire-answers-modal__recommendations {
  display: grid;
  gap: 12px;
}

.questionnaire-answers-modal__answer,
.questionnaire-answers-modal__recommendation {
  display: grid;
  gap: 10px;

  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.questionnaire-answers-modal__question,
.questionnaire-answers-modal__recommendation-title {
  margin: 0;

  color: var(--color-text);
  font-size: 17px;
  line-height: 1.35;
}

.questionnaire-answers-modal__answer-value,
.questionnaire-answers-modal__recommendation-text,
.questionnaire-answers-modal__empty {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.questionnaire-answers-modal__recommendation-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.questionnaire-answers-modal__recommendation-category {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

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

.questionnaire-answers-modal__recommendation-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.questionnaire-answers-modal__recommendation-meta span {
  display: inline-flex;
  align-items: center;

  min-height: 28px;
  padding: 6px 9px;
  border-radius: var(--radius-sm);

  background: var(--color-background);
  color: var(--color-muted);

  font-size: 13px;
  font-weight: 700;
  line-height: 1.2;
}

.questionnaire-answers-modal__empty {
  padding: 14px 16px;
  border-radius: var(--radius-sm);
  background: var(--color-background);
}

@media (max-width: 680px) {
  .questionnaire-answers-modal {
    padding: 16px;
  }

  .questionnaire-answers-modal__header,
  .questionnaire-answers-modal__content {
    padding: 20px;
  }

  .questionnaire-answers-modal__summary {
    grid-template-columns: 1fr;
  }

  .questionnaire-answers-modal__recommendation-header {
    display: grid;
  }

  .questionnaire-answers-modal__recommendation-category {
    width: fit-content;
  }

  .questionnaire-answers-modal__title {
    font-size: 24px;
  }
}
</style>