<template>
  <BaseButton
    type="button"
    :variant="isAdded ? 'secondary' : 'primary'"
    :disabled="isAdded || isDisabled"
    @click="emit('add')"
  >
    {{ buttonText }}
  </BaseButton>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = withDefaults(
  defineProps<{
    isAdded?: boolean
    isDisabled?: boolean
  }>(),
  {
    isAdded: false,
    isDisabled: false,
  },
)

const emit = defineEmits<{
  add: []
}>()

const buttonText = computed(() => {
  if (props.isAdded) {
    return 'Уже добавлено'
  }

  return 'Добавить к себе'
})
</script>

<style scoped>
:deep(.base-button) {
  width: 100%;
}
</style>