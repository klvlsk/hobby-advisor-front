<template>
  <article
    class="user-hobby-card"
    :class="{
      'user-hobby-card--selectable': isSelectable,
      'user-hobby-card--selected': isSelected,
    }"
    @click="handleCardClick"
  >
    <div class="user-hobby-card__content">
      <p class="user-hobby-card__label">
        {{ sourceText }}
      </p>

      <h3 class="user-hobby-card__title">
        {{ title }}
      </h3>
    </div>

    <label
      v-if="isSelectable"
      class="user-hobby-card__checkbox-label"
      @click.stop
    >
      <input
        class="user-hobby-card__checkbox-input"
        type="checkbox"
        :checked="isSelected"
        @change="emit('toggle', title)"
      >

      <span class="user-hobby-card__checkbox">
        <svg
          class="user-hobby-card__check"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path
            d="M3.5 8.2L6.6 11.2L12.8 4.8"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </label>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    title: string
    source?: 'profile' | 'recommendation'
    isSelectable?: boolean
    isSelected?: boolean
  }>(),
  {
    source: 'profile',
    isSelectable: false,
    isSelected: false,
  },
)

const emit = defineEmits<{
  toggle: [title: string]
}>()

const sourceText = computed(() => {
  if (props.source === 'recommendation') {
    return 'Добавлено из рекомендаций'
  }

  return 'Добавлено в профиль'
})

const handleCardClick = () => {
  if (!props.isSelectable) {
    return
  }

  emit('toggle', props.title)
}
</script>

<style scoped>
.user-hobby-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  padding: 18px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);

  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease;
}

.user-hobby-card--selectable {
  cursor: pointer;
}

.user-hobby-card--selectable:hover {
  border-color: var(--color-primary);
  box-shadow: 0 8px 20px rgba(108, 99, 255, 0.1);
}

.user-hobby-card--selected {
  border-color: var(--color-primary);
  background: rgba(108, 99, 255, 0.08);
}

.user-hobby-card__content {
  display: grid;
  gap: 8px;
}

.user-hobby-card__label {
  width: fit-content;
  margin: 0;
  padding: 5px 9px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
}

.user-hobby-card__title {
  margin: 0;

  color: var(--color-text);
  font-size: 20px;
  line-height: 1.25;
}

.user-hobby-card__checkbox-label {
  flex-shrink: 0;

  cursor: pointer;
}

.user-hobby-card__checkbox-input {
  position: absolute;

  width: 1px;
  height: 1px;

  opacity: 0;
  pointer-events: none;
}

.user-hobby-card__checkbox {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  box-sizing: border-box;

  width: 24px;
  height: 24px;
  border: 2px solid var(--color-border);
  border-radius: 7px;
  background: #ffffff;
  color: #ffffff;

  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.user-hobby-card__check {
  width: 16px;
  height: 16px;

  opacity: 0;
  transform: scale(0.7);

  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.user-hobby-card--selected .user-hobby-card__checkbox {
  border-color: var(--color-primary);
  background: var(--color-primary);
}

.user-hobby-card--selected .user-hobby-card__check {
  opacity: 1;
  transform: scale(1);
}

@media (max-width: 560px) {
  .user-hobby-card {
    align-items: flex-start;
  }
}
</style>