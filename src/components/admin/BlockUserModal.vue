<template>
  <Teleport to="body">
    <div
      v-if="isOpen && user"
      class="block-user-modal"
      @click="emit('close')"
    >
      <div
        class="block-user-modal__dialog"
        @click.stop
      >
        <div class="block-user-modal__header">
          <div>
            <p class="block-user-modal__label">
              Блокировка контактов
            </p>

            <h2 class="block-user-modal__title">
              {{ user.fullName }}
            </h2>
          </div>

          <button
            class="block-user-modal__close"
            type="button"
            aria-label="Закрыть окно"
            @click="emit('close')"
          >
            ×
          </button>
        </div>

        <form
          class="block-user-modal__form"
          @submit.prevent="handleSubmit"
        >
          <p class="block-user-modal__text">
            Выберите, какие контактные данные пользователя нужно добавить в список блокировок.
          </p>

          <div class="block-user-modal__checks">
            <label class="block-user-modal__check">
              <input
                v-model="blockEmail"
                type="checkbox"
              >

              <span>
                Заблокировать email: {{ user.email }}
              </span>
            </label>

            <label class="block-user-modal__check">
              <input
                v-model="blockPhone"
                type="checkbox"
              >

              <span>
                Заблокировать телефон: {{ user.phone }}
              </span>
            </label>
          </div>

          <div class="block-user-modal__field">
            <label
              class="block-user-modal__field-label"
              for="blockReason"
            >
              Причина блокировки
            </label>

            <textarea
              id="blockReason"
              v-model="reason"
              class="block-user-modal__textarea"
              placeholder="Например: нарушение правил сообщества"
              rows="4"
            />
          </div>

          <p
            v-if="errorMessage"
            class="block-user-modal__error"
          >
            {{ errorMessage }}
          </p>

          <div class="block-user-modal__actions">
            <BaseButton type="submit">
              Заблокировать
            </BaseButton>

            <BaseButton
              type="button"
              variant="secondary"
              @click="emit('close')"
            >
              Отменить
            </BaseButton>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import {
  ref,
  watch,
} from 'vue'
import type { AdminUser } from '@/stores/adminStore'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps<{
  isOpen: boolean
  user: AdminUser | null
}>()

const emit = defineEmits<{
  close: []
  submit: [
    payload: {
      user: AdminUser
      blockEmail: boolean
      blockPhone: boolean
      reason: string
    },
  ]
}>()

const blockEmail = ref(true)
const blockPhone = ref(false)
const reason = ref('')
const errorMessage = ref('')

const resetForm = () => {
  blockEmail.value = true
  blockPhone.value = false
  reason.value = ''
  errorMessage.value = ''
}

const handleSubmit = () => {
  errorMessage.value = ''

  if (!props.user) {
    return
  }

  if (!blockEmail.value && !blockPhone.value) {
    errorMessage.value = 'Выберите email или телефон для блокировки.'
    return
  }

  if (!reason.value.trim()) {
    errorMessage.value = 'Укажите причину блокировки.'
    return
  }

  emit('submit', {
    user: props.user,
    blockEmail: blockEmail.value,
    blockPhone: blockPhone.value,
    reason: reason.value,
  })
}

watch(
  () => props.isOpen,
  () => {
    resetForm()
  },
)
</script>

<style scoped>
.block-user-modal {
  position: fixed;
  z-index: 1000;
  inset: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 24px;
  background: rgba(15, 23, 42, 0.52);
}

.block-user-modal__dialog {
  width: min(100%, 620px);
  max-height: calc(100vh - 48px);
  overflow-y: auto;

  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: 0 24px 80px rgba(15, 23, 42, 0.25);
}

.block-user-modal__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;

  padding: 24px;
  border-bottom: 1px solid var(--color-border);
}

.block-user-modal__label {
  margin: 0 0 8px;

  color: var(--color-danger);
  font-size: 13px;
  font-weight: 800;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.block-user-modal__title {
  margin: 0;

  color: var(--color-text);
  font-size: 26px;
  line-height: 1.2;
}

.block-user-modal__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 38px;
  height: 38px;
  border: none;
  border-radius: 50%;
  background: var(--color-background);
  color: var(--color-muted);

  font: inherit;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
}

.block-user-modal__form {
  display: grid;
  gap: 18px;

  padding: 24px;
}

.block-user-modal__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.block-user-modal__checks {
  display: grid;
  gap: 10px;
}

.block-user-modal__check {
  display: flex;
  align-items: flex-start;
  gap: 10px;

  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-background);

  color: var(--color-text);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.45;
  cursor: pointer;
}

.block-user-modal__check input {
  margin-top: 2px;
}

.block-user-modal__field {
  display: grid;
  gap: 8px;
}

.block-user-modal__field-label {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 800;
  line-height: 1.3;
}

.block-user-modal__textarea {
  width: 100%;
  min-height: 104px;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-background);
  color: var(--color-text);

  font: inherit;
  font-size: 15px;
  line-height: 1.4;

  resize: vertical;
}

.block-user-modal__textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  background: var(--color-surface);
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.14);
}

.block-user-modal__error {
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

.block-user-modal__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 520px) {
  .block-user-modal {
    padding: 16px;
  }

  .block-user-modal__header,
  .block-user-modal__form {
    padding: 20px;
  }

  .block-user-modal__actions,
  .block-user-modal__actions :deep(.base-button) {
    width: 100%;
  }
}
</style>