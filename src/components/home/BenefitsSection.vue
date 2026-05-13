<template>
  <section class="benefits">
    <h2 class="benefits__title">Что дает Hobby Advisor</h2>
    <div class="benefits__list">
      <article
        v-for="benefit in benefits"
        :key="benefit.id"
        class="benefits__item"
      >
        <h3 class="benefits__item-title">
          {{ benefit.title }}
        </h3>
        <p class="benefits__item-text">
          {{ benefit.text }}
        </p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
const benefits = [
  {
    id: 1,
    title: 'Персональные рекомендации',
    text: 'Сайт подбирает хобби с учетом ваших интересов, ответов в анкете и выбранных предпочтений.',
  },
  {
    id: 2,
    title: 'История результатов',
    text: 'В личном кабинете можно смотреть прошлые прохождения анкеты и полученные рекомендации.',
  },
  {
    id: 3,
    title: 'Социальная страница',
    text: 'Пользователи могут делиться постами о хобби, читать истории других людей и ставить лайки.',
  },
  {
    id: 4,
    title: 'Поиск друзей по хобби',
    text: 'Можно находить пользователей с похожими интересами и отправлять заявки в друзья.',
  },
]
</script>

<style scoped>
.benefits {
  padding: 48px 0;
}

.benefits__title {
  margin: 0 0 28px;
  font-size: 32px;
}

.benefits__list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

.benefits__item {
  padding: 24px;

  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.benefits__item-title {
  margin: 0 0 10px;
  font-size: 20px;
}

.benefits__item-text {
  margin: 0;
  color: var(--color-muted);
  line-height: 1.5;
}
</style>