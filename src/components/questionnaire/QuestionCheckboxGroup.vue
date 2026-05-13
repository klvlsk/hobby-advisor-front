<template>
  <div class="question-checkbox-group">
    <label
      v-for="option in options"
      :key="option"
      class="question-checkbox-group__option"
      :class="{ 'question-checkbox-group__option--active': selectedOptions.includes(option) }"
    >
      <input
        class="question-checkbox-group__input"
        type="checkbox"
        :value="option"
        :checked="selectedOptions.includes(option)"
        @change="toggleOption(option)"
      >

      <span class="question-checkbox-group__marker">
        <svg
          class="question-checkbox-group__check"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path
            d="M3.5 8.2L6.6 11.2L12.8 4.8"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>

      <span class="question-checkbox-group__text">
        {{ option }}
      </span>
    </label>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  modelValue?: string[]
  options: string[]
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string[]]
}>()

const selectedOptions = computed(() => {
  return props.modelValue || []
})

const toggleOption = (option: string) => {
  if (selectedOptions.value.includes(option)) {
    const updatedOptions = selectedOptions.value.filter((selectedOption) => {
      return selectedOption !== option
    })

    emit('update:modelValue', updatedOptions)
    return
  }

  emit('update:modelValue', [
    ...selectedOptions.value,
    option,
  ])
}
</script>

<style scoped>
.question-checkbox-group {
  display: grid;
  gap: 12px;
}

.question-checkbox-group__option {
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

.question-checkbox-group__option:hover {
  border-color: var(--color-primary);
  box-shadow: 0 8px 20px rgba(108, 99, 255, 0.1);
}

.question-checkbox-group__option--active {
  border-color: var(--color-primary);
  background: rgba(108, 99, 255, 0.08);
}

.question-checkbox-group__input {
  position: absolute;

  width: 1px;
  height: 1px;

  opacity: 0;
  pointer-events: none;
}

.question-checkbox-group__marker {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  box-sizing: border-box;
  flex-shrink: 0;

  width: 22px;
  height: 22px;
  border: 2px solid var(--color-border);
  border-radius: 6px;
  background: #ffffff;
  color: #ffffff;

  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.question-checkbox-group__check {
  width: 15px;
  height: 15px;

  opacity: 0;
  transform: scale(0.7);

  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.question-checkbox-group__option--active .question-checkbox-group__marker {
  border-color: var(--color-primary);
  background: var(--color-primary);
}

.question-checkbox-group__option--active .question-checkbox-group__check {
  opacity: 1;
  transform: scale(1);
}

.question-checkbox-group__text {
  color: var(--color-text);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.45;
}
</style>