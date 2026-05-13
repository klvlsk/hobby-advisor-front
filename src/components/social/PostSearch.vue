<template>
  <div class="post-search">
    <label
      class="post-search__label"
      for="postSearch"
    >
      Поиск по сообществу
    </label>

    <BaseInput
      id="postSearch"
      v-model="searchQuery"
      placeholder="Ищите по заголовку, тексту, хобби, автору или нику"
      autocomplete="off"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useSocialStore } from '@/stores/socialStore'
import BaseInput from '@/components/ui/BaseInput.vue'

const socialStore = useSocialStore()

const searchQuery = computed({
  get() {
    return socialStore.searchQuery
  },

  set(value: string) {
    socialStore.setSearchQuery(value)
  },
})
</script>

<style scoped>
.post-search {
  display: grid;
  gap: 8px;
}

.post-search__label {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 800;
  line-height: 1.3;
}
</style>