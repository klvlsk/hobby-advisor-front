<template>
  <section class="feedback-form">
    <div class="feedback-form__header">
      <h3 class="feedback-form__title">
        Отправить обращение
      </h3>

      <p class="feedback-form__text">
        Заполните форму, чтобы оставить отзыв, сообщить об ошибке или предложить улучшение.
      </p>
    </div>

    <FeedbackSuccessMessage v-if="feedbackStore.successMessage" />

    <form
      class="feedback-form__form"
      @submit.prevent="handleSubmit"
    >
      <div class="feedback-form__grid">
        <div class="feedback-form__field">
          <label
            class="feedback-form__label"
            for="feedbackTopic"
          >
            Тема
          </label>

          <BaseInput
            id="feedbackTopic"
            v-model="topic"
            placeholder="Например: предложения по анкете"
            autocomplete="off"
          />
        </div>

        <div class="feedback-form__field">
          <label
            class="feedback-form__label"
            for="feedbackType"
          >
            Тип обращения
          </label>

          <select
            id="feedbackType"
            v-model="type"
            class="feedback-form__select"
          >
            <option
              v-for="option in feedbackTypeOptions"
              :key="option.value"
              :value="option.value"
            >
              {{ option.label }}
            </option>
          </select>
        </div>

        <div class="feedback-form__field feedback-form__field--wide">
          <label
            class="feedback-form__label"
            for="feedbackText"
          >
            Текст отзыва
          </label>

          <textarea
            id="feedbackText"
            v-model="text"
            class="feedback-form__textarea"
            placeholder="Опишите ваше обращение подробнее"
            rows="6"
          />
        </div>

        <div class="feedback-form__field feedback-form__field--wide">
          <p class="feedback-form__label">
            Оценка сайта
          </p>

          <div class="feedback-form__rating">
            <label
              v-for="ratingValue in ratingValues"
              :key="ratingValue"
              class="feedback-form__rating-option"
              :class="{ 'feedback-form__rating-option--active': rating === ratingValue }"
            >
              <input
                v-model="rating"
                class="feedback-form__rating-input"
                type="radio"
                name="feedbackRating"
                :value="ratingValue"
              >

              <span class="feedback-form__rating-star">
                ★
              </span>

              <span class="feedback-form__rating-number">
                {{ ratingValue }}
              </span>
            </label>
          </div>
        </div>
      </div>

      <p
        v-if="errorMessage"
        class="feedback-form__error"
      >
        {{ errorMessage }}
      </p>

      <p
        v-if="feedbackStore.errorMessage"
        class="feedback-form__error"
      >
        {{ feedbackStore.errorMessage }}
      </p>

      <div class="feedback-form__actions">
        <BaseButton
          type="submit"
          :disabled="feedbackStore.isLoading"
        >
          {{ submitButtonText }}
        </BaseButton>

        <BaseButton
          type="button"
          variant="secondary"
          :disabled="feedbackStore.isLoading"
          @click="resetForm"
        >
          Очистить
        </BaseButton>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
import {
  computed,
  ref,
} from 'vue'
import { useAuthStore } from '@/stores/authStore'
import {
  useFeedbackStore,
  type FeedbackType,
} from '@/stores/feedbackStore'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import FeedbackSuccessMessage from '@/components/feedback/FeedbackSuccessMessage.vue'

const authStore = useAuthStore()
const feedbackStore = useFeedbackStore()

const topic = ref('')
const type = ref<FeedbackType>('site-review')
const text = ref('')
const rating = ref(5)
const errorMessage = ref('')

const feedbackTypeOptions: Array<{
  value: FeedbackType
  label: string
}> = [
  {
    value: 'site-review',
    label: 'Отзыв о сайте',
  },
  {
    value: 'recommendation-review',
    label: 'Отзыв о рекомендациях',
  },
  {
    value: 'bug-report',
    label: 'Сообщение об ошибке',
  },
  {
    value: 'suggestion',
    label: 'Предложение',
  },
]

const ratingValues = [1, 2, 3, 4, 5]

const submitButtonText = computed(() => {
  if (feedbackStore.isLoading) {
    return 'Отправляем...'
  }

  return 'Отправить обращение'
})

const getUserName = () => {
  if (!authStore.currentUser) {
    return 'Гость'
  }

  return authStore.currentUser.fullName
}

const resetForm = () => {
  topic.value = ''
  type.value = 'site-review'
  text.value = ''
  rating.value = 5
  errorMessage.value = ''
  feedbackStore.clearMessages()
}

const handleSubmit = async () => {
  errorMessage.value = ''
  feedbackStore.clearMessages()

  const preparedTopic = topic.value.trim()
  const preparedText = text.value.trim()

  if (!preparedTopic) {
    errorMessage.value = 'Введите тему обращения.'
    return
  }

  if (preparedTopic.length < 3) {
    errorMessage.value = 'Тема обращения должна содержать не менее 3 символов.'
    return
  }

  if (!preparedText) {
    errorMessage.value = 'Введите текст обращения.'
    return
  }

  if (preparedText.length < 10) {
    errorMessage.value = 'Текст обращения должен содержать не менее 10 символов.'
    return
  }

  const createdFeedback = await feedbackStore.submitFeedback({
    userId: authStore.currentUser?.id || null,
    userName: getUserName(),
    topic: preparedTopic,
    type: type.value,
    text: preparedText,
    rating: rating.value,
  })

  if (!createdFeedback) {
    return
  }

  topic.value = ''
  type.value = 'site-review'
  text.value = ''
  rating.value = 5
}
</script>

<style scoped>
.feedback-form {
  display: grid;
  gap: 18px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.feedback-form__header {
  display: grid;
  gap: 8px;
}

.feedback-form__title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.feedback-form__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.feedback-form__form {
  display: grid;
  gap: 18px;
}

.feedback-form__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.feedback-form__field {
  display: grid;
  gap: 8px;
}

.feedback-form__field--wide {
  grid-column: 1 / -1;
}

.feedback-form__label {
  margin: 0;

  color: var(--color-text);
  font-size: 14px;
  font-weight: 800;
  line-height: 1.3;
}

.feedback-form__select,
.feedback-form__textarea {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-background);
  color: var(--color-text);

  font: inherit;
  font-size: 15px;
  line-height: 1.4;

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;
}

.feedback-form__select {
  min-height: 44px;
  padding: 0 12px;

  cursor: pointer;
}

.feedback-form__textarea {
  min-height: 132px;
  padding: 12px;

  resize: vertical;
}

.feedback-form__select:focus,
.feedback-form__textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  background: var(--color-surface);
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.14);
}

.feedback-form__rating {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.feedback-form__rating-option {
  display: inline-flex;
  align-items: center;
  gap: 6px;

  min-height: 40px;
  padding: 9px 12px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-background);
  color: var(--color-muted);

  cursor: pointer;

  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.feedback-form__rating-option:hover,
.feedback-form__rating-option--active {
  border-color: var(--color-primary);
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
  box-shadow: 0 8px 18px rgba(108, 99, 255, 0.1);
}

.feedback-form__rating-input {
  position: absolute;

  width: 1px;
  height: 1px;

  opacity: 0;
  pointer-events: none;
}

.feedback-form__rating-star {
  font-size: 15px;
  line-height: 1;
}

.feedback-form__rating-number {
  font-size: 14px;
  font-weight: 900;
  line-height: 1;
}

.feedback-form__error {
  margin: 0;
  padding: 12px 14px;
  border: 1px solid rgba(220, 38, 38, 0.25);
  border-radius: var(--radius-sm);

  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.feedback-form__actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 680px) {
  .feedback-form__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .feedback-form {
    padding: 20px;
  }

  .feedback-form__actions,
  .feedback-form__actions :deep(.base-button) {
    width: 100%;
  }
}
</style>