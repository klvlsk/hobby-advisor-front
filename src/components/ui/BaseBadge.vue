<template>
  <span :class="['base-badge', `base-badge--${props.variant}`]">
    <slot />
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'success' | 'danger' | 'warning' | 'muted'
  }>(),
  {
    variant: 'muted',
  },
)
</script>

<style scoped>
.base-badge {
  display: inline-flex;
  align-items: center;

  padding: 4px 10px;
  border-radius: 999px;

  font-size: 13px;
  font-weight: 600;
  line-height: 1;
}

.base-badge--primary {
  background: rgba(108, 99, 255, 0.12);
  color: var(--color-primary);
}

.base-badge--success {
  background: rgba(22, 163, 74, 0.12);
  color: var(--color-success);
}

.base-badge--danger {
  background: rgba(220, 38, 38, 0.12);
  color: var(--color-danger);
}

.base-badge--warning {
  background: rgba(245, 158, 11, 0.14);
  color: #b45309;
}

.base-badge--muted {
  background: #f3f4f6;
  color: var(--color-muted);
}
</style>