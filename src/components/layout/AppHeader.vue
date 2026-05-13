<template>
  <header class="app-header">
    <div class="app-header__container">
      <RouterLink to="/" class="app-header__logo">
        Hobby Advisor
      </RouterLink>

      <nav class="app-header__nav">
        <RouterLink to="/questionnaire">
          Анкета
        </RouterLink>

        <RouterLink to="/recommendations">
          Рекомендации
        </RouterLink>

        <RouterLink to="/social">
          Сообщество
        </RouterLink>

        <RouterLink to="/about">
          О проекте
        </RouterLink>
      </nav>

      <div class="app-header__profile">
        <ProfileDropdown v-if="authStore.isAuthenticated" />

        <RouterLink
          v-else
          to="/login"
          class="app-header__auth-link"
        >
          Вход / Регистрация
        </RouterLink>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import ProfileDropdown from '@/components/layout/ProfileDropdown.vue'

const authStore = useAuthStore()

onMounted(() => {
  authStore.loadCurrentUser()
})
</script>

<style scoped>
.app-header {
  position: sticky;
  z-index: 15;
  top: 0;

  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.app-header__container {
  width: min(100% - 32px, var(--container-width));
  min-height: 72px;
  margin: 0 auto;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.app-header__logo {
  flex-shrink: 0;

  color: var(--color-primary);
  font-size: 22px;
  font-weight: 800;
  line-height: 1;
  text-decoration: none;
}

.app-header__nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;

  flex: 1;
}

.app-header__nav a {
  color: var(--color-muted);
  font-weight: 600;
  line-height: 1;
  text-decoration: none;

  transition: color 0.2s ease;
}

.app-header__nav a:hover,
.app-header__nav a.router-link-active {
  color: var(--color-primary);
}

.app-header__profile {
  display: flex;
  align-items: center;
  justify-content: flex-end;

  min-width: 150px;
}

.app-header__auth-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 42px;
  padding: 10px 16px;
  border-radius: var(--radius-sm);

  background: var(--color-primary);
  color: #ffffff;

  font-weight: 700;
  line-height: 1;
  text-decoration: none;

  transition:
    background-color 0.2s ease,
    opacity 0.2s ease;
}

.app-header__auth-link:hover {
  background: var(--color-primary-dark);
}

@media (max-width: 900px) {
  .app-header__container {
    min-height: auto;
    padding: 16px 0;

    flex-wrap: wrap;
    justify-content: center;
  }

  .app-header__logo {
    width: 100%;

    text-align: center;
  }

  .app-header__nav {
    order: 3;

    width: 100%;
    flex-wrap: wrap;
    gap: 14px 18px;
  }

  .app-header__profile {
    min-width: auto;
  }
}

@media (max-width: 520px) {
  .app-header__container {
    width: min(100% - 24px, var(--container-width));
    gap: 16px;
  }

  .app-header__nav {
    gap: 12px;
  }

  .app-header__nav a {
    font-size: 14px;
  }

  .app-header__auth-link {
    min-height: 38px;
    padding: 9px 12px;

    font-size: 14px;
  }
}
</style>