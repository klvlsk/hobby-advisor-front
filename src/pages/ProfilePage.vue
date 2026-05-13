<template>
  <main class="profile-page">
    <div class="profile-page__container">
      <ProfileLayout />
    </div>
  </main>
</template>

<script setup lang="ts">
import ProfileLayout from '@/components/profile/ProfileLayout.vue'
</script>

<style scoped>
.profile-page {
  padding: 64px 0;
}

.profile-page__container {
  width: min(100% - 32px, var(--container-width));
  margin: 0 auto;
}

@media (max-width: 760px) {
  .profile-page {
    padding: 40px 0;
  }
}

@media (max-width: 520px) {
  .profile-page__container {
    width: min(100% - 24px, var(--container-width));
  }
}
</style>