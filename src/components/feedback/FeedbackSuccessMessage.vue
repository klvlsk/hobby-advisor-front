<template>
  <div class="feedback-success-message">
    <div class="feedback-success-message__icon">
      ✓
    </div>

    <div class="feedback-success-message__content">
      <h3 class="feedback-success-message__title">
        Обращение отправлено
      </h3>

      <p class="feedback-success-message__text">
        Спасибо за обратную связь. Ваше обращение сохранено и отображается в списке ниже.
      </p>
    </div>
  </div>
</template>

<style scoped>
.feedback-success-message {
  display: flex;
  align-items: flex-start;
  gap: 14px;

  padding: 16px;
  border: 1px solid rgba(22, 163, 74, 0.25);
  border-radius: var(--radius-md);
  background: rgba(22, 163, 74, 0.08);
}

.feedback-success-message__icon {
  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  width: 34px;
  height: 34px;
  border-radius: 50%;

  background: var(--color-success);
  color: #ffffff;

  font-size: 18px;
  font-weight: 900;
  line-height: 1;
}

.feedback-success-message__content {
  display: grid;
  gap: 5px;
}

.feedback-success-message__title {
  margin: 0;

  color: var(--color-text);
  font-size: 18px;
  line-height: 1.3;
}

.feedback-success-message__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.5;
}

@media (max-width: 520px) {
  .feedback-success-message {
    align-items: center;
  }
}
</style>