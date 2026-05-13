<template>
  <aside class="admin-sidebar">
    <div class="admin-sidebar__card">
      <p class="admin-sidebar__label">
        Админ-панель
      </p>

      <nav class="admin-sidebar__nav">
        <a
          v-for="item in menuItems"
          :key="item.href"
          :href="item.href"
          class="admin-sidebar__link"
        >
          <span>
            {{ item.label }}
          </span>

          <span
            v-if="item.badge > 0"
            class="admin-sidebar__badge"
          >
            {{ item.badge }}
          </span>
        </a>
      </nav>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAdminStore } from '@/stores/adminStore'

const adminStore = useAdminStore()

const menuItems = computed(() => {
  return [
    {
      label: 'Главная админки',
      href: '#dashboard',
      badge: 0,
    },
    {
      label: 'Модерация постов',
      href: '#moderation',
      badge: adminStore.stats.pendingPostsCount,
    },
    {
      label: 'Управление пользователями',
      href: '#users',
      badge: 0,
    },
    {
      label: 'Заблокированные контакты',
      href: '#blocked-contacts',
      badge: 0,
    },
    {
      label: 'Уведомления админа',
      href: '#admin-notifications',
      badge: adminStore.stats.adminNotificationsCount,
    },
    {
      label: 'Обратная связь',
      href: '#feedbacks',
      badge: adminStore.stats.newFeedbacksCount,
    },
  ]
})
</script>

<style scoped>
.admin-sidebar {
  position: sticky;
  top: 96px;
}

.admin-sidebar__card {
  display: grid;
  gap: 16px;

  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.admin-sidebar__label {
  margin: 0;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--color-border);

  color: var(--color-text);
  font-size: 17px;
  font-weight: 800;
  line-height: 1.3;
}

.admin-sidebar__nav {
  display: grid;
  gap: 6px;
}

.admin-sidebar__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;

  min-height: 40px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);

  color: var(--color-muted);

  font-size: 15px;
  font-weight: 700;
  line-height: 1.35;
  text-decoration: none;

  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.admin-sidebar__link:hover {
  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);
}

.admin-sidebar__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;

  background: var(--color-danger);
  color: #ffffff;

  font-size: 12px;
  font-weight: 900;
  line-height: 1;
}

@media (max-width: 900px) {
  .admin-sidebar {
    position: static;
  }

  .admin-sidebar__nav {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .admin-sidebar__nav {
    grid-template-columns: 1fr;
  }
}
</style>