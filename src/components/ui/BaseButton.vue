<template>
  <button
    class="base-button"
    :class="`base-button--${props.variant}`"
    :type="props.type"
    :disabled="props.disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'danger'
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
  }>(),
  {
    variant: 'primary',
    type: 'button',
    disabled: false,
  },
)

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const handleClick = (event: MouseEvent) => {
  if (props.disabled) {
    return
  }

  emit('click', event)
}
</script>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 10px 16px;
  border: none;
  border-radius: var(--radius-sm);

  font-weight: 600;
  line-height: 1;
  cursor: pointer;

  transition:
    opacity 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
}

.base-button:hover {
  opacity: 0.9;
}

.base-button:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.base-button--primary {
  background: var(--color-primary);
  color: #ffffff;
}

.base-button--secondary {
  border: 1px solid var(--color-primary);
  background: transparent;
  color: var(--color-primary);
}

.base-button--danger {
  background: var(--color-danger);
  color: #ffffff;
}
</style>