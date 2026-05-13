<template>
  <form class="login-form" @submit.prevent="handleSubmit">
    <div class="login-form__field">
      <label class="login-form__label" for="login">
        Email или ник
      </label>

      <BaseInput
        id="login"
        v-model="login"
        placeholder="Введите email или ник"
        autocomplete="username"
      />
    </div>

    <div class="login-form__field">
      <label class="login-form__label" for="password">
        Пароль
      </label>

      <BaseInput
        id="password"
        v-model="password"
        type="password"
        placeholder="Введите пароль"
        autocomplete="current-password"
      />
    </div>

    <p
      v-if="visibleErrorMessage"
      class="login-form__error"
    >
      {{ visibleErrorMessage }}
    </p>

    <p
      v-if="authStore.successMessage"
      class="login-form__success"
    >
      {{ authStore.successMessage }}
    </p>

    <div class="login-form__submit">
      <BaseButton
        type="submit"
        :disabled="authStore.isLoading"
      >
        {{ authStore.isLoading ? 'Входим...' : 'Войти' }}
      </BaseButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const router = useRouter()
const authStore = useAuthStore()

const login = ref('')
const password = ref('')
const localErrorMessage = ref('')

const visibleErrorMessage = computed(() => {
  return localErrorMessage.value || authStore.errorMessage
})

const handleSubmit = async () => {
  localErrorMessage.value = ''
  authStore.clearMessages()

  const preparedLogin = login.value.trim()
  const preparedPassword = password.value.trim()

  if (!preparedLogin || !preparedPassword) {
    localErrorMessage.value = 'Заполните email или ник и пароль.'
    return
  }

  const user = await authStore.login({
    login: preparedLogin,
    password: preparedPassword,
  })

  if (!user) {
    return
  }

  login.value = ''
  password.value = ''

  if (user.role === 'admin') {
    await router.push('/admin')
    return
  }

  await router.push('/profile')
}
</script>

<style scoped>
.login-form {
  display: grid;
  gap: 18px;
}

.login-form__field {
  display: grid;
  gap: 8px;
}

.login-form__label {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 700;
}

.login-form__error,
.login-form__success {
  margin: 0;
  padding: 12px 14px;

  border-radius: var(--radius-sm);

  font-size: 14px;
  line-height: 1.5;
}

.login-form__error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.login-form__success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.login-form__submit {
  margin-top: 4px;
}

.login-form__submit :deep(.base-button) {
  width: 100%;
}

.login-form__submit :deep(.base-button:disabled) {
  cursor: not-allowed;
  opacity: 0.7;
}
</style>