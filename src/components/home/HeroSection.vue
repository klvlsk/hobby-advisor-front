<template>
  <section class="hero">
    <div class="hero__content">
        <h1 class="hero__title">Hobby Advisor</h1>
        <p class="hero__text">
        Подберите хобби, которое действительно подходит вам. Пройдите короткую анкету,
        получите персональные рекомендации и найдите людей с похожими интересами.
        </p>
        <div class="hero__actions">
          <RouterLink to="/questionnaire">
            <BaseButton>Пройти анкету</BaseButton>
          </RouterLink>
        </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
</script>

<style scoped>
.hero {
  padding: 72px 0;
}

.hero__content {
  max-width: 760px;
}

.hero__title {
  margin: 0 0 20px;
  font-size: 48px;
  line-height: 1.1;
}

.hero__text {
  margin: 0;
  max-width: 640px;

  color: var(--color-muted);
  font-size: 20px;
  line-height: 1.6;
}

.hero__actions {
  margin-top: 32px;
}
</style>