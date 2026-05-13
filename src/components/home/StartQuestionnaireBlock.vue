<template>
  <section class="start-questionnaire">
    <div class="start-questionnaire__content">
      <h2 class="start-questionnaire__title">Готовы подобрать хобби?</h2>
      <p class="start-questionnaire__text">Пройдите короткую анкету, и Hobby Advisor предложит занятия, которые могут подойти именно вам.</p>
      <div class="start-questionnaire__action">
        <RouterLink to="/questionnaire">
          <BaseButton>Начать подбор хобби</BaseButton>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
</script>

<style scoped>
.start-questionnaire {
  padding: 56px 0 72px;
}

.start-questionnaire__content {
  padding: 40px 32px;

  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);

  text-align: center;
}

.start-questionnaire__title {
  margin: 0 0 16px;
  font-size: 32px;
  line-height: 1.2;
}

.start-questionnaire__text {
  max-width: 620px;
  margin: 0 auto;

  color: var(--color-muted);
  font-size: 18px;
  line-height: 1.6;
}

.start-questionnaire__action {
  margin-top: 28px;
}
</style>