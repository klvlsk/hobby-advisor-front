<template>
  <section class="create-post-form">
    <div class="create-post-form__header">
      <h2 class="create-post-form__title">
        Создать пост
      </h2>

      <p class="create-post-form__text">
        Поделитесь опытом, историей или советом о хобби.
      </p>
    </div>

    <div
      v-if="!authStore.currentUser"
      class="create-post-form__auth"
    >
      <p class="create-post-form__auth-text">
        Войдите в аккаунт, чтобы отправить пост на модерацию и участвовать в обсуждениях.
      </p>

      <RouterLink
        to="/login"
        class="create-post-form__auth-link"
      >
        Перейти ко входу
      </RouterLink>
    </div>

    <form
      v-else
      class="create-post-form__form"
      @submit.prevent="handleSubmit"
    >
      <div class="create-post-form__field">
        <label
          class="create-post-form__label"
          for="postTitle"
        >
          Заголовок
        </label>

        <BaseInput
          id="postTitle"
          v-model="title"
          placeholder="Например: как я начал заниматься фотографией"
          autocomplete="off"
        />
      </div>

      <div class="create-post-form__field">
        <label
          class="create-post-form__label"
          for="postCategory"
        >
          Хобби / категория
        </label>

        <select
          id="postCategory"
          v-model="category"
          class="create-post-form__select"
        >
          <option
            v-for="option in categoryOptions"
            :key="option"
            :value="option"
          >
            {{ option }}
          </option>
        </select>
      </div>

      <div class="create-post-form__field">
        <label
          class="create-post-form__label"
          for="postText"
        >
          Текст поста
        </label>

        <textarea
          id="postText"
          v-model="text"
          class="create-post-form__textarea"
          placeholder="Расскажите подробнее"
          rows="5"
        />
      </div>

      <p
        v-if="errorMessage"
        class="create-post-form__error"
      >
        {{ errorMessage }}
      </p>

      <p
        v-if="successMessage"
        class="create-post-form__success"
      >
        {{ successMessage }}
      </p>

      <div class="create-post-form__actions">
        <BaseButton
          type="submit"
          :disabled="socialStore.isLoading"
        >
          {{ submitButtonText }}
        </BaseButton>

        <BaseButton
          type="button"
          variant="secondary"
          :disabled="socialStore.isLoading"
          @click="resetForm"
        >
          Очистить
        </BaseButton>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
import {
  computed,
  ref,
} from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useSocialStore } from '@/stores/socialStore'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const authStore = useAuthStore()
const socialStore = useSocialStore()

const title = ref('')
const category = ref('Творчество')
const text = ref('')
const errorMessage = ref('')
const successMessage = ref('')

const categoryOptions = [
  'Творчество',
  'Спорт',
  'Саморазвитие',
  'Фото и видео',
  'Кулинария',
  'Общение',
  'Технологии',
]

const submitButtonText = computed(() => {
  if (socialStore.isLoading) {
    return 'Отправляем...'
  }

  return 'Отправить на модерацию'
})

const getAuthorAvatar = () => {
  if (!authStore.currentUser) {
    return '?'
  }

  return authStore.userInitials
}

const clearLocalMessages = () => {
  errorMessage.value = ''
  successMessage.value = ''
}

const resetForm = () => {
  title.value = ''
  category.value = 'Творчество'
  text.value = ''
  clearLocalMessages()
  socialStore.clearMessages()
}

const handleSubmit = async () => {
  clearLocalMessages()
  socialStore.clearMessages()

  if (!authStore.currentUser) {
    errorMessage.value = 'Войдите в аккаунт, чтобы отправить пост на модерацию.'
    return
  }

  const preparedTitle = title.value.trim()
  const preparedText = text.value.trim()

  if (!preparedTitle) {
    errorMessage.value = 'Введите заголовок поста.'
    return
  }

  if (preparedTitle.length < 3) {
    errorMessage.value = 'Заголовок должен содержать не менее 3 символов.'
    return
  }

  if (!preparedText) {
    errorMessage.value = 'Введите текст поста.'
    return
  }

  if (preparedText.length < 10) {
    errorMessage.value = 'Текст поста должен содержать не менее 10 символов.'
    return
  }

  const createdPost = await socialStore.addPost({
    authorName: authStore.currentUser.fullName,
    authorUsername: authStore.currentUser.username,
    authorAvatar: getAuthorAvatar(),
    authorCity: authStore.currentUser.city,
    title: preparedTitle,
    text: preparedText,
    category: category.value,
  })

  if (!createdPost) {
    errorMessage.value = socialStore.errorMessage || 'Не удалось отправить пост.'
    return
  }

  title.value = ''
  category.value = 'Творчество'
  text.value = ''
  successMessage.value = 'Пост отправлен на модерацию.'
}
</script>

<style scoped>
.create-post-form {
  display: grid;
  gap: 18px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.create-post-form__header {
  display: grid;
  gap: 8px;
}

.create-post-form__title {
  margin: 0;

  color: var(--color-text);
  font-size: 24px;
  line-height: 1.25;
}

.create-post-form__text,
.create-post-form__auth-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.create-post-form__auth {
  display: grid;
  justify-items: start;
  gap: 12px;

  padding: 18px;
  border-radius: var(--radius-md);
  background: var(--color-background);
}

.create-post-form__auth-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 40px;
  padding: 10px 14px;
  border-radius: var(--radius-sm);

  background: var(--color-primary);
  color: #ffffff;

  font-size: 14px;
  font-weight: 800;
  line-height: 1;
  text-decoration: none;
}

.create-post-form__form {
  display: grid;
  gap: 16px;
}

.create-post-form__field {
  display: grid;
  gap: 8px;
}

.create-post-form__label {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 800;
  line-height: 1.3;
}

.create-post-form__select,
.create-post-form__textarea {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-background);
  color: var(--color-text);

  font: inherit;
  font-size: 15px;
  line-height: 1.4;
}

.create-post-form__select {
  min-height: 44px;
  padding: 0 12px;
}

.create-post-form__textarea {
  min-height: 120px;
  padding: 12px;

  resize: vertical;
}

.create-post-form__select:focus,
.create-post-form__textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  background: var(--color-surface);
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.14);
}

.create-post-form__error,
.create-post-form__success {
  margin: 0;
  padding: 12px 14px;
  border-radius: var(--radius-sm);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.create-post-form__error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.create-post-form__success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.create-post-form__actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 520px) {
  .create-post-form {
    padding: 20px;
  }

  .create-post-form__actions,
  .create-post-form__actions :deep(.base-button),
  .create-post-form__auth-link {
    width: 100%;
  }
}
</style>