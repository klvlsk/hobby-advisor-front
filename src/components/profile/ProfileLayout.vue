<template>
  <section class="profile-layout">
    <div class="profile-layout__header">
      <p class="profile-layout__label">
        Личный кабинет
      </p>

      <h1 class="profile-layout__title">
        Ваш профиль Hobby Advisor
      </h1>

      <p class="profile-layout__text">
        Здесь собраны данные аккаунта, выбранные хобби, последние рекомендации,
        история анкет и другие разделы пользователя.
      </p>
    </div>

    <div class="profile-layout__body">
      <ProfileSidebar />

      <div class="profile-layout__content">
        <section id="profile-info" class="profile-layout__section">
          <ProfileInfo />
        </section>

        <section id="hobbies" class="profile-layout__section">
          <UserHobbies />
        </section>

        <section id="history" class="profile-layout__section">
          <QuestionnaireHistory />
        </section>

        <section id="recommendations" class="profile-layout__section">
          <ProfileSectionTitle
            label="Последние рекомендации"
            title="Недавний результат подбора"
            text="Здесь показаны последние хобби, которые были подобраны по анкете."
          />

          <div
            v-if="recommendationStore.hasRecommendations"
            class="profile-layout__recommendations"
          >
            <article
              v-for="recommendation in recommendationStore.sortedRecommendations"
              :key="recommendation.id"
              class="profile-layout__recommendation"
            >
              <div class="profile-layout__recommendation-header">
                <h3 class="profile-layout__recommendation-title">
                  {{ recommendation.title }}
                </h3>

                <span class="profile-layout__recommendation-category">
                  {{ recommendation.category }}
                </span>
              </div>

              <p class="profile-layout__recommendation-text">
                {{ recommendation.description }}
              </p>
            </article>
          </div>

          <div
            v-else
            class="profile-layout__empty"
          >
            <h3 class="profile-layout__empty-title">
              Рекомендаций пока нет
            </h3>

            <p class="profile-layout__empty-text">
              Пройдите анкету, чтобы получить персональный список подходящих хобби.
            </p>

            <RouterLink
              to="/questionnaire"
              class="profile-layout__empty-link"
            >
              Пройти анкету
            </RouterLink>
          </div>
        </section>

        <section id="liked-posts" class="profile-layout__section">
          <LikedPosts />
        </section>

        <section id="notifications" class="profile-layout__section">
          <UserNotifications />
        </section>

        <section id="feedback" class="profile-layout__section">
          <ProfileSectionTitle
            label="Обратная связь"
            title="Обращения пользователя"
            text="Здесь можно отправить отзыв, сообщить об ошибке, оценить сайт или предложить улучшение."
          />

          <div class="profile-layout__feedback">
            <FeedbackForm />

            <FeedbackList />
          </div>
        </section>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRecommendationStore } from '@/stores/recommendationStore'
import ProfileSidebar from '@/components/profile/ProfileSidebar.vue'
import ProfileInfo from '@/components/profile/ProfileInfo.vue'
import UserHobbies from '@/components/profile/UserHobbies.vue'
import QuestionnaireHistory from '@/components/profile/QuestionnaireHistory.vue'
import LikedPosts from '@/components/profile/LikedPosts.vue'
import UserNotifications from '@/components/profile/UserNotifications.vue'
import ProfileSectionTitle from '@/components/profile/ProfileSectionTitle.vue'
import FeedbackForm from '@/components/feedback/FeedbackForm.vue'
import FeedbackList from '@/components/feedback/FeedbackList.vue'

const authStore = useAuthStore()
const recommendationStore = useRecommendationStore()

onMounted(() => {
  authStore.loadCurrentUser()
  recommendationStore.loadLastRecommendations()
})
</script>

<style scoped>
.profile-layout {
  display: grid;
  gap: 44px;
}

.profile-layout__header {
  max-width: 760px;
  margin: 0 auto;

  text-align: center;
}

.profile-layout__label {
  margin: 0 0 12px;

  color: var(--color-primary);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.profile-layout__title {
  margin: 0 0 18px;

  color: var(--color-text);
  font-size: 40px;
  line-height: 1.15;
}

.profile-layout__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.7;
}

.profile-layout__body {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  gap: 32px;
  align-items: start;
}

.profile-layout__content {
  display: grid;
  gap: 36px;
}

.profile-layout__section {
  scroll-margin-top: 96px;

  display: grid;
  gap: 24px;

  padding: 30px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: rgba(108, 99, 255, 0.035);
}

.profile-layout__section::before {
  content: '';

  display: block;

  width: 64px;
  height: 4px;
  border-radius: 999px;
  background: var(--color-primary);
}

.profile-layout__empty {
  display: grid;
  justify-items: start;
  gap: 12px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.profile-layout__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.profile-layout__empty-text {
  max-width: 680px;
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.profile-layout__empty-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 40px;
  padding: 10px 14px;
  border-radius: var(--radius-sm);

  background: var(--color-primary);
  color: #ffffff;

  font-size: 14px;
  font-weight: 800;
  line-height: 1;
  text-decoration: none;

  transition:
    background-color 0.2s ease,
    opacity 0.2s ease;
}

.profile-layout__empty-link:hover {
  background: var(--color-primary-dark);
}

.profile-layout__recommendations {
  display: grid;
  gap: 14px;
}

.profile-layout__recommendation {
  display: grid;
  gap: 10px;

  padding: 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.profile-layout__recommendation-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
}

.profile-layout__recommendation-title {
  margin: 0;

  color: var(--color-text);
  font-size: 21px;
  line-height: 1.25;
}

.profile-layout__recommendation-category {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-height: 28px;
  padding: 6px 10px;
  border-radius: 999px;

  background: rgba(108, 99, 255, 0.1);
  color: var(--color-primary);

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
}

.profile-layout__recommendation-text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.profile-layout__feedback {
  display: grid;
  gap: 24px;
}

@media (max-width: 900px) {
  .profile-layout__body {
    grid-template-columns: 1fr;
  }

  .profile-layout__title {
    font-size: 34px;
  }

  .profile-layout__text {
    font-size: 16px;
  }
}

@media (max-width: 560px) {
  .profile-layout {
    gap: 30px;
  }

  .profile-layout__title {
    font-size: 28px;
  }

  .profile-layout__section {
    gap: 20px;

    padding: 22px;
  }

  .profile-layout__section::before {
    width: 52px;
  }

  .profile-layout__empty,
  .profile-layout__recommendation {
    padding: 20px;
  }

  .profile-layout__recommendation-header {
    flex-direction: column;
  }

  .profile-layout__feedback {
    gap: 20px;
  }
}
</style>