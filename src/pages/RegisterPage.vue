<template>
  <main class="register-page">
    <section class="register-page__container">
      <div class="register-page__info">
        <p class="register-page__label">Новый аккаунт</p>

        <h1 class="register-page__title">
          Создайте аккаунт Hobby Advisor
        </h1>

        <p class="register-page__text">
          Зарегистрируйтесь, чтобы сохранять результаты анкет, получать персональные рекомендации
          и возвращаться к выбранным хобби в личном кабинете.
        </p>

        <ul class="register-page__list">
          <li>создайте уникальный ник для профиля;</li>
          <li>сохраняйте историю прохождения анкет;</li>
          <li>добавляйте понравившиеся хобби к себе;</li>
          <li>получайте доступ к будущим социальным функциям сайта.</li>
        </ul>
      </div>

      <div class="register-page__card">
        <h2 class="register-page__card-title">
          Регистрация
        </h2>

        <RegisterForm />

        <p class="register-page__login-text">
          Уже есть аккаунт?
          <RouterLink to="/login" class="register-page__login-link">
            Войти
          </RouterLink>
        </p>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import RegisterForm from '@/components/auth/RegisterForm.vue'
</script>

<style scoped>
.register-page {
  padding: 64px 0;
}

.register-page__container {
  width: min(100% - 32px, var(--container-width));
  margin: 0 auto;

  display: grid;
  grid-template-columns: minmax(0, 520px) minmax(420px, 500px);
  gap: 48px;
  align-items: start;
  justify-content: space-between;
}

.register-page__info {
  max-width: 620px;
}

.register-page__label {
  margin: 0 0 14px;

  color: var(--color-primary);
  font-size: 15px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.register-page__title {
  margin: 0 0 20px;

  color: var(--color-text);
  font-size: 42px;
  line-height: 1.15;
}

.register-page__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 18px;
  line-height: 1.7;
}

.register-page__list {
  display: grid;
  gap: 12px;

  margin: 28px 0 0;
  padding: 0;

  list-style: none;
}

.register-page__list li {
  position: relative;

  padding-left: 28px;

  color: var(--color-text);
  font-size: 16px;
  line-height: 1.5;
}

.register-page__list li::before {
  content: '';

  position: absolute;
  left: 0;
  top: 9px;

  width: 10px;
  height: 10px;

  border-radius: 50%;
  background: var(--color-primary);
}

.register-page__card {
  padding: 32px;

  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.register-page__card-title {
  margin: 0 0 24px;

  color: var(--color-text);
  font-size: 28px;
  line-height: 1.2;
  text-align: center;
}

.register-page__login-text {
  margin: 24px 0 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.5;
  text-align: center;
}

.register-page__login-link {
  margin-left: 6px;

  color: var(--color-primary);
  font-weight: 700;
  text-decoration: none;
}

.register-page__login-link:hover {
  text-decoration: underline;
}

@media (max-width: 980px) {
  .register-page {
    padding: 40px 0;
  }

  .register-page__container {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .register-page__info {
    max-width: none;
    text-align: center;
  }

  .register-page__title {
    font-size: 34px;
  }

  .register-page__list {
    max-width: 430px;
    margin-left: auto;
    margin-right: auto;

    text-align: left;
  }

  .register-page__card {
    max-width: 520px;
    width: 100%;
    margin: 0 auto;
  }
}

@media (max-width: 520px) {
  .register-page__title {
    font-size: 28px;
  }

  .register-page__text {
    font-size: 16px;
  }

  .register-page__card {
    padding: 24px 20px;
  }
}
</style>