<template>
  <section class="admin-notifications">
    <div class="admin-notifications__top">
      <div class="admin-notifications__header">
        <p class="admin-notifications__label">
          Уведомления админа
        </p>

        <h2 class="admin-notifications__title">
          События для администратора
        </h2>

        <p class="admin-notifications__text">
          Здесь отображаются новые посты на модерацию, обращения пользователей, жалобы и системные уведомления.
        </p>
      </div>

      <div class="admin-notifications__actions">
        <span
          v-if="adminStore.adminNotifications.length > 0"
          class="admin-notifications__counter"
        >
          Новых: {{ adminStore.newAdminNotificationsCount }}
        </span>

        <BaseButton
          v-if="adminStore.newAdminNotificationsCount > 0"
          type="button"
          variant="secondary"
          @click="adminStore.markAllAdminNotificationsAsRead()"
        >
          Прочитать все
        </BaseButton>
      </div>
    </div>

    <BaseLoader
      v-if="adminStore.isLoading"
      text="Загружаем уведомления админа..."
    />

    <p
      v-else-if="adminStore.errorMessage"
      class="admin-notifications__message admin-notifications__message--error"
    >
      {{ adminStore.errorMessage }}
    </p>

    <p
      v-if="adminStore.successMessage"
      class="admin-notifications__message admin-notifications__message--success"
    >
      {{ adminStore.successMessage }}
    </p>

    <div
      v-if="!adminStore.isLoading && adminStore.adminNotifications.length > 0"
      class="admin-notifications__list"
    >
      <AdminNotificationItem
        v-for="notification in adminStore.sortedAdminNotifications"
        :key="notification.id"
        :notification="notification"
        @mark-read="adminStore.markAdminNotificationAsRead"
      />
    </div>

    <div
      v-else-if="!adminStore.isLoading"
      class="admin-notifications__empty"
    >
      <h3 class="admin-notifications__empty-title">
        Уведомлений нет
      </h3>

      <p class="admin-notifications__empty-text">
        Новые события для администратора появятся в этом разделе.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAdminStore } from '@/stores/adminStore'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseLoader from '@/components/ui/BaseLoader.vue'
import AdminNotificationItem from '@/components/admin/AdminNotificationItem.vue'

const adminStore = useAdminStore()

onMounted(() => {
  adminStore.loadAdminNotifications()
})
</script>

<style scoped>
.admin-notifications {
  display: grid;
  gap: 22px;
}

.admin-notifications__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.admin-notifications__header {
  display: grid;
  gap: 10px;
}

.admin-notifications__label {
  width: fit-content;
  margin: 0;
  padding: 6px 10px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.admin-notifications__title {
  margin: 0;

  color: var(--color-text);
  font-size: 30px;
  line-height: 1.2;
}

.admin-notifications__text {
  max-width: 720px;
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.6;
}

.admin-notifications__actions {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
}

.admin-notifications__counter {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 34px;
  padding: 8px 12px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 14px;
  font-weight: 800;
  line-height: 1;
}

.admin-notifications__message {
  margin: 0;
  padding: 12px 14px;
  border-radius: var(--radius-sm);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.admin-notifications__message--success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.admin-notifications__message--error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.admin-notifications__list {
  display: grid;
  gap: 16px;
}

.admin-notifications__empty {
  display: grid;
  gap: 12px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.admin-notifications__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.admin-notifications__empty-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

@media (max-width: 760px) {
  .admin-notifications__top {
    display: grid;
  }

  .admin-notifications__actions {
    justify-content: flex-start;
  }
}

@media (max-width: 520px) {
  .admin-notifications__title {
    font-size: 26px;
  }

  .admin-notifications__empty {
    padding: 20px;
  }

  .admin-notifications__actions,
  .admin-notifications__actions :deep(.base-button) {
    width: 100%;
  }
}
</style>