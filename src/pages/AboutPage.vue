<template>
  <main class="about-page">
    <div class="about-page__container">
      <AboutIntro />

      <ProjectGoalBlock />

      <HowRecommendationsWorkBlock />

      <TechStackBlock />
    </div>
  </main>
</template>

<script setup lang="ts">
import AboutIntro from '@/components/about/AboutIntro.vue'
import ProjectGoalBlock from '@/components/about/ProjectGoalBlock.vue'
import HowRecommendationsWorkBlock from '@/components/about/HowRecommendationsWorkBlock.vue'
import TechStackBlock from '@/components/about/TechStackBlock.vue'
</script>

<style scoped>
.about-page {
  padding: 64px 0;
}

.about-page__container {
  display: grid;
  gap: 72px;

  width: min(100% - 32px, var(--container-width));
  margin: 0 auto;
}

@media (max-width: 760px) {
  .about-page {
    padding: 40px 0;
  }

  .about-page__container {
    gap: 52px;
  }
}

@media (max-width: 520px) {
  .about-page__container {
    width: min(100% - 24px, var(--container-width));
    gap: 42px;
  }
}
</style>