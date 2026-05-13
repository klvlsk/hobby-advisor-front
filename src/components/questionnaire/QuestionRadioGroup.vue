<template>
  <div class="question-radio-group">
    <label
      v-for="option in options"
      :key="option"
      class="question-radio-group__option"
      :class="{ 'question-radio-group__option--active': answer === option }"
    >
      <input
        v-model="answer"
        class="question-radio-group__input"
        type="radio"
        :name="radioName"
        :value="option"
      >

      <span class="question-radio-group__marker" />

      <span class="question-radio-group__text">
        {{ option }}
      </span>
    </label>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  modelValue?: string
  options: string[]
  questionId: number
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const radioName = computed(() => {
  return `question-${props.questionId}`
})

const answer = computed({
  get() {
    return props.modelValue || ''
  },

  set(value: string) {
    emit('update:modelValue', value)
  },
})
</script>

<style scoped>
.question-radio-group {
  display: grid;
  gap: 12px;
}

.question-radio-group__option {
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 14px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);

  cursor: pointer;

  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease;
}

.question-radio-group__option:hover {
  border-color: var(--color-primary);
  box-shadow: 0 8px 20px rgba(108, 99, 255, 0.1);
}

.question-radio-group__option--active {
  border-color: var(--color-primary);
  background: rgba(108, 99, 255, 0.08);
}

.question-radio-group__input {
  position: absolute;

  width: 1px;
  height: 1px;

  opacity: 0;
  pointer-events: none;
}

.question-radio-group__marker {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  box-sizing: border-box;
  flex-shrink: 0;

  width: 22px;
  height: 22px;
  border: 2px solid var(--color-border);
  border-radius: 50%;
  background: #ffffff;

  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.question-radio-group__marker::after {
  content: '';

  display: block;

  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-primary);

  opacity: 0;
  transform: scale(0.5);

  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.question-radio-group__option--active .question-radio-group__marker {
  border-color: var(--color-primary);
}

.question-radio-group__option--active .question-radio-group__marker::after {
  opacity: 1;
  transform: scale(1);
}

.question-radio-group__text {
  color: var(--color-text);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.45;
}
</style>