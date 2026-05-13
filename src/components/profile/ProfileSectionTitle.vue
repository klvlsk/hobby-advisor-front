<template>
  <div class="profile-section-title">
    <p
      v-if="label"
      class="profile-section-title__label"
    >
      {{ label }}
    </p>

    <h2 class="profile-section-title__title">
      {{ title }}
    </h2>

    <p
      v-if="text"
      class="profile-section-title__text"
    >
      {{ text }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label?: string
  title: string
  text?: string
}>()
</script>

<style scoped>
.profile-section-title {
  display: grid;
  gap: 10px;
}

.profile-section-title__label {
  margin: 0;

  color: var(--color-primary);
  font-size: 13px;
  font-weight: 800;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.profile-section-title__title {
  margin: 0;

  color: var(--color-text);
  font-size: 30px;
  line-height: 1.2;
}

.profile-section-title__text {
  max-width: 680px;
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.7;
}

@media (max-width: 760px) {
  .profile-section-title__title {
    font-size: 26px;
  }

  .profile-section-title__text {
    font-size: 15px;
  }
}

@media (max-width: 520px) {
  .profile-section-title__title {
    font-size: 24px;
  }
}
</style>