<template>
  <input
    class="base-input"
    :value="props.modelValue"
    :placeholder="props.placeholder"
    :type="props.type"
    @input="handleInput"
  />
</template>

<script setup lang="ts">
function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

const props = withDefaults(
    defineProps<{
        modelValue: string
        placeholder?: string
        type?: 'text' | 'email' | 'password' | 'tel' | 'search'
    }>(),
    {
        type: 'text',
    },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<style scoped>
.base-input {
  width: 100%;
  padding: 10px 14px;

  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);

  outline: none;

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.base-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.15);
}

.base-input::placeholder {
  color: var(--color-muted);
}
</style>