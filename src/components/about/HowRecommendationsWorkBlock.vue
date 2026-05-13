<template>
  <section class="how-recommendations-work-block">
    <div class="how-recommendations-work-block__header">
      <p class="how-recommendations-work-block__label">
        Как работает подбор
      </p>

      <h2 class="how-recommendations-work-block__title">
        Рекомендации формируются на основе ответов анкеты
      </h2>

      <p class="how-recommendations-work-block__text">
        Пользователь отвечает на вопросы, а система сравнивает ответы с характеристиками
        хобби: категорией, активностью, стоимостью, временем занятий и форматом общения.
      </p>
    </div>

    <div class="how-recommendations-work-block__steps">
      <article
        v-for="step in steps"
        :key="step.number"
        class="how-recommendations-work-block__step"
      >
        <span class="how-recommendations-work-block__step-number">
          {{ step.number }}
        </span>

        <div class="how-recommendations-work-block__step-content">
          <h3 class="how-recommendations-work-block__step-title">
            {{ step.title }}
          </h3>

          <p class="how-recommendations-work-block__step-text">
            {{ step.text }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    number: '01',
    title: 'Пользователь проходит анкету',
    text: 'Анкета собирает информацию об интересах, целях, бюджете, свободном времени, текущих хобби и предпочтениях по активности.',
  },
  {
    number: '02',
    title: 'Ответы сравниваются с хобби',
    text: 'Система смотрит, какие характеристики хобби совпадают с ответами пользователя: теги, уровень активности, формат общения и затраты.',
  },
  {
    number: '03',
    title: 'Каждому хобби начисляются совпадения',
    text: 'Чем больше параметров совпало, тем выше хобби поднимается в списке рекомендаций.',
  },
  {
    number: '04',
    title: 'Пользователь получает результат',
    text: 'На странице рекомендаций отображаются подходящие хобби, причины подбора, сложность, примерная стоимость и кнопка добавления к себе.',
  },
]
</script>

<style scoped>
.how-recommendations-work-block {
  display: grid;
  gap: 28px;
}

.how-recommendations-work-block__header {
  max-width: 760px;
  margin: 0 auto;

  text-align: center;
}

.how-recommendations-work-block__label {
  margin: 0 0 12px;

  color: var(--color-primary);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.how-recommendations-work-block__title {
  margin: 0 0 18px;

  color: var(--color-text);
  font-size: 34px;
  line-height: 1.2;
}

.how-recommendations-work-block__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 16px;
  line-height: 1.7;
}

.how-recommendations-work-block__steps {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.how-recommendations-work-block__step {
  display: flex;
  gap: 18px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.how-recommendations-work-block__step-number {
  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  width: 48px;
  height: 48px;
  border-radius: 50%;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 15px;
  font-weight: 900;
  line-height: 1;
}

.how-recommendations-work-block__step-content {
  display: grid;
  gap: 8px;
}

.how-recommendations-work-block__step-title {
  margin: 0;

  color: var(--color-text);
  font-size: 21px;
  line-height: 1.25;
}

.how-recommendations-work-block__step-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

@media (max-width: 860px) {
  .how-recommendations-work-block__steps {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 760px) {
  .how-recommendations-work-block__title {
    font-size: 30px;
  }
}

@media (max-width: 520px) {
  .how-recommendations-work-block__title {
    font-size: 26px;
  }

  .how-recommendations-work-block__step {
    flex-direction: column;
    padding: 20px;
  }
}
</style>