<template>
  <div class="question-navigation">
    <BaseButton
      variant="secondary"
      type="button"
      :disabled="isFirstQuestion"
      @click="emit('previous')"
    >
      Назад
    </BaseButton>

    <BaseButton
      v-if="!isLastQuestion"
      type="button"
      @click="emit('next')"
    >
      Далее
    </BaseButton>

    <BaseButton
      v-else
      type="button"
      @click="emit('submit')"
    >
      Завершить анкету
    </BaseButton>
  </div>
</template>

<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'

defineProps<{
  isFirstQuestion: boolean
  isLastQuestion: boolean
}>()

const emit = defineEmits<{
  previous: []
  next: []
  submit: []
}>()
</script>

<style scoped>
.question-navigation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  padding-top: 24px;
  border-top: 1px solid var(--color-border);
}

.question-navigation :deep(.base-button) {
  min-width: 140px;
}

@media (max-width: 520px) {
  .question-navigation {
    flex-direction: column-reverse;
    align-items: stretch;
  }

  .question-navigation :deep(.base-button) {
    width: 100%;
  }
}
</style>