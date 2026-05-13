<template>
  <section class="feedback-list">
    <div class="feedback-list__header">
      <div>
        <h3 class="feedback-list__title">
          Мои обращения
        </h3>

        <p class="feedback-list__text">
          Здесь отображаются отправленные обращения, их статус, оценка сайта и ответы.
        </p>
      </div>

      <div
        v-if="feedbackStore.hasFeedbacks"
        class="feedback-list__stats"
      >
        <span class="feedback-list__stat">
          Всего: {{ feedbackStore.feedbacksCount }}
        </span>

        <span class="feedback-list__stat">
          С ответом: {{ feedbackStore.answeredFeedbacksCount }}
        </span>
      </div>
    </div>

    <BaseLoader
      v-if="feedbackStore.isLoading"
      text="Загружаем обращения..."
    />

    <div
      v-else-if="feedbackStore.hasFeedbacks"
      class="feedback-list__items"
    >
      <article
        v-for="feedback in feedbackStore.feedbacks"
        :key="feedback.id"
        class="feedback-list__item"
      >
        <div class="feedback-list__item-header">
          <div class="feedback-list__item-main">
            <span class="feedback-list__type">
              {{ getFeedbackTypeText(feedback.type) }}
            </span>

            <h4 class="feedback-list__item-title">
              {{ feedback.topic }}
            </h4>
          </div>

          <span
            class="feedback-list__status"
            :class="`feedback-list__status--${feedback.status}`"
          >
            {{ getFeedbackStatusText(feedback.status) }}
          </span>
        </div>

        <p class="feedback-list__item-text">
          {{ feedback.text }}
        </p>

        <div class="feedback-list__meta">
          <span>
            Оценка: {{ getFeedbackRatingText(feedback.rating) }}
          </span>

          <span>
            Отправлено: {{ formatDate(feedback.createdAt) }}
          </span>
        </div>

        <div
          v-if="feedback.answer"
          class="feedback-list__answer"
        >
          <h5 class="feedback-list__answer-title">
            Ответ
          </h5>

          <p class="feedback-list__answer-text">
            {{ feedback.answer }}
          </p>

          <p
            v-if="feedback.answeredAt"
            class="feedback-list__answer-date"
          >
            {{ formatDate(feedback.answeredAt) }}
          </p>
        </div>
      </article>
    </div>

    <div
      v-else
      class="feedback-list__empty"
    >
      <h3 class="feedback-list__empty-title">
        Обращений пока нет
      </h3>

      <p class="feedback-list__empty-text">
        Заполните форму обратной связи, чтобы отправить отзыв, сообщение об ошибке или предложение.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useFeedbackStore } from '@/stores/feedbackStore'
import {
  getFeedbackRatingText,
  getFeedbackStatusText,
  getFeedbackTypeText,
} from '@/services/feedbackService'
import BaseLoader from '@/components/ui/BaseLoader.vue'

const authStore = useAuthStore()
const feedbackStore = useFeedbackStore()

const getCurrentUserId = () => {
  return authStore.currentUser?.id || null
}

const formatDate = (date: string) => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

onMounted(() => {
  authStore.loadCurrentUser()
  feedbackStore.loadUserFeedbacks(getCurrentUserId())
})
</script>

<style scoped>
.feedback-list {
  display: grid;
  gap: 18px;
}

.feedback-list__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.feedback-list__title {
  margin: 0 0 8px;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.feedback-list__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.feedback-list__stats {
  display: flex;
  flex-shrink: 0;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}

.feedback-list__stat {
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

.feedback-list__items {
  display: grid;
  gap: 14px;
}

.feedback-list__item {
  display: grid;
  gap: 14px;

  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.feedback-list__item-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
}

.feedback-list__item-main {
  display: grid;
  gap: 8px;
}

.feedback-list__type {
  width: fit-content;
  padding: 5px 9px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
}

.feedback-list__item-title {
  margin: 0;

  color: var(--color-text);
  font-size: 20px;
  line-height: 1.25;
}

.feedback-list__status {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  min-height: 30px;
  padding: 7px 10px;
  border-radius: 999px;

  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
}

.feedback-list__status--new {
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

.feedback-list__status--in-progress {
  background: rgba(245, 158, 11, 0.12);
  color: #b45309;
}

.feedback-list__status--answered {
  background: rgba(22, 163, 74, 0.1);
  color: var(--color-success);
}

.feedback-list__item-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.feedback-list__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.feedback-list__meta span {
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

.feedback-list__answer {
  display: grid;
  gap: 8px;

  padding: 14px;
  border: 1px solid rgba(22, 163, 74, 0.22);
  border-radius: var(--radius-md);
  background: rgba(22, 163, 74, 0.06);
}

.feedback-list__answer-title {
  margin: 0;

  color: var(--color-text);
  font-size: 16px;
  line-height: 1.3;
}

.feedback-list__answer-text,
.feedback-list__answer-date {
  margin: 0;

  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.5;
}

.feedback-list__answer-date {
  font-weight: 700;
}

.feedback-list__empty {
  display: grid;
  gap: 12px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.feedback-list__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.feedback-list__empty-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

@media (max-width: 760px) {
  .feedback-list__header,
  .feedback-list__item-header {
    display: grid;
  }

  .feedback-list__stats {
    justify-content: flex-start;
  }

  .feedback-list__status {
    width: fit-content;
  }
}

@media (max-width: 520px) {
  .feedback-list__item,
  .feedback-list__empty {
    padding: 20px;
  }
}
</style>