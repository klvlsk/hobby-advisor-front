<template>
  <div class="question-scale">
    <div class="question-scale__value">
      {{ selectedValue }}
    </div>

    <input
      v-model.number="selectedValue"
      class="question-scale__range"
      type="range"
      :min="min"
      :max="max"
      :step="1"
    >

    <div class="question-scale__labels">
      <span>{{ minLabel }}</span>
      <span>{{ maxLabel }}</span>
    </div>

    <div class="question-scale__buttons">
      <button
        v-for="value in scaleValues"
        :key="value"
        class="question-scale__button"
        :class="{ 'question-scale__button--active': selectedValue === value }"
        type="button"
        @click="selectedValue = value"
      >
        {{ value }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue?: number
    min?: number
    max?: number
    minLabel?: string
    maxLabel?: string
  }>(),
  {
    min: 1,
    max: 5,
    minLabel: 'Минимум',
    maxLabel: 'Максимум',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const defaultValue = computed(() => {
  return Math.round((props.min + props.max) / 2)
})

const selectedValue = computed({
  get() {
    return props.modelValue || defaultValue.value
  },

  set(value: number) {
    emit('update:modelValue', value)
  },
})

const scaleValues = computed(() => {
  const values: number[] = []

  for (let value = props.min; value <= props.max; value += 1) {
    values.push(value)
  }

  return values
})
</script>

<style scoped>
.question-scale {
  display: grid;
  gap: 18px;
}

.question-scale__value {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 64px;
  height: 64px;
  margin: 0 auto;

  border-radius: 50%;
  background: var(--color-primary);
  color: #ffffff;

  font-size: 26px;
  font-weight: 800;
  line-height: 1;
}

.question-scale__range {
  width: 100%;

  accent-color: var(--color-primary);
  cursor: pointer;
}

.question-scale__labels {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  color: var(--color-muted);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}

.question-scale__buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.question-scale__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 42px;
  height: 42px;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  background: var(--color-surface);
  color: var(--color-text);

  font: inherit;
  font-weight: 700;
  cursor: pointer;

  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.question-scale__button:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  box-shadow: 0 8px 20px rgba(108, 99, 255, 0.1);
}

.question-scale__button--active {
  border-color: var(--color-primary);
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

@media (max-width: 520px) {
  .question-scale__labels {
    font-size: 13px;
  }

  .question-scale__button {
    width: 38px;
    height: 38px;
  }
}
</style>