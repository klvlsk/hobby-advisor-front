<template>
  <section class="admin-layout">
    <div class="admin-layout__header">
      <p class="admin-layout__label">
        Администрирование
      </p>

      <h1 class="admin-layout__title">
        Панель управления Hobby Advisor
      </h1>

      <p class="admin-layout__text">
        Управляйте модерацией публикаций, пользователями, обращениями,
        уведомлениями и списками заблокированных контактов.
      </p>
    </div>

    <div
      v-if="!authStore.currentUser"
      class="admin-layout__access"
    >
      <h2 class="admin-layout__access-title">
        Требуется вход
      </h2>

      <p class="admin-layout__access-text">
        Админ-панель доступна только после входа в аккаунт администратора.
      </p>

      <RouterLink
        to="/login"
        class="admin-layout__access-link"
      >
        Перейти ко входу
      </RouterLink>
    </div>

    <div
      v-else-if="authStore.currentUser.role !== 'admin'"
      class="admin-layout__access"
    >
      <h2 class="admin-layout__access-title">
        Нет доступа
      </h2>

      <p class="admin-layout__access-text">
        Этот раздел доступен только пользователям с ролью администратора.
      </p>

      <RouterLink
        to="/profile"
        class="admin-layout__access-link"
      >
        Вернуться в профиль
      </RouterLink>
    </div>

    <div
      v-else
      class="admin-layout__body"
    >
      <AdminSidebar />

      <div class="admin-layout__content">
        <section
          id="dashboard"
          class="admin-layout__section"
        >
          <AdminDashboard />
        </section>

        <section
          id="moderation"
          class="admin-layout__section"
        >
          <PostModerationList />
        </section>

        <section
          id="users"
          class="admin-layout__section"
        >
          <UserManagement />
        </section>

        <section
          id="blocked-contacts"
          class="admin-layout__section"
        >
          <BlockedContacts />
        </section>

        <section
          id="admin-notifications"
          class="admin-layout__section"
        >
          <AdminNotifications />
        </section>

        <section
          id="feedbacks"
          class="admin-layout__section"
        >
          <FeedbackModeration />
        </section>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useAdminStore } from '@/stores/adminStore'
import AdminSidebar from '@/components/admin/AdminSidebar.vue'
import AdminDashboard from '@/components/admin/AdminDashboard.vue'
import AdminNotifications from '@/components/admin/AdminNotifications.vue'
import PostModerationList from '@/components/admin/PostModerationList.vue'
import UserManagement from '@/components/admin/UserManagement.vue'
import BlockedContacts from '@/components/admin/BlockedContacts.vue'
import FeedbackModeration from '@/components/admin/FeedbackModeration.vue'

const authStore = useAuthStore()
const adminStore = useAdminStore()

onMounted(() => {
  authStore.loadCurrentUser()
  adminStore.loadDashboardStats()
})
</script>

<style scoped>
.admin-layout {
  display: grid;
  gap: 44px;
}

.admin-layout__header {
  max-width: 820px;
  margin: 0 auto;

  text-align: center;
}

.admin-layout__label {
  margin: 0 0 12px;

  color: var(--color-primary);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.admin-layout__title {
  margin: 0 0 18px;

  color: var(--color-text);
  font-size: 40px;
  line-height: 1.15;
}

.admin-layout__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.7;
}

.admin-layout__body {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  gap: 32px;
  align-items: start;
}

.admin-layout__content {
  display: grid;
  gap: 36px;
}

.admin-layout__section {
  scroll-margin-top: 96px;

  display: grid;
  gap: 24px;

  padding: 30px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: rgba(108, 99, 255, 0.035);
}

.admin-layout__section::before {
  content: '';

  display: block;

  width: 64px;
  height: 4px;
  border-radius: 999px;
  background: var(--color-primary);
}

.admin-layout__section-header {
  display: grid;
  gap: 10px;
}

.admin-layout__section-label {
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

.admin-layout__section-title {
  margin: 0;

  color: var(--color-text);
  font-size: 30px;
  line-height: 1.2;
}

.admin-layout__section-text {
  max-width: 720px;
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.6;
}

.admin-layout__empty,
.admin-layout__access {
  display: grid;
  justify-items: start;
  gap: 12px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.admin-layout__access {
  max-width: 680px;
  margin: 0 auto;
}

.admin-layout__empty-title,
.admin-layout__access-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.admin-layout__empty-text,
.admin-layout__access-text {
  max-width: 680px;
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.admin-layout__access-link {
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
}

@media (max-width: 900px) {
  .admin-layout__body {
    grid-template-columns: 1fr;
  }

  .admin-layout__title {
    font-size: 34px;
  }

  .admin-layout__text {
    font-size: 16px;
  }
}

@media (max-width: 560px) {
  .admin-layout {
    gap: 30px;
  }

  .admin-layout__title {
    font-size: 28px;
  }

  .admin-layout__section {
    gap: 20px;

    padding: 22px;
  }

  .admin-layout__section::before {
    width: 52px;
  }

  .admin-layout__section-title {
    font-size: 26px;
  }

  .admin-layout__empty,
  .admin-layout__access {
    padding: 20px;
  }

  .admin-layout__access-link {
    width: 100%;
  }
}
</style>