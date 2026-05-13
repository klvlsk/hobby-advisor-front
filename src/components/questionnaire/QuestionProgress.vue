<template>
  <div class="question-progress">
    <div class="question-progress__top">
      <div class="question-progress__info">
        <p class="question-progress__label">
          Текущий вопрос {{ currentStep }} из {{ totalSteps }}
        </p>

        <p class="question-progress__filled">
          Заполнено: {{ answeredQuestionsCount }} из {{ totalQuestions }}
        </p>
      </div>

      <p class="question-progress__percent">
        {{ progressPercent }}%
      </p>
    </div>

    <div class="question-progress__track">
      <div
        class="question-progress__bar"
        :style="{ width: `${progressPercent}%` }"
      />
    </div>

    <div
      v-if="totalQuestions > 0"
      class="question-progress__steps"
    >
      <button
        v-for="questionIndex in questionIndexes"
        :key="questionIndex"
        class="question-progress__step"
        :class="{ 'question-progress__step--active': questionIndex === currentIndex }"
        type="button"
        :aria-label="`Перейти к вопросу ${questionIndex + 1}`"
        @click="emit('select-question', questionIndex)"
      >
        {{ questionIndex + 1 }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  currentIndex: number
  totalQuestions: number
  answeredQuestionsCount: number
}>()

const emit = defineEmits<{
  'select-question': [questionIndex: number]
}>()

const currentStep = computed(() => {
  if (props.totalQuestions === 0) {
    return 0
  }

  return props.currentIndex + 1
})

const totalSteps = computed(() => {
  return props.totalQuestions
})

const progressPercent = computed(() => {
  if (props.totalQuestions === 0) {
    return 0
  }

  return Math.round((props.answeredQuestionsCount / props.totalQuestions) * 100)
})

const questionIndexes = computed(() => {
  return Array.from({ length: props.totalQuestions }, (_, index) => index)
})
</script>

<style scoped>
.question-progress {
  display: grid;
  gap: 14px;
}

.question-progress__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.question-progress__info {
  display: grid;
  gap: 4px;
}

.question-progress__label,
.question-progress__filled,
.question-progress__percent {
  margin: 0;

  font-size: 14px;
  line-height: 1.4;
}

.question-progress__label {
  color: var(--color-text);
  font-weight: 800;
}

.question-progress__filled {
  color: var(--color-muted);
  font-weight: 600;
}

.question-progress__percent {
  color: var(--color-primary);
  font-weight: 800;
}

.question-progress__track {
  width: 100%;
  height: 10px;

  overflow: hidden;

  border-radius: 999px;
  background: rgba(108, 99, 255, 0.12);
}

.question-progress__bar {
  height: 100%;

  border-radius: inherit;
  background: var(--color-primary);

  transition: width 0.25s ease;
}

.question-progress__steps {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.question-progress__step {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 34px;
  height: 34px;
  border: 1px solid var(--color-border);
  border-radius: 50%;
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
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.question-progress__step:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  box-shadow: 0 8px 18px rgba(108, 99, 255, 0.12);
}

.question-progress__step--active {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: #ffffff;
}

@media (max-width: 520px) {
  .question-progress__top {
    align-items: stretch;
    flex-direction: column;
    gap: 8px;
  }

  .question-progress__percent {
    width: fit-content;
  }

  .question-progress__steps {
    gap: 7px;
  }

  .question-progress__step {
    width: 32px;
    height: 32px;

    font-size: 13px;
  }
}
</style>