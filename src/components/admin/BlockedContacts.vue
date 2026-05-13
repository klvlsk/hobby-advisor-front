<template>
  <section class="blocked-contacts">
    <div class="blocked-contacts__top">
      <div class="blocked-contacts__header">
        <p class="blocked-contacts__label">
          Блокировки
        </p>

        <h2 class="blocked-contacts__title">
          Заблокированные email и телефоны
        </h2>

        <p class="blocked-contacts__text">
          Здесь отображаются контактные данные, с которыми нельзя создать новый аккаунт.
        </p>
      </div>

      <span
        v-if="adminStore.blockedContacts.length > 0"
        class="blocked-contacts__counter"
      >
        Заблокировано: {{ adminStore.blockedContacts.length }}
      </span>
    </div>

    <BaseLoader
      v-if="adminStore.isLoading"
      text="Загружаем список блокировок..."
    />

    <p
      v-else-if="adminStore.errorMessage"
      class="blocked-contacts__message blocked-contacts__message--error"
    >
      {{ adminStore.errorMessage }}
    </p>

    <p
      v-if="adminStore.successMessage"
      class="blocked-contacts__message blocked-contacts__message--success"
    >
      {{ adminStore.successMessage }}
    </p>

    <div
      v-if="!adminStore.isLoading && adminStore.blockedContacts.length > 0"
      class="blocked-contacts__list"
    >
      <BlockedContactItem
        v-for="blockedContact in adminStore.blockedContacts"
        :key="blockedContact.id"
        :blocked-contact="blockedContact"
        @remove="handleRemoveBlockedContact"
      />
    </div>

    <div
      v-else-if="!adminStore.isLoading"
      class="blocked-contacts__empty"
    >
      <h3 class="blocked-contacts__empty-title">
        Список блокировок пуст
      </h3>

      <p class="blocked-contacts__empty-text">
        Заблокированные email и телефоны появятся здесь после блокировки контактов пользователя.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAdminStore } from '@/stores/adminStore'
import BaseLoader from '@/components/ui/BaseLoader.vue'
import BlockedContactItem from '@/components/admin/BlockedContactItem.vue'

const adminStore = useAdminStore()

const handleRemoveBlockedContact = (blockedContactId: number) => {
  const confirmed = window.confirm('Убрать контакт из списка блокировок?')

  if (!confirmed) {
    return
  }

  adminStore.removeBlockedContact(blockedContactId)
}

onMounted(() => {
  adminStore.loadDashboardStats()
})
</script>

<style scoped>
.blocked-contacts {
  display: grid;
  gap: 22px;
}

.blocked-contacts__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.blocked-contacts__header {
  display: grid;
  gap: 10px;
}

.blocked-contacts__label {
  width: fit-content;
  margin: 0;
  padding: 6px 10px;
  border-radius: 999px;

  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);

  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.blocked-contacts__title {
  margin: 0;

  color: var(--color-text);
  font-size: 30px;
  line-height: 1.2;
}

.blocked-contacts__text {
  max-width: 760px;
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.6;
}

.blocked-contacts__counter {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  min-height: 34px;
  padding: 8px 12px;
  border-radius: 999px;

  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);

  font-size: 14px;
  font-weight: 800;
  line-height: 1;
}

.blocked-contacts__message {
  margin: 0;
  padding: 12px 14px;
  border-radius: var(--radius-sm);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.blocked-contacts__message--success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.blocked-contacts__message--error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.blocked-contacts__list {
  display: grid;
  gap: 14px;
}

.blocked-contacts__empty {
  display: grid;
  gap: 12px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.blocked-contacts__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.blocked-contacts__empty-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

@media (max-width: 760px) {
  .blocked-contacts__top {
    display: grid;
  }

  .blocked-contacts__counter {
    width: fit-content;
  }
}

@media (max-width: 520px) {
  .blocked-contacts__title {
    font-size: 26px;
  }

  .blocked-contacts__empty {
    padding: 20px;
  }
}
</style>