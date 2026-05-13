<template>
  <section class="admin-dashboard">
    <div class="admin-dashboard__header">
      <p class="admin-dashboard__label">
        Главная админки
      </p>

      <h2 class="admin-dashboard__title">
        Сводка по сайту
      </h2>

      <p class="admin-dashboard__text">
        Здесь отображаются основные показатели: пользователи, посты на модерации,
        обращения, уведомления и заблокированные контакты.
      </p>
    </div>

    <BaseLoader
      v-if="adminStore.isLoading"
      text="Загружаем данные админ-панели..."
    />

    <p
      v-else-if="adminStore.errorMessage"
      class="admin-dashboard__error"
    >
      {{ adminStore.errorMessage }}
    </p>

    <div
      v-else
      class="admin-dashboard__grid"
    >
      <article class="admin-dashboard__card">
        <span class="admin-dashboard__card-value">
          {{ adminStore.stats.usersCount }}
        </span>

        <h3 class="admin-dashboard__card-title">
          Пользователи
        </h3>

        <p class="admin-dashboard__card-text">
          Зарегистрированные аккаунты сайта.
        </p>
      </article>

      <article class="admin-dashboard__card admin-dashboard__card--warning">
        <span class="admin-dashboard__card-value">
          {{ adminStore.stats.pendingPostsCount }}
        </span>

        <h3 class="admin-dashboard__card-title">
          Посты на модерации
        </h3>

        <p class="admin-dashboard__card-text">
          Публикации, которые ожидают решения администратора.
        </p>
      </article>

      <article class="admin-dashboard__card">
        <span class="admin-dashboard__card-value">
          {{ adminStore.stats.approvedPostsCount }}
        </span>

        <h3 class="admin-dashboard__card-title">
          Одобренные посты
        </h3>

        <p class="admin-dashboard__card-text">
          Публикации, доступные на социальной странице.
        </p>
      </article>

      <article class="admin-dashboard__card admin-dashboard__card--danger">
        <span class="admin-dashboard__card-value">
          {{ adminStore.stats.rejectedPostsCount }}
        </span>

        <h3 class="admin-dashboard__card-title">
          Отклоненные посты
        </h3>

        <p class="admin-dashboard__card-text">
          Публикации, которые не прошли модерацию.
        </p>
      </article>

      <article class="admin-dashboard__card">
        <span class="admin-dashboard__card-value">
          {{ adminStore.stats.feedbacksCount }}
        </span>

        <h3 class="admin-dashboard__card-title">
          Обращения
        </h3>

        <p class="admin-dashboard__card-text">
          Все сообщения обратной связи от пользователей.
        </p>
      </article>

      <article class="admin-dashboard__card admin-dashboard__card--warning">
        <span class="admin-dashboard__card-value">
          {{ adminStore.stats.newFeedbacksCount }}
        </span>

        <h3 class="admin-dashboard__card-title">
          Новые обращения
        </h3>

        <p class="admin-dashboard__card-text">
          Обращения, которые еще не обработаны.
        </p>
      </article>

      <article class="admin-dashboard__card">
        <span class="admin-dashboard__card-value">
          {{ adminStore.stats.blockedContactsCount }}
        </span>

        <h3 class="admin-dashboard__card-title">
          Блокировки
        </h3>

        <p class="admin-dashboard__card-text">
          Заблокированные email и телефоны.
        </p>
      </article>

      <article class="admin-dashboard__card">
        <span class="admin-dashboard__card-value">
          {{ adminStore.stats.adminNotificationsCount }}
        </span>

        <h3 class="admin-dashboard__card-title">
          Уведомления админа
        </h3>

        <p class="admin-dashboard__card-text">
          Новые события, требующие внимания администратора.
        </p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAdminStore } from '@/stores/adminStore'
import BaseLoader from '@/components/ui/BaseLoader.vue'

const adminStore = useAdminStore()

onMounted(() => {
  adminStore.loadDashboardStats()
})
</script>

<style scoped>
.admin-dashboard {
  display: grid;
  gap: 24px;
}

.admin-dashboard__header {
  display: grid;
  gap: 10px;
}

.admin-dashboard__label {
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

.admin-dashboard__title {
  margin: 0;

  color: var(--color-text);
  font-size: 30px;
  line-height: 1.2;
}

.admin-dashboard__text {
  max-width: 720px;
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.6;
}

.admin-dashboard__error {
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

.admin-dashboard__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.admin-dashboard__card {
  display: grid;
  gap: 10px;

  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.admin-dashboard__card--warning {
  border-color: rgba(245, 158, 11, 0.28);
  background: rgba(245, 158, 11, 0.055);
}

.admin-dashboard__card--danger {
  border-color: rgba(220, 38, 38, 0.22);
  background: rgba(220, 38, 38, 0.045);
}

.admin-dashboard__card-value {
  color: var(--color-primary);
  font-size: 34px;
  font-weight: 900;
  line-height: 1;
}

.admin-dashboard__card-title {
  margin: 0;

  color: var(--color-text);
  font-size: 18px;
  line-height: 1.25;
}

.admin-dashboard__card-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.5;
}

@media (max-width: 1100px) {
  .admin-dashboard__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .admin-dashboard__grid {
    grid-template-columns: 1fr;
  }

  .admin-dashboard__title {
    font-size: 26px;
  }
}
</style>