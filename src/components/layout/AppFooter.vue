<template>
  <footer class="app-footer">
    <div class="app-footer__container">
      <div>
        <h2 class="app-footer__title">Hobby Advisor</h2>
        <p class="app-footer__text">
          Учебный проект для подбора хобби на основе интересов пользователя.
        </p>
      </div>

      <p class="app-footer__stack">
        Vue 3 · TypeScript · C# · PostgreSQL
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts"></script>

<style scoped>
.app-footer {
  margin-top: auto;
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
}

.app-footer__container {
  width: min(100% - 32px, var(--container-width));
  min-height: 120px;
  margin: 0 auto;
  padding: 24px 0;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.app-footer__title {
  margin: 0 0 8px;
  font-size: 20px;
}

.app-footer__text {
  /*max-width: 520px;*/
  margin: 0;
  color: var(--color-muted);
  line-height: 1.5;
}

.app-footer__stack {
  color: var(--color-muted);
  white-space: nowrap;
}
</style>