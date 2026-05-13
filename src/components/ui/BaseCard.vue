<template>
  <div class="base-card">
    <slot />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.base-card {
  padding: 24px;

  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}
</style>