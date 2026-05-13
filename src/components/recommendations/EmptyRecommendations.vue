<template>
  <section class="empty-recommendations">
    <div class="empty-recommendations__icon">
      ?
    </div>

    <h2 class="empty-recommendations__title">
      Рекомендаций пока нет
    </h2>

    <p class="empty-recommendations__text">
      Пройдите анкету, чтобы Hobby Advisor подобрал для вас подходящие хобби
      на основе интересов, свободного времени, бюджета и предпочтений.
    </p>

    <RouterLink
      to="/questionnaire"
      class="empty-recommendations__link"
    >
      Пройти анкету
    </RouterLink>
  </section>
</template>

<style scoped>
.empty-recommendations {
  display: grid;
  justify-items: center;
  gap: 18px;

  max-width: 640px;
  width: 100%;
  margin: 0 auto;
  padding: 40px 32px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);

  text-align: center;
}

.empty-recommendations__icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 72px;
  height: 72px;
  border-radius: 50%;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 34px;
  font-weight: 900;
  line-height: 1;
}

.empty-recommendations__title {
  margin: 0;

  color: var(--color-text);
  font-size: 30px;
  line-height: 1.2;
}

.empty-recommendations__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.7;
}

.empty-recommendations__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 44px;
  padding: 11px 18px;
  border-radius: var(--radius-sm);

  background: var(--color-primary);
  color: #ffffff;

  font-weight: 800;
  line-height: 1;
  text-decoration: none;

  transition:
    background-color 0.2s ease,
    opacity 0.2s ease;
}

.empty-recommendations__link:hover {
  background: var(--color-primary-dark);
}

@media (max-width: 520px) {
  .empty-recommendations {
    padding: 28px 20px;
  }

  .empty-recommendations__title {
    font-size: 24px;
  }

  .empty-recommendations__link {
    width: 100%;
  }
}
</style>