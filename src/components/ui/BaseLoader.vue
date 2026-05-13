<template>
  <div class="base-loader">
    <span class="base-loader__spinner"></span>
    <p class="base-loader__text">
        {{ props.text }}
    </p>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    text?: string
  }>(),
  {
    text: 'Загрузка...',
  },
)
</script>

<style scoped>
.base-loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  gap: 12px;
  padding: 32px;
  color: var(--color-muted);
}

.base-loader__spinner {
  width: 36px;
  height: 36px;

  border: 4px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;

  animation: spin 0.8s linear infinite;
}

.base-loader__text {
  margin: 0;
  font-weight: 500;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>