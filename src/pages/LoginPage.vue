<template>
  <main class="login-page">
    <section class="login-page__container">
      <div class="login-page__info">
        <p class="login-page__label">Личный кабинет</p>
        <h1 class="login-page__title">Войдите в аккаунт Hobby Advisor</h1>
        <p class="login-page__text">
          В аккаунте будут храниться ваши анкеты, рекомендации и хобби, которые вы добавите к себе.
        </p>
        <ul class="login-page__list">
          <li>просматривайте историю прохождения анкет;</li>
          <li>возвращайтесь к персональным рекомендациям;</li>
          <li>пополняйте список своих хобби.</li>
        </ul>
      </div>
      <div class="login-page__card">
        <h2 class="login-page__card-title">Вход</h2>
        <LoginForm />
        <p class="login-page__register-text">
          Еще нет аккаунта?
          <RouterLink to="/register" class="login-page__register-link">
            Зарегистрироваться
          </RouterLink>
        </p>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import LoginForm from '@/components/auth/LoginForm.vue'
</script>

<style scoped>
.login-page {
  padding: 64px 0;
}

.login-page__container {
  width: min(100% - 32px, 1180px);
  margin: 0 auto;

  display: grid;
  grid-template-columns: minmax(0, 560px) minmax(360px, 420px);
  gap: 48px;
  align-items: start;
  justify-content: space-between;
}

.login-page__info {
  max-width: 620px;
}

.login-page__label {
  margin: 0 0 14px;

  color: var(--color-primary);
  font-size: 15px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.login-page__title {
  margin: 0 0 20px;

  color: var(--color-text);
  font-size: 42px;
  line-height: 1.15;
}

.login-page__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 18px;
  line-height: 1.7;
}

.login-page__list {
  display: grid;
  gap: 12px;

  margin: 28px 0 0;
  padding: 0;

  list-style: none;
}

.login-page__list li {
  position: relative;

  padding-left: 28px;

  color: var(--color-text);
  font-size: 16px;
  line-height: 1.5;
}

.login-page__list li::before {
  content: '';

  position: absolute;
  left: 0;
  top: 9px;

  width: 10px;
  height: 10px;

  border-radius: 50%;
  background: var(--color-primary);
}

.login-page__card {
  padding: 32px;

  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.login-page__card-title {
  margin: 0 0 24px;

  color: var(--color-text);
  font-size: 28px;
  line-height: 1.2;
  text-align: center;
}

.login-page__register-text {
  margin: 24px 0 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.5;
  text-align: center;
}

.login-page__register-link {
  margin-left: 6px;

  color: var(--color-primary);
  font-weight: 700;
  text-decoration: none;
}

.login-page__register-link:hover {
  text-decoration: underline;
}

@media (max-width: 900px) {
  .login-page {
    padding: 40px 0;
  }

  .login-page__container {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .login-page__info {
    max-width: none;
    text-align: center;
  }

  .login-page__title {
    font-size: 34px;
  }

  .login-page__list {
    max-width: 360px;
    margin-left: auto;
    margin-right: auto;

    text-align: left;
  }

  .login-page__card {
    max-width: 460px;
    width: 100%;
    margin: 0 auto;
  }
}

@media (max-width: 520px) {
  .login-page__title {
    font-size: 28px;
  }

  .login-page__text {
    font-size: 16px;
  }

  .login-page__card {
    padding: 24px 20px;
  }
}
</style>