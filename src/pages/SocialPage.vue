<template>
  <main class="social-page">
    <div class="social-page__container">
      <SocialLayout />
    </div>
  </main>
</template>

<script setup lang="ts">
import SocialLayout from '@/components/social/SocialLayout.vue'
</script>

<style scoped>
.social-page {
  padding: 64px 0;
}

.social-page__container {
  width: min(100% - 32px, var(--container-width));
  margin: 0 auto;
}

@media (max-width: 760px) {
  .social-page {
    padding: 40px 0;
  }
}

@media (max-width: 520px) {
  .social-page__container {
    width: min(100% - 24px, var(--container-width));
  }
}
</style>