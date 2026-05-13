<template>
  <main class="admin-page">
    <div class="admin-page__container">
      <AdminLayout />
    </div>
  </main>
</template>

<script setup lang="ts">
import AdminLayout from '@/components/admin/AdminLayout.vue'
</script>

<style scoped>
.admin-page {
  padding: 64px 0;
}

.admin-page__container {
  width: min(100% - 32px, var(--container-width));
  margin: 0 auto;
}

@media (max-width: 760px) {
  .admin-page {
    padding: 40px 0;
  }
}

@media (max-width: 520px) {
  .admin-page__container {
    width: min(100% - 24px, var(--container-width));
  }
}
</style>