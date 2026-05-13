<template>
  <section class="user-management">
    <div class="user-management__top">
      <div class="user-management__header">
        <p class="user-management__label">
          Пользователи
        </p>

        <h2 class="user-management__title">
          Управление пользователями
        </h2>

        <p class="user-management__text">
          Здесь отображаются зарегистрированные пользователи. Администратор может удалить аккаунт
          или открыть окно блокировки контактных данных пользователя.
        </p>
      </div>

      <span
        v-if="adminStore.users.length > 0"
        class="user-management__counter"
      >
        Пользователей: {{ adminStore.users.length }}
      </span>
    </div>

    <BaseLoader
      v-if="adminStore.isLoading"
      text="Загружаем пользователей..."
    />

    <p
      v-else-if="adminStore.errorMessage"
      class="user-management__message user-management__message--error"
    >
      {{ adminStore.errorMessage }}
    </p>

    <p
      v-if="adminStore.successMessage"
      class="user-management__message user-management__message--success"
    >
      {{ adminStore.successMessage }}
    </p>

    <UserManagementTable
      v-if="!adminStore.isLoading && adminStore.users.length > 0"
      :users="adminStore.users"
      @delete-user="handleDeleteUser"
      @block-user="adminStore.openBlockUserModal"
    />

    <div
      v-else-if="!adminStore.isLoading"
      class="user-management__empty"
    >
      <h3 class="user-management__empty-title">
        Пользователей пока нет
      </h3>

      <p class="user-management__empty-text">
        Зарегистрированные аккаунты появятся в этом разделе.
      </p>
    </div>

    <BlockUserModal
      :is-open="adminStore.isBlockUserModalOpen"
      :user="adminStore.selectedUser"
      @close="adminStore.closeBlockUserModal"
      @submit="adminStore.blockUserContacts"
    />
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import {
  useAdminStore,
  type AdminUser,
} from '@/stores/adminStore'
import BaseLoader from '@/components/ui/BaseLoader.vue'
import UserManagementTable from '@/components/admin/UserManagementTable.vue'
import BlockUserModal from '@/components/admin/BlockUserModal.vue'

const adminStore = useAdminStore()

const handleDeleteUser = (user: AdminUser) => {
  const confirmed = window.confirm(`Удалить пользователя @${user.username}?`)

  if (!confirmed) {
    return
  }

  adminStore.deleteUser(user.id)
}

onMounted(() => {
  adminStore.loadUsers()
})
</script>

<style scoped>
.user-management {
  display: grid;
  gap: 22px;
}

.user-management__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.user-management__header {
  display: grid;
  gap: 10px;
}

.user-management__label {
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

.user-management__title {
  margin: 0;

  color: var(--color-text);
  font-size: 30px;
  line-height: 1.2;
}

.user-management__text {
  max-width: 760px;
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.6;
}

.user-management__counter {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  min-height: 34px;
  padding: 8px 12px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 14px;
  font-weight: 800;
  line-height: 1;
}

.user-management__message {
  margin: 0;
  padding: 12px 14px;
  border-radius: var(--radius-sm);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.user-management__message--success {
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: rgba(22, 163, 74, 0.08);
  color: var(--color-success);
}

.user-management__message--error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.user-management__empty {
  display: grid;
  gap: 12px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.user-management__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.user-management__empty-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

@media (max-width: 760px) {
  .user-management__top {
    display: grid;
  }

  .user-management__counter {
    width: fit-content;
  }
}

@media (max-width: 520px) {
  .user-management__title {
    font-size: 26px;
  }

  .user-management__empty {
    padding: 20px;
  }
}
</style>