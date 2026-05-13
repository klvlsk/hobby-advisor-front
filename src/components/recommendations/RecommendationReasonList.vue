<template>
  <div class="recommendation-reason-list">
    <h4 class="recommendation-reason-list__title">
      Почему это рекомендовано
    </h4>

    <ul class="recommendation-reason-list__items">
      <li
        v-for="reason in visibleReasons"
        :key="reason"
        class="recommendation-reason-list__item"
      >
        {{ reason }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  reasons: string[]
}>()

const visibleReasons = computed(() => {
  return props.reasons.filter((reason) => {
    return reason.trim().length > 0
  })
})
</script>

<style scoped>
.recommendation-reason-list {
  display: grid;
  gap: 10px;
}

.recommendation-reason-list__title {
  margin: 0;

  color: var(--color-text);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.35;
}

.recommendation-reason-list__items {
  display: grid;
  gap: 8px;

  margin: 0;
  padding: 0;

  list-style: none;
}

.recommendation-reason-list__item {
  position: relative;

  padding-left: 20px;

  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.5;
}

.recommendation-reason-list__item::before {
  content: '';

  position: absolute;
  top: 0.72em;
  left: 0;

  width: 7px;
  height: 7px;
  border-radius: 50%;

  background: var(--color-primary);
  transform: translateY(-50%);
}
</style>