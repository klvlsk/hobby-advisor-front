<template>
  <section class="feedback-moderation">
    <div class="feedback-moderation__top">
      <div class="feedback-moderation__header">
        <p class="feedback-moderation__label">
          Обратная связь
        </p>

        <h2 class="feedback-moderation__title">
          Обращения пользователей
        </h2>

        <p class="feedback-moderation__text">
          Здесь отображаются отзывы, сообщения об ошибках, предложения и оценки сайта.
          Обращение можно раскрыть, взять в обработку и отправить ответ.
        </p>
      </div>

      <div
        v-if="adminStore.feedbacks.length > 0"
        class="feedback-moderation__stats"
      >
        <span class="feedback-moderation__stat">
          Всего: {{ adminStore.feedbacks.length }}
        </span>

        <span class="feedback-moderation__stat">
          Новых: {{ newFeedbacksCount }}
        </span>
      </div>
    </div>

    <BaseLoader
      v-if="adminStore.isLoading"
      text="Загружаем обращения пользователей..."
    />

    <p
      v-else-if="adminStore.errorMessage"
      class="feedback-moderation__message feedback-moderation__message--error"
    >
      {{ adminStore.errorMessage }}
    </p>

    <p
      v-if="adminStore.successMessage"
      class="feedback-moderation__message feedback-moderation__message--success"
    >
      {{ adminStore.successMessage }}
    </p>

    <div
      v-if="!adminStore.isLoading && adminStore.feedbacks.length > 0"
      class="feedback-moderation__list"
    >
      <FeedbackItem
        v-for="feedback in adminStore.feedbacks"
        :key="feedback.id"
        :feedback="feedback"
        @set-in-progress="adminStore.setFeedbackInProgress"
        @answer-feedback="handleAnswerFeedback"
      />
    </div>

    <div
      v-else-if="!adminStore.isLoading"
      class="feedback-moderation__empty"
    >
      <h3 class="feedback-moderation__empty-title">
        Обращений пока нет
      </h3>

      <p class="feedback-moderation__empty-text">
        Когда пользователи отправят обратную связь, она появится в этом разделе.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  computed,
  onMounted,
} from 'vue'
import { useAdminStore } from '@/stores/adminStore'
import BaseLoader from '@/components/ui/BaseLoader.vue'
import FeedbackItem from '@/components/admin/FeedbackItem.vue'

const adminStore = useAdminStore()

const newFeedbacksCount = computed(() => {
  return adminStore.feedbacks.filter((feedback) => {
    return feedback.status === 'new'
  }).length
})

const handleAnswerFeedback = (payload: {
  feedbackId: number
  answer: string
}) => {
  adminStore.answerFeedback(payload.feedbackId, payload.answer)
}

onMounted(() => {
  adminStore.loadFeedbacks()
})
</script>

<style scoped>
.feedback-moderation {
  display: grid;
  gap: 22px;
}

.feedback-moderation__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.feedback-moderation__header {
  display: grid;
  gap: 10px;
}

.feedback-moderation__label {
  width: fit-content;
  margin: 0;
  padding: 6px 10px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.feedback-moderation__title {
  margin: 0;

  color: var(--color-text);
  font-size: 30px;
  line-height: 1.2;
}

.feedback-moderation__text {
  max-width: 760px;
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.6;
}

.feedback-moderation__stats {
  display: flex;
  flex-shrink: 0;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}

.feedback-moderation__stat {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 34px;
  padding: 8px 12px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 14px;
  font-weight: 800;
  line-height: 1;
}

.feedback-moderation__message {
  margin: 0;
  padding: 12px 14px;
  border-radius: var(--radius-sm);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.feedback-moderation__message--success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.feedback-moderation__message--error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.feedback-moderation__list {
  display: grid;
  gap: 16px;
}

.feedback-moderation__empty {
  display: grid;
  gap: 12px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.feedback-moderation__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.feedback-moderation__empty-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

@media (max-width: 760px) {
  .feedback-moderation__top {
    display: grid;
  }

  .feedback-moderation__stats {
    justify-content: flex-start;
  }
}

@media (max-width: 520px) {
  .feedback-moderation__title {
    font-size: 26px;
  }

  .feedback-moderation__empty {
    padding: 20px;
  }
}
</style>