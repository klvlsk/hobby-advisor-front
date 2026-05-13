<template>
  <section class="tech-stack-block">
    <div class="tech-stack-block__header">
      <p class="tech-stack-block__label">
        Технологии
      </p>

      <h2 class="tech-stack-block__title">
        Технологический стек проекта
      </h2>

      <p class="tech-stack-block__text">
        Hobby Advisor состоит из клиентской части, серверной логики и базы данных.
        Такое разделение помогает сделать систему удобной для пользователя и надежной
        для хранения данных.
      </p>
    </div>

    <div class="tech-stack-block__grid">
      <article
        v-for="item in stackItems"
        :key="item.title"
        class="tech-stack-block__card"
      >
        <p class="tech-stack-block__card-label">
          {{ item.label }}
        </p>

        <h3 class="tech-stack-block__card-title">
          {{ item.title }}
        </h3>

        <p class="tech-stack-block__card-text">
          {{ item.description }}
        </p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
const stackItems = [
  {
    label: 'Frontend',
    title: 'Vue.js',
    description: 'Отвечает за интерфейс сайта: страницы, компоненты, формы, анкету, рекомендации и взаимодействие пользователя с приложением.',
  },
  {
    label: 'Backend',
    title: 'C#',
    description: 'Отвечает за серверную логику: обработку запросов, авторизацию, работу с пользователями, анкетами, рекомендациями и социальными функциями.',
  },
  {
    label: 'Database',
    title: 'PostgreSQL',
    description: 'Используется для хранения пользователей, анкет, ответов, рекомендаций, хобби, постов, уведомлений и обратной связи.',
  },
  {
    label: 'Database UI',
    title: 'pgAdmin4',
    description: 'Используется для просмотра, настройки и администрирования базы данных PostgreSQL.',
  },
]
</script>

<style scoped>
.tech-stack-block {
  display: grid;
  gap: 28px;
}

.tech-stack-block__header {
  max-width: 760px;
  margin: 0 auto;

  text-align: center;
}

.tech-stack-block__label {
  margin: 0 0 12px;

  color: var(--color-primary);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.tech-stack-block__title {
  margin: 0 0 18px;

  color: var(--color-text);
  font-size: 34px;
  line-height: 1.2;
}

.tech-stack-block__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.7;
}

.tech-stack-block__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  align-items: stretch;
}

.tech-stack-block__card {
  display: grid;
  grid-template-rows: 28px auto 1fr;
  gap: 16px;
  align-content: start;

  padding: 28px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.tech-stack-block__card-label {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 96px;
  height: 28px;
  margin: 0;
  padding: 0 10px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
}

.tech-stack-block__card-title {
  margin: 0;

  color: var(--color-text);
  font-size: 24px;
  line-height: 1.25;
}

.tech-stack-block__card-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

@media (max-width: 1100px) {
  .tech-stack-block__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .tech-stack-block__title {
    font-size: 30px;
  }

  .tech-stack-block__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .tech-stack-block__title {
    font-size: 26px;
  }

  .tech-stack-block__card {
    padding: 20px;
  }

  .tech-stack-block__card-label {
    width: 92px;
    height: 27px;

    font-size: 11px;
  }
}
</style>