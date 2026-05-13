<template>
  <main class="questionnaire-page">
    <div class="questionnaire-page__container">
      <QuestionnaireWrapper />
    </div>
  </main>
</template>

<script setup lang="ts">
import QuestionnaireWrapper from '@/components/questionnaire/QuestionnaireWrapper.vue'
</script>

<style scoped>
.questionnaire-page {
  padding: 64px 0;
}

.questionnaire-page__container {
  width: min(100% - 32px, var(--container-width));
  margin: 0 auto;
}

@media (max-width: 760px) {
  .questionnaire-page {
    padding: 40px 0;
  }
}

@media (max-width: 520px) {
  .questionnaire-page__container {
    width: min(100% - 24px, var(--container-width));
  }
}
</style>