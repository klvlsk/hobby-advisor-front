<template>
  <select
    class="base-select"
    :value="props.modelValue"
    @change="handleChange">

    <option
        v-if="props.placeholder"
        value=""
        disabled
        hidden>
        {{ props.placeholder }}
    </option>

    <option
        v-for="option in props.options"
        :key="option.value"
        :value="option.value">
        {{ option.label }}
    </option>
  </select>
</template>

<script setup lang="ts">
type SelectOption = {
  value: string
  label: string
}

const props = defineProps<{
    modelValue: string
    options: SelectOption[]
    placeholder?: string
}>()

function handleChange(event: Event) {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value)
}

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<style scoped>
.base-select {
  width: 100%;
  padding: 10px 14px;

  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);

  outline: none;
  cursor: pointer;

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.base-select:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.15);
}
</style>