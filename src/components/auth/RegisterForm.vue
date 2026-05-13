<template>
  <form class="register-form" @submit.prevent="handleSubmit">
    <div class="register-form__field">
      <label class="register-form__label" for="fullName">
        ФИО
      </label>

      <BaseInput
        id="fullName"
        v-model="fullName"
        placeholder="Введите фамилию, имя и отчество"
        autocomplete="name"
      />
    </div>

    <div class="register-form__field">
      <label class="register-form__label" for="username">
        Уникальный ник
      </label>

      <BaseInput
        id="username"
        v-model="username"
        placeholder="Например: hobby_user"
        autocomplete="username"
      />

      <p class="register-form__hint">
        Ник будет использоваться в профиле и на социальной странице.
      </p>
    </div>

    <div class="register-form__field">
      <label class="register-form__label" for="email">
        Email
      </label>

      <BaseInput
        id="email"
        v-model="email"
        type="email"
        placeholder="Введите email"
        autocomplete="email"
      />
    </div>

    <div class="register-form__field">
      <label class="register-form__label" for="phone">
        Телефон
      </label>

      <BaseInput
        id="phone"
        v-model="phone"
        type="tel"
        placeholder="+7 900 000 00 00"
        autocomplete="tel"
      />

      <p class="register-form__hint">
        Если начать ввод с цифры, код +7 подставится автоматически.
      </p>
    </div>

    <div class="register-form__field">
      <label class="register-form__label" for="city">
        Город
      </label>

      <BaseInput
        id="city"
        v-model="city"
        placeholder="Введите город"
        autocomplete="address-level2"
      />
    </div>

    <div class="register-form__field">
      <label class="register-form__label" for="password">
        Пароль
      </label>

      <BaseInput
        id="password"
        v-model="password"
        type="password"
        placeholder="Придумайте пароль"
        autocomplete="new-password"
      />

      <p class="register-form__hint">
        Минимальная длина пароля — 6 символов.
      </p>
    </div>

    <div class="register-form__field">
      <label class="register-form__label" for="confirmPassword">
        Повтор пароля
      </label>

      <BaseInput
        id="confirmPassword"
        v-model="confirmPassword"
        type="password"
        placeholder="Повторите пароль"
        autocomplete="new-password"
      />
    </div>

    <p
      v-if="visibleErrorMessage"
      class="register-form__error"
    >
      {{ visibleErrorMessage }}
    </p>

    <p
      v-if="authStore.successMessage"
      class="register-form__success"
    >
      {{ authStore.successMessage }}
    </p>

    <div class="register-form__submit">
      <BaseButton
        type="submit"
        :disabled="authStore.isLoading"
      >
        {{ authStore.isLoading ? 'Регистрируем...' : 'Зарегистрироваться' }}
      </BaseButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const router = useRouter()
const authStore = useAuthStore()

const fullName = ref('')
const username = ref('')
const email = ref('')
const phone = ref('')
const city = ref('')
const password = ref('')
const confirmPassword = ref('')
const localErrorMessage = ref('')

const visibleErrorMessage = computed(() => {
  return localErrorMessage.value || authStore.errorMessage
})

const isEmailValid = (value: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

const isUsernameValid = (value: string) => {
  return /^[a-zA-Z0-9_]{3,20}$/.test(value)
}

const getPhoneDigits = (value: string) => {
  return value.replace(/\D/g, '')
}

const normalizePhoneDigits = (value: string) => {
  const digits = getPhoneDigits(value)

  if (!digits) {
    return ''
  }

  if (digits.startsWith('8')) {
    return `7${digits.slice(1)}`
  }

  if (digits.startsWith('7')) {
    return digits
  }

  return `7${digits}`
}

const formatPhone = (value: string) => {
  const normalizedDigits = normalizePhoneDigits(value)

  if (!normalizedDigits) {
    return ''
  }

  const localDigits = normalizedDigits.slice(1)

  const operatorCode = localDigits.slice(0, 3)
  const firstPart = localDigits.slice(3, 6)
  const secondPart = localDigits.slice(6, 8)
  const thirdPart = localDigits.slice(8, 10)
  const extraDigits = localDigits.slice(10)

  let formattedPhone = '+7'

  if (operatorCode) {
    formattedPhone += ` ${operatorCode}`
  }

  if (firstPart) {
    formattedPhone += ` ${firstPart}`
  }

  if (secondPart) {
    formattedPhone += ` ${secondPart}`
  }

  if (thirdPart) {
    formattedPhone += ` ${thirdPart}`
  }

  if (extraDigits) {
    formattedPhone += ` ${extraDigits}`
  }

  return formattedPhone
}

const isPhoneValid = (value: string) => {
  const normalizedDigits = getPhoneDigits(value)

  return /^7\d{10}$/.test(normalizedDigits)
}

watch(phone, (newValue) => {
  const formattedPhone = formatPhone(newValue)

  if (newValue !== formattedPhone) {
    phone.value = formattedPhone
  }
})

const resetForm = () => {
  fullName.value = ''
  username.value = ''
  email.value = ''
  phone.value = ''
  city.value = ''
  password.value = ''
  confirmPassword.value = ''
}

const handleSubmit = async () => {
  localErrorMessage.value = ''
  authStore.clearMessages()

  const preparedFullName = fullName.value.trim()
  const preparedUsername = username.value.trim()
  const preparedEmail = email.value.trim()
  const preparedPhone = phone.value.trim()
  const preparedCity = city.value.trim()
  const preparedPassword = password.value.trim()
  const preparedConfirmPassword = confirmPassword.value.trim()

  if (
    !preparedFullName ||
    !preparedUsername ||
    !preparedEmail ||
    !preparedPhone ||
    !preparedCity ||
    !preparedPassword ||
    !preparedConfirmPassword
  ) {
    localErrorMessage.value = 'Заполните все поля регистрации.'
    return
  }

  if (!isUsernameValid(preparedUsername)) {
    localErrorMessage.value = 'Ник должен содержать от 3 до 20 символов: латинские буквы, цифры или нижнее подчеркивание.'
    return
  }

  if (!isEmailValid(preparedEmail)) {
    localErrorMessage.value = 'Введите корректный email.'
    return
  }

  if (!isPhoneValid(preparedPhone)) {
    localErrorMessage.value = 'Введите корректный номер телефона в формате +7 900 000 00 00.'
    return
  }

  if (preparedPassword.length < 6) {
    localErrorMessage.value = 'Пароль должен содержать не меньше 6 символов.'
    return
  }

  if (preparedPassword !== preparedConfirmPassword) {
    localErrorMessage.value = 'Пароли не совпадают.'
    return
  }

  const user = await authStore.register({
    fullName: preparedFullName,
    username: preparedUsername,
    email: preparedEmail,
    phone: preparedPhone,
    city: preparedCity,
    password: preparedPassword,
  })

  if (!user) {
    return
  }

  resetForm()

  await router.push('/profile')
}
</script>

<style scoped>
.register-form {
  display: grid;
  gap: 18px;
}

.register-form__field {
  display: grid;
  gap: 8px;
}

.register-form__label {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 700;
}

.register-form__hint {
  margin: -2px 0 0;

  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.4;
}

.register-form__error,
.register-form__success {
  margin: 0;
  padding: 12px 14px;

  border-radius: var(--radius-sm);

  font-size: 14px;
  line-height: 1.5;
}

.register-form__error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.register-form__success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.register-form__submit {
  margin-top: 4px;
}

.register-form__submit :deep(.base-button) {
  width: 100%;
}

.register-form__submit :deep(.base-button:disabled) {
  cursor: not-allowed;
  opacity: 0.7;
}
</style>