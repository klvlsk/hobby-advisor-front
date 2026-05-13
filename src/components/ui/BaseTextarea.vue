<template>
  <textarea
    class="base-textarea"
    :value="props.modelValue"
    :placeholder="props.placeholder"
    :rows="props.rows"
    @input="handleInput"
  ></textarea>
</template>

<script setup lang="ts">
function handleInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}

const props = withDefaults(
    defineProps<{
        modelValue: string
        placeholder?: string
        rows?: number
    }>(),
    {
        rows: 4,
    },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<style scoped>
.base-textarea {
  width: 100%;
  min-height: 120px;
  padding: 10px 14px;

  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);

  resize: vertical;
  outline: none;

  line-height: 1.5;

  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.base-textarea:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.15);
}

.base-textarea::placeholder {
  color: var(--color-muted);
}
</style>