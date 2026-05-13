<template>
  <div class="question-text-input">
    <BaseTextarea
      v-model="answer"
      :rows="5"
      placeholder="Введите ответ..."
    />

    <p class="question-text-input__hint">
      Можно написать коротко или подробно — главное, чтобы ответ помог подобрать подходящее хобби.
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BaseTextarea from '@/components/ui/BaseTextarea.vue'

const props = defineProps<{
  modelValue?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const answer = computed({
  get() {
    return props.modelValue || ''
  },

  set(value: string) {
    emit('update:modelValue', value)
  },
})
</script>

<style scoped>
.question-text-input {
  display: grid;
  gap: 10px;
}

.question-text-input__hint {
  margin: 0;

  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.5;
}
</style>