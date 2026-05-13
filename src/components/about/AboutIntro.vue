<template>
  <section class="about-intro">
    <p class="about-intro__label">
      О проекте
    </p>

    <h1 class="about-intro__title">
      Hobby Advisor помогает подобрать хобби под интересы пользователя
    </h1>

    <p class="about-intro__text">
      Hobby Advisor — это веб-сайт для подбора хобби. Пользователь проходит анкету,
      указывает свои интересы, свободное время, бюджет и предпочтения по формату занятий,
      а система предлагает подходящие варианты.
    </p>

    <div class="about-intro__cards">
      <article class="about-intro__card">
        <h2 class="about-intro__card-title">
          Что делает сайт
        </h2>

        <p class="about-intro__card-text">
          Сайт собирает ответы пользователя, сравнивает их с характеристиками хобби
          и формирует список рекомендаций с пояснением, почему эти варианты подходят.
        </p>
      </article>

      <article class="about-intro__card">
        <h2 class="about-intro__card-title">
          Что получает пользователь
        </h2>

        <p class="about-intro__card-text">
          Пользователь получает не случайный список занятий, а подборку хобби,
          которые подходят ему по интересам, активности, времени, бюджету и целям.
        </p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.about-intro {
  display: grid;
  gap: 24px;

  max-width: 980px;
  width: 100%;
  margin: 0 auto;

  text-align: center;
}

.about-intro__label {
  margin: 0;

  color: var(--color-primary);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.about-intro__title {
  max-width: 820px;
  margin: 0 auto;

  color: var(--color-text);
  font-size: 40px;
  line-height: 1.15;
}

.about-intro__text {
  max-width: 760px;
  margin: 0 auto;

  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.7;
}

.about-intro__cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;

  margin-top: 12px;

  text-align: left;
}

.about-intro__card {
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.about-intro__card-title {
  margin: 0 0 10px;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.about-intro__card-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

@media (max-width: 760px) {
  .about-intro__title {
    font-size: 34px;
  }

  .about-intro__text {
    font-size: 16px;
  }

  .about-intro__cards {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .about-intro__title {
    font-size: 28px;
  }

  .about-intro__card {
    padding: 20px;
  }
}
</style>