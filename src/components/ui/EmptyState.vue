<template>
  <section class="empty-state">
    <h2 class="empty-state__title">
        {{ props.title }}
    </h2>
    <p
        v-if="props.text"
        class="empty-state__text"
    >
        {{ props.text }}
    </p>
    <div
        v-if="slots.default"
        class="empty-state__actions"
    >
        <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
import { useSlots } from 'vue'
const slots = useSlots()

const props = defineProps<{
  title: string
  text?: string
}>()
</script>

<style scoped>
.empty-state {
  padding: 40px 24px;

  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);

  text-align: center;
}

.empty-state__title {
  margin: 0;
  font-size: 22px;
}

.empty-state__text {
  max-width: 520px;
  margin: 12px auto 0;

  color: var(--color-muted);
  line-height: 1.5;
}

.empty-state__actions {
  margin-top: 20px;

  display: flex;
  justify-content: center;
  gap: 12px;
}
</style>