<template>
  <div
    class="base-modal-overlay"
    @click="emit('close')">
    
    <div
      class="base-modal"
      @click.stop>
      
      <div class="base-modal__header">
        <h2
          v-if="props.title"
          class="base-modal__title">
          {{ props.title }}
        </h2>

        <button
          class="base-modal__close"
          type="button"
          @click="emit('close')">
          ×
        </button>
      </div>

      <div class="base-modal__body">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title?: string
}>()

const emit = defineEmits<{
  close: []
}>()
</script>

<style scoped>
.base-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 24px;
  background: rgba(15, 23, 42, 0.55);
}

.base-modal {
  width: min(100%, 560px);
  max-height: calc(100vh - 48px);
  overflow-y: auto;

  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.base-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  padding: 20px 24px;
  border-bottom: 1px solid var(--color-border);
}

.base-modal__title {
  margin: 0;
  font-size: 20px;
}

.base-modal__close {
  width: 36px;
  height: 36px;

  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--color-muted);

  font-size: 24px;
  line-height: 1;
  cursor: pointer;
}

.base-modal__close:hover {
  background: #f3f4f6;
}

.base-modal__body {
  padding: 24px;
}
</style>