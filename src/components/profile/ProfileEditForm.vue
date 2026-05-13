<template>
  <form class="profile-edit-form" @submit.prevent="handleSubmit">
    <div class="profile-edit-form__grid">
      <div class="profile-edit-form__field">
        <label class="profile-edit-form__label" for="profileFullName">
          ФИО
        </label>

        <BaseInput
          id="profileFullName"
          v-model="fullName"
          placeholder="Введите фамилию, имя и отчество"
          autocomplete="name"
        />
      </div>

      <div class="profile-edit-form__field">
        <label class="profile-edit-form__label" for="profileUsername">
          Ник
        </label>

        <BaseInput
          id="profileUsername"
          v-model="username"
          placeholder="Введите ник"
          autocomplete="username"
        />
      </div>

      <div class="profile-edit-form__field">
        <label class="profile-edit-form__label" for="profileEmail">
          Email
        </label>

        <BaseInput
          id="profileEmail"
          v-model="email"
          type="email"
          placeholder="Введите email"
          autocomplete="email"
        />
      </div>

      <div class="profile-edit-form__field">
        <label class="profile-edit-form__label" for="profilePhone">
          Телефон
        </label>

        <BaseInput
          id="profilePhone"
          v-model="phone"
          type="tel"
          placeholder="+7 900 000 00 00"
          autocomplete="tel"
        />
      </div>

      <div class="profile-edit-form__field profile-edit-form__field--wide">
        <label class="profile-edit-form__label" for="profileCity">
          Город
        </label>

        <BaseInput
          id="profileCity"
          v-model="city"
          placeholder="Введите город"
          autocomplete="address-level2"
        />
      </div>
    </div>

    <p
      v-if="errorMessage"
      class="profile-edit-form__error"
    >
      {{ errorMessage }}
    </p>

    <div class="profile-edit-form__actions">
      <BaseButton
        type="submit"
      >
        Сохранить изменения
      </BaseButton>

      <BaseButton
        type="button"
        variant="secondary"
        @click="emit('cancel')"
      >
        Отменить
      </BaseButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import {
  ref,
  watch,
} from 'vue'
import type { AuthUser } from '@/stores/authStore'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps<{
  user: AuthUser
}>()

const emit = defineEmits<{
  save: [user: AuthUser]
  cancel: []
}>()

const fullName = ref('')
const username = ref('')
const email = ref('')
const phone = ref('')
const city = ref('')
const errorMessage = ref('')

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

const fillForm = (user: AuthUser) => {
  fullName.value = user.fullName
  username.value = user.username
  email.value = user.email
  phone.value = user.phone
  city.value = user.city
  errorMessage.value = ''
}

const handleSubmit = () => {
  errorMessage.value = ''

  const preparedFullName = fullName.value.trim()
  const preparedUsername = username.value.trim()
  const preparedEmail = email.value.trim()
  const preparedPhone = phone.value.trim()
  const preparedCity = city.value.trim()

  if (
    !preparedFullName ||
    !preparedUsername ||
    !preparedEmail ||
    !preparedPhone ||
    !preparedCity
  ) {
    errorMessage.value = 'Заполните все поля профиля.'
    return
  }

  if (!isUsernameValid(preparedUsername)) {
    errorMessage.value = 'Ник должен содержать от 3 до 20 символов: латинские буквы, цифры или нижнее подчеркивание.'
    return
  }

  if (!isEmailValid(preparedEmail)) {
    errorMessage.value = 'Введите корректный email.'
    return
  }

  if (!isPhoneValid(preparedPhone)) {
    errorMessage.value = 'Введите корректный номер телефона в формате +7 900 000 00 00.'
    return
  }

  emit('save', {
    ...props.user,
    fullName: preparedFullName,
    username: preparedUsername,
    email: preparedEmail,
    phone: preparedPhone,
    city: preparedCity,
  })
}

watch(
  () => props.user,
  (user) => {
    fillForm(user)
  },
  {
    immediate: true,
  },
)

watch(phone, (newValue) => {
  const formattedPhone = formatPhone(newValue)

  if (newValue !== formattedPhone) {
    phone.value = formattedPhone
  }
})
</script>

<style scoped>
.profile-edit-form {
  display: grid;
  gap: 18px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.profile-edit-form__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.profile-edit-form__field {
  display: grid;
  gap: 8px;
}

.profile-edit-form__field--wide {
  grid-column: 1 / -1;
}

.profile-edit-form__label {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 800;
  line-height: 1.3;
}

.profile-edit-form__error {
  margin: 0;
  padding: 12px 14px;
  border: 1px solid rgba(220, 38, 38, 0.25);
  border-radius: var(--radius-sm);

  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.profile-edit-form__actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 680px) {
  .profile-edit-form__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .profile-edit-form {
    padding: 20px;
  }

  .profile-edit-form__actions {
    align-items: stretch;
    flex-direction: column;
  }

  .profile-edit-form__actions :deep(.base-button) {
    width: 100%;
  }
}
</style>