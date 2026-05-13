<template>
  <article class="feedback-item">
    <div class="feedback-item__header">
      <div class="feedback-item__main">
        <span class="feedback-item__type">
          {{ feedbackTypeLabels[feedback.type] }}
        </span>

        <h3 class="feedback-item__title">
          {{ feedback.topic }}
        </h3>

        <p class="feedback-item__author">
          Отправил: {{ feedback.userName }}
        </p>
      </div>

      <span
        class="feedback-item__status"
        :class="`feedback-item__status--${feedback.status}`"
      >
        {{ feedbackStatusLabels[feedback.status] }}
      </span>
    </div>

    <div class="feedback-item__meta">
      <span>
        Дата: {{ formattedDate }}
      </span>

      <span>
        Оценка сайта: {{ feedback.rating }} из 5
      </span>
    </div>

    <p
      class="feedback-item__text"
      :class="{ 'feedback-item__text--collapsed': !isOpen }"
    >
      {{ feedback.text }}
    </p>

    <button
      class="feedback-item__toggle"
      type="button"
      @click="isOpen = !isOpen"
    >
      {{ isOpen ? 'Свернуть' : 'Подробнее' }}
    </button>

    <div
      v-if="isOpen"
      class="feedback-item__details"
    >
      <div
        v-if="feedback.answer"
        class="feedback-item__answer"
      >
        <h4 class="feedback-item__answer-title">
          Ответ администратора
        </h4>

        <p class="feedback-item__answer-text">
          {{ feedback.answer }}
        </p>

        <p
          v-if="feedback.answeredAt"
          class="feedback-item__answer-date"
        >
          {{ formattedAnswerDate }}
        </p>
      </div>

      <form
        v-else
        class="feedback-item__reply"
        @submit.prevent="handleSubmitAnswer"
      >
        <label
          class="feedback-item__reply-label"
          :for="`feedbackAnswer-${feedback.id}`"
        >
          Ответ пользователю
        </label>

        <textarea
          :id="`feedbackAnswer-${feedback.id}`"
          v-model="answerText"
          class="feedback-item__textarea"
          placeholder="Введите ответ на обращение"
          rows="4"
        />

        <p
          v-if="errorMessage"
          class="feedback-item__error"
        >
          {{ errorMessage }}
        </p>

        <div class="feedback-item__actions">
          <BaseButton
            v-if="feedback.status === 'new'"
            type="button"
            variant="secondary"
            @click="emit('set-in-progress', feedback.id)"
          >
            Взять в обработку
          </BaseButton>

          <BaseButton type="submit">
            Отправить ответ
          </BaseButton>
        </div>
      </form>
    </div>
  </article>
</template>

<script setup lang="ts">
import {
  computed,
  ref,
} from 'vue'
import {
  feedbackStatusLabels,
  feedbackTypeLabels,
  type Feedback,
} from '@/mock/feedbacks'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps<{
  feedback: Feedback
}>()

const emit = defineEmits<{
  'set-in-progress': [feedbackId: number]
  'answer-feedback': [
    payload: {
      feedbackId: number
      answer: string
    },
  ]
}>()

const isOpen = ref(false)
const answerText = ref('')
const errorMessage = ref('')

const formattedDate = computed(() => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(props.feedback.createdAt))
})

const formattedAnswerDate = computed(() => {
  if (!props.feedback.answeredAt) {
    return ''
  }

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(props.feedback.answeredAt))
})

const handleSubmitAnswer = () => {
  errorMessage.value = ''

  const preparedAnswer = answerText.value.trim()

  if (!preparedAnswer) {
    errorMessage.value = 'Введите текст ответа.'
    return
  }

  if (preparedAnswer.length < 5) {
    errorMessage.value = 'Ответ должен содержать не менее 5 символов.'
    return
  }

  emit('answer-feedback', {
    feedbackId: props.feedback.id,
    answer: preparedAnswer,
  })

  answerText.value = ''
}
</script>

<style scoped>
.feedback-item {
  display: grid;
  gap: 16px;

  padding: 22px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.feedback-item__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.feedback-item__main {
  display: grid;
  gap: 8px;
}

.feedback-item__type {
  width: fit-content;
  padding: 5px 9px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
}

.feedback-item__title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.feedback-item__author {
  margin: 0;

  color: var(--color-muted);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.4;
}

.feedback-item__status {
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

.feedback-item__status--new {
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

.feedback-item__status--in-progress {
  background: rgba(245, 158, 11, 0.12);
  color: #b45309;
}

.feedback-item__status--answered {
  background: rgba(22, 163, 74, 0.1);
  color: var(--color-success);
}

.feedback-item__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.feedback-item__meta span {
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

.feedback-item__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.65;
}

.feedback-item__text--collapsed {
  display: -webkit-box;
  overflow: hidden;

  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.feedback-item__toggle {
  width: fit-content;
  min-height: 34px;
  padding: 8px 12px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-background);
  color: var(--color-primary);

  font: inherit;
  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;
}

.feedback-item__details {
  display: grid;
  gap: 16px;

  padding-top: 14px;
  border-top: 1px solid var(--color-border);
}

.feedback-item__answer {
  display: grid;
  gap: 8px;

  padding: 14px;
  border: 1px solid rgba(22, 163, 74, 0.22);
  border-radius: var(--radius-md);
  background: rgba(22, 163, 74, 0.06);
}

.feedback-item__answer-title {
  margin: 0;

  color: var(--color-text);
  font-size: 16px;
  line-height: 1.3;
}

.feedback-item__answer-text,
.feedback-item__answer-date {
  margin: 0;

  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.5;
}

.feedback-item__answer-date {
  font-weight: 700;
}

.feedback-item__reply {
  display: grid;
  gap: 12px;
}

.feedback-item__reply-label {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 800;
  line-height: 1.3;
}

.feedback-item__textarea {
  width: 100%;
  min-height: 112px;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-background);
  color: var(--color-text);

  font: inherit;
  font-size: 15px;
  line-height: 1.4;

  resize: vertical;
}

.feedback-item__textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  background: var(--color-surface);
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.14);
}

.feedback-item__error {
  margin: 0;
  padding: 10px 12px;
  border: 1px solid rgba(220, 38, 38, 0.25);
  border-radius: var(--radius-sm);

  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);

  font-size: 13px;
  font-weight: 700;
  line-height: 1.45;
}

.feedback-item__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 720px) {
  .feedback-item__header {
    display: grid;
  }

  .feedback-item__status,
  .feedback-item__toggle {
    width: fit-content;
  }
}

@media (max-width: 520px) {
  .feedback-item {
    padding: 20px;
  }

  .feedback-item__actions,
  .feedback-item__actions :deep(.base-button),
  .feedback-item__toggle {
    width: 100%;
  }
}
</style>