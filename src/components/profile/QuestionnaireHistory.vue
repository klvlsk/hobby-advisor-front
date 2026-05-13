<template>
  <section class="questionnaire-history">
    <div class="questionnaire-history__top">
      <ProfileSectionTitle
        label="История анкет"
        title="Прохождения анкеты"
        text="В этом разделе отображаются все прохождения анкеты, сохраненные ответы и полученные рекомендации."
      />

      <BaseButton
        v-if="profileStore.hasQuestionnaireHistory"
        type="button"
        variant="secondary"
        @click="handleClearHistory"
      >
        Очистить историю
      </BaseButton>
    </div>

    <p
      v-if="profileStore.successMessage"
      class="questionnaire-history__message questionnaire-history__message--success"
    >
      {{ profileStore.successMessage }}
    </p>

    <p
      v-if="profileStore.errorMessage"
      class="questionnaire-history__message questionnaire-history__message--error"
    >
      {{ profileStore.errorMessage }}
    </p>

    <div
      v-if="profileStore.hasQuestionnaireHistory"
      class="questionnaire-history__list"
    >
      <QuestionnaireHistoryItem
        v-for="historyItem in profileStore.sortedQuestionnaireHistory"
        :key="historyItem.id"
        :history-item="historyItem"
        @open-details="profileStore.openAnswersModal"
      />
    </div>

    <div
      v-else-if="authStore.currentUser"
      class="questionnaire-history__empty"
    >
      <h3 class="questionnaire-history__empty-title">
        История пока пуста
      </h3>

      <p class="questionnaire-history__empty-text">
        После прохождения анкеты здесь появятся записи с датой, ответами и полученными рекомендациями.
      </p>

      <RouterLink
        to="/questionnaire"
        class="questionnaire-history__empty-link"
      >
        Пройти анкету
      </RouterLink>
    </div>

    <div
      v-else
      class="questionnaire-history__empty"
    >
      <h3 class="questionnaire-history__empty-title">
        Войдите в аккаунт
      </h3>

      <p class="questionnaire-history__empty-text">
        После входа в личном кабинете будет отображаться история прохождения анкет.
      </p>

      <RouterLink
        to="/login"
        class="questionnaire-history__empty-link"
      >
        Перейти ко входу
      </RouterLink>
    </div>

    <QuestionnaireAnswersModal
      :is-open="profileStore.isAnswersModalOpen"
      :history-item="profileStore.selectedHistoryItem"
      @close="profileStore.closeAnswersModal"
    />
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useProfileStore } from '@/stores/profileStore'
import BaseButton from '@/components/ui/BaseButton.vue'
import ProfileSectionTitle from '@/components/profile/ProfileSectionTitle.vue'
import QuestionnaireHistoryItem from '@/components/profile/QuestionnaireHistoryItem.vue'
import QuestionnaireAnswersModal from '@/components/profile/QuestionnaireAnswersModal.vue'

const authStore = useAuthStore()
const profileStore = useProfileStore()

const getCurrentUserId = () => {
  return authStore.currentUser?.id || null
}

const handleClearHistory = () => {
  const confirmed = window.confirm('Очистить всю историю прохождения анкет?')

  if (!confirmed) {
    return
  }

  profileStore.clearQuestionnaireHistory(getCurrentUserId())
}

onMounted(() => {
  authStore.loadCurrentUser()
  profileStore.loadQuestionnaireHistory(getCurrentUserId())
})
</script>

<style scoped>
.questionnaire-history {
  display: grid;
  gap: 22px;
}

.questionnaire-history__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.questionnaire-history__message {
  margin: 0;
  padding: 12px 14px;
  border-radius: var(--radius-sm);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.questionnaire-history__message--success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.questionnaire-history__message--error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.questionnaire-history__list {
  display: grid;
  gap: 16px;
}

.questionnaire-history__empty {
  display: grid;
  justify-items: start;
  gap: 12px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.questionnaire-history__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.questionnaire-history__empty-text {
  max-width: 680px;
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.questionnaire-history__empty-link {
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

  transition:
    background-color 0.2s ease,
    opacity 0.2s ease;
}

.questionnaire-history__empty-link:hover {
  background: var(--color-primary-dark);
}

@media (max-width: 760px) {
  .questionnaire-history__top {
    display: grid;
  }

  .questionnaire-history__top :deep(.base-button) {
    width: fit-content;
  }
}

@media (max-width: 520px) {
  .questionnaire-history__empty {
    padding: 20px;
  }

  .questionnaire-history__top :deep(.base-button),
  .questionnaire-history__empty-link {
    width: 100%;
  }
}
</style>