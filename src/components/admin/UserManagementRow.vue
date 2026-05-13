<template>
  <tr class="user-management-row">
    <td>
      <div class="user-management-row__user">
        <div class="user-management-row__avatar">
          {{ userInitials }}
        </div>

        <div>
          <p class="user-management-row__name">
            {{ user.fullName }}
          </p>

          <p class="user-management-row__username">
            @{{ user.username }}
          </p>
        </div>
      </div>
    </td>

    <td>{{ user.email }}</td>

    <td>{{ user.phone }}</td>

    <td>{{ user.city }}</td>

    <td>
      <span class="user-management-row__role">
        {{ roleText }}
      </span>
    </td>

    <td>{{ formattedDate }}</td>

    <td>
      <div class="user-management-row__actions">
        <button
          class="user-management-row__button"
          type="button"
          @click="emit('block-user', user)"
        >
          Заблокировать
        </button>

        <button
          class="user-management-row__button user-management-row__button--danger"
          type="button"
          @click="emit('delete-user', user)"
        >
          Удалить
        </button>
      </div>
    </td>
  </tr>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { AdminUser } from '@/stores/adminStore'

const props = defineProps<{
  user: AdminUser
}>()

const emit = defineEmits<{
  'delete-user': [user: AdminUser]
  'block-user': [user: AdminUser]
}>()

const userInitials = computed(() => {
  return props.user.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => {
      return part[0]?.toUpperCase()
    })
    .join('')
})

const roleText = computed(() => {
  if (props.user.role === 'admin') {
    return 'Админ'
  }

  return 'Пользователь'
})

const formattedDate = computed(() => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(props.user.createdAt))
})
</script>

<style scoped>
.user-management-row td {
  padding: 14px 12px;
  border-bottom: 1px solid var(--color-border);

  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.45;
  vertical-align: middle;
}

.user-management-row__user {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-management-row__avatar {
  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  width: 38px;
  height: 38px;
  border-radius: 50%;

  background: var(--color-primary);
  color: #ffffff;

  font-size: 13px;
  font-weight: 900;
  line-height: 1;
}

.user-management-row__name,
.user-management-row__username {
  margin: 0;
}

.user-management-row__name {
  color: var(--color-text);
  font-size: 14px;
  font-weight: 800;
  line-height: 1.3;
}

.user-management-row__username {
  color: var(--color-primary);
  font-size: 13px;
  font-weight: 800;
  line-height: 1.3;
}

.user-management-row__role {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 26px;
  padding: 6px 8px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
}

.user-management-row__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.user-management-row__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 32px;
  padding: 7px 10px;
  border: none;
  border-radius: var(--radius-sm);
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font: inherit;
  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;
}

.user-management-row__button--danger {
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.user-management-row__button:hover {
  opacity: 0.85;
}
</style>