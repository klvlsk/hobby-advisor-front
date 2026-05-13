<template>
  <form class="friend-search-form" @submit.prevent="handleSubmit">
    <div class="friend-search-form__field">
      <label
        class="friend-search-form__label"
        for="friendHobbySearch"
      >
        Хобби для поиска
      </label>

      <BaseInput
        id="friendHobbySearch"
        v-model="hobby"
        placeholder="Например: фотография"
        autocomplete="off"
      />
    </div>

    <div
      v-if="hobbyOptions.length > 0"
      class="friend-search-form__quick-list"
    >
      <button
        v-for="option in hobbyOptions"
        :key="option"
        class="friend-search-form__quick-button"
        type="button"
        @click="selectHobby(option)"
      >
        {{ option }}
      </button>
    </div>

    <p
      v-if="errorMessage"
      class="friend-search-form__error"
    >
      {{ errorMessage }}
    </p>

    <BaseButton type="submit">
      Найти друзей
    </BaseButton>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

defineProps<{
  hobbyOptions: string[]
}>()

const emit = defineEmits<{
  search: [hobby: string]
}>()

const hobby = ref('')
const errorMessage = ref('')

const handleSubmit = () => {
  errorMessage.value = ''

  const preparedHobby = hobby.value.trim()

  if (!preparedHobby) {
    errorMessage.value = 'Введите или выберите хобби для поиска.'
    return
  }

  emit('search', preparedHobby)
}

const selectHobby = (selectedHobby: string) => {
  hobby.value = selectedHobby
  errorMessage.value = ''
  emit('search', selectedHobby)
}
</script>

<style scoped>
.friend-search-form {
  display: grid;
  gap: 14px;
}

.friend-search-form__field {
  display: grid;
  gap: 8px;
}

.friend-search-form__label {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 800;
  line-height: 1.3;
}

.friend-search-form__quick-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.friend-search-form__quick-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 30px;
  padding: 7px 10px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-background);
  color: var(--color-muted);

  font: inherit;
  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;

  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease;
}

.friend-search-form__quick-button:hover {
  border-color: var(--color-primary);
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

.friend-search-form__error {
  margin: 0;
  padding: 10px 12px;
  border: 1px solid rgba(220, 38, 38, 0.25);
  border-radius: var(--radius-sm);

  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);

  font-size: 13px;
  font-weight: 700;
  line-height: 1.45;
}

@media (max-width: 520px) {
  .friend-search-form :deep(.base-button) {
    width: 100%;
  }

  .friend-search-form__quick-button {
    width: 100%;
  }
}
</style>