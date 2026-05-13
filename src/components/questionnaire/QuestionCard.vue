<template>
  <article class="question-card">
    <div class="question-card__header">
      <div class="question-card__top">
        <p class="question-card__badge">
          {{ questionTypeText }}
        </p>

        <p
          v-if="question.isRequired"
          class="question-card__required"
        >
          Обязательный
        </p>
      </div>

      <h2 class="question-card__title">
        {{ question.title }}
      </h2>

      <p
        v-if="question.description"
        class="question-card__description"
      >
        {{ question.description }}
      </p>
    </div>

    <div class="question-card__body">
      <QuestionTextInput
        v-if="question.type === 'text'"
        v-model="textAnswer"
      />

      <QuestionRadioGroup
        v-else-if="question.type === 'radio'"
        v-model="singleAnswer"
        :options="question.options || []"
        :question-id="question.id"
      />

      <QuestionCheckboxGroup
        v-else-if="question.type === 'checkbox'"
        v-model="multipleAnswer"
        :options="question.options || []"
      />

      <QuestionCheckboxGroup
        v-else-if="question.type === 'hobbies'"
        v-model="multipleAnswer"
        :options="question.options || []"
      />

      <QuestionCheckboxGroup
        v-else-if="question.type === 'interests'"
        v-model="multipleAnswer"
        :options="question.options || []"
      />

      <QuestionScale
        v-else-if="question.type === 'scale'"
        v-model="scaleAnswer"
        :min="question.scaleSettings?.min"
        :max="question.scaleSettings?.max"
        :min-label="question.scaleSettings?.minLabel"
        :max-label="question.scaleSettings?.maxLabel"
      />

      <p
        v-else
        class="question-card__unknown"
      >
        Неизвестный тип вопроса.
      </p>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Question } from '@/services/questionnaireService'
import QuestionTextInput from '@/components/questionnaire/QuestionTextInput.vue'
import QuestionRadioGroup from '@/components/questionnaire/QuestionRadioGroup.vue'
import QuestionCheckboxGroup from '@/components/questionnaire/QuestionCheckboxGroup.vue'
import QuestionScale from '@/components/questionnaire/QuestionScale.vue'

type QuestionAnswerValue = string | string[] | number

const props = defineProps<{
  question: Question
  modelValue?: QuestionAnswerValue
}>()

const emit = defineEmits<{
  'update:modelValue': [value: QuestionAnswerValue]
}>()

const textAnswer = computed({
  get() {
    if (typeof props.modelValue === 'string') {
      return props.modelValue
    }

    return ''
  },

  set(value: string) {
    emit('update:modelValue', value)
  },
})

const singleAnswer = computed({
  get() {
    if (typeof props.modelValue === 'string') {
      return props.modelValue
    }

    return ''
  },

  set(value: string) {
    emit('update:modelValue', value)
  },
})

const multipleAnswer = computed({
  get() {
    if (Array.isArray(props.modelValue)) {
      return props.modelValue
    }

    return []
  },

  set(value: string[]) {
    emit('update:modelValue', value)
  },
})

const scaleAnswer = computed({
  get() {
    if (typeof props.modelValue === 'number') {
      return props.modelValue
    }

    return undefined
  },

  set(value: number) {
    emit('update:modelValue', value)
  },
})

const questionTypeText = computed(() => {
  const typeLabels: Record<Question['type'], string> = {
    text: 'Текстовый ответ',
    radio: 'Один вариант',
    checkbox: 'Несколько вариантов',
    scale: 'Шкала',
    hobbies: 'Текущие хобби',
    interests: 'Интересы',
  }

  return typeLabels[props.question.type]
})
</script>

<style scoped>
.question-card {
  display: grid;
  gap: 28px;

  padding: 32px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.question-card__header {
  display: grid;
  gap: 12px;
}

.question-card__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.question-card__badge,
.question-card__required {
  width: fit-content;
  margin: 0;
  padding: 6px 10px;
  border-radius: 999px;

  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
}

.question-card__badge {
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

.question-card__required {
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.question-card__title {
  margin: 0;

  color: var(--color-text);
  font-size: 30px;
  line-height: 1.2;
}

.question-card__description {
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.6;
}

.question-card__body {
  display: grid;
  gap: 16px;
}

.question-card__unknown {
  margin: 0;
  padding: 14px 16px;
  border-radius: var(--radius-sm);

  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);

  font-size: 14px;
  line-height: 1.5;
}

@media (max-width: 760px) {
  .question-card {
    padding: 24px;
  }

  .question-card__title {
    font-size: 25px;
  }
}

@media (max-width: 520px) {
  .question-card {
    padding: 20px;
  }

  .question-card__top {
    flex-direction: column;
    gap: 8px;
  }

  .question-card__title {
    font-size: 22px;
  }

  .question-card__description {
    font-size: 15px;
  }
}
</style>