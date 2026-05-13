<template>
  <section class="how-it-works">
    <h2 class="how-it-works__title">Как это работает</h2>
    <div class="how-it-works__list">
      <article
        v-for="step in steps"
        :key="step.id"
        class="how-it-works__item"
      >
        <div class="how-it-works__number">
          {{ step.id }}
        </div>
        <h3 class="how-it-works__item-title">
          {{ step.title }}
        </h3>
        <p class="how-it-works__item-text">
          {{ step.text }}
        </p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    id: 1,
    title: 'Пройдите анкету',
    text: 'Ответьте на вопросы о своих интересах, образе жизни и том, чем вам хотелось бы заниматься.',
  },
  {
    id: 2,
    title: 'Получите рекомендации',
    text: 'Сервис подберет хобби, которые могут подойти вам на основе введенных ответов.',
  },
  {
    id: 3,
    title: 'Выберите новые занятия',
    text: 'Добавляйте понравившиеся рекомендации в свой профиль и находите людей с похожими интересами.',
  },
]
</script>

<style scoped>
.how-it-works {
  padding: 48px 0;
}

.how-it-works__title {
  margin: 0 0 28px;
  font-size: 32px;
}

.how-it-works__list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.how-it-works__item {
  padding: 24px;

  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.how-it-works__number {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 36px;
  height: 36px;
  margin-bottom: 16px;

  border-radius: 50%;
  background: var(--color-primary);
  color: #ffffff;

  font-weight: 700;
}

.how-it-works__item-title {
  margin: 0 0 10px;
  font-size: 20px;
}

.how-it-works__item-text {
  margin: 0;
  color: var(--color-muted);
  line-height: 1.5;
}
</style>