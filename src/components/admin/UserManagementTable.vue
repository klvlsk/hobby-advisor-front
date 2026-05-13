<template>
  <div class="user-management-table">
    <table class="user-management-table__table">
      <thead>
        <tr>
          <th>Пользователь</th>
          <th>Email</th>
          <th>Телефон</th>
          <th>Город</th>
          <th>Роль</th>
          <th>Регистрация</th>
          <th>Действия</th>
        </tr>
      </thead>

      <tbody>
        <UserManagementRow
          v-for="user in users"
          :key="user.id"
          :user="user"
          @delete-user="emit('delete-user', $event)"
          @block-user="emit('block-user', $event)"
        />
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import type { AdminUser } from '@/stores/adminStore'
import UserManagementRow from '@/components/admin/UserManagementRow.vue'

defineProps<{
  users: AdminUser[]
}>()

const emit = defineEmits<{
  'delete-user': [user: AdminUser]
  'block-user': [user: AdminUser]
}>()
</script>

<style scoped>
.user-management-table {
  width: 100%;
  overflow-x: auto;

  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.user-management-table__table {
  width: 100%;
  min-width: 960px;
  border-collapse: collapse;
}

.user-management-table th {
  padding: 14px 12px;
  border-bottom: 1px solid var(--color-border);

  background: rgba(108, 99, 255, 0.055);
  color: var(--color-text);

  font-size: 13px;
  font-weight: 900;
  line-height: 1.35;
  text-align: left;
}
</style>