<template>
  <section class="questionnaire-wrapper">
    <div class="questionnaire-wrapper__intro">
      <h1 class="questionnaire-wrapper__title">
        Подберем хобби под ваши интересы
      </h1>

      <p class="questionnaire-wrapper__text">
        Ответьте на несколько вопросов о свободном времени, интересах и формате занятий.
        Эти данные помогут подобрать хобби, которые подходят именно вам.
      </p>
    </div>

    <BaseLoader
      v-if="questionnaireStore.isLoading"
      text="Загружаем вопросы анкеты..."
    />

    <BaseLoader
      v-else-if="recommendationStore.isLoading"
      text="Формируем рекомендации..."
    />

    <EmptyState
      v-else-if="questionnaireStore.totalQuestions === 0"
      title="Вопросы пока не найдены"
      text="Не удалось загрузить вопросы анкеты. Попробуйте обновить страницу."
    />

    <div
      v-else
      ref="questionnaireContentRef"
      class="questionnaire-wrapper__content"
    >
      <QuestionProgress
        :current-index="questionnaireStore.currentQuestionIndex"
        :total-questions="questionnaireStore.totalQuestions"
        :answered-questions-count="questionnaireStore.answeredQuestionsCount"
        @select-question="handleSelectQuestion"
      />

      <QuestionCard
        v-if="questionnaireStore.currentQuestion"
        v-model="currentAnswer"
        :question="questionnaireStore.currentQuestion"
      />

      <p
        v-if="questionnaireStore.errorMessage"
        class="questionnaire-wrapper__error"
      >
        {{ questionnaireStore.errorMessage }}
      </p>

      <p
        v-if="recommendationStore.errorMessage"
        class="questionnaire-wrapper__error"
      >
        {{ recommendationStore.errorMessage }}
      </p>

      <QuestionNavigation
        :is-first-question="questionnaireStore.isFirstQuestion"
        :is-last-question="questionnaireStore.isLastQuestion"
        @previous="questionnaireStore.goToPreviousQuestion()"
        @next="questionnaireStore.goToNextQuestion()"
        @submit="handleSubmitQuestionnaire"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onMounted,
  ref,
  watch,
} from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useQuestionnaireStore } from '@/stores/questionnaireStore'
import type { QuestionnaireAnswerValue } from '@/stores/questionnaireStore'
import { useRecommendationStore } from '@/stores/recommendationStore'
import { useProfileStore } from '@/stores/profileStore'
import BaseLoader from '@/components/ui/BaseLoader.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import QuestionProgress from '@/components/questionnaire/QuestionProgress.vue'
import QuestionCard from '@/components/questionnaire/QuestionCard.vue'
import QuestionNavigation from '@/components/questionnaire/QuestionNavigation.vue'

const router = useRouter()
const authStore = useAuthStore()
const questionnaireStore = useQuestionnaireStore()
const recommendationStore = useRecommendationStore()
const profileStore = useProfileStore()

const questionnaireContentRef = ref<HTMLElement | null>(null)

const currentAnswer = computed<QuestionnaireAnswerValue | undefined>({
  get() {
    const question = questionnaireStore.currentQuestion

    if (!question) {
      return undefined
    }

    return questionnaireStore.answers[question.id]
  },

  set(value) {
    const question = questionnaireStore.currentQuestion

    if (!question || value === undefined) {
      return
    }

    questionnaireStore.setAnswer(question.id, value)
  },
})

const scrollToQuestionStart = async () => {
  await nextTick()

  questionnaireContentRef.value?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}

const handleSelectQuestion = (questionIndex: number) => {
  questionnaireStore.goToQuestion(questionIndex)
}

const handleSubmitQuestionnaire = async () => {
  const isSubmitted = questionnaireStore.submitQuestionnaire()

  if (!isSubmitted) {
    return
  }

  const recommendations = await recommendationStore.generateRecommendations(questionnaireStore.answers)

  if (recommendations.length === 0) {
    return
  }

  profileStore.saveQuestionnaireHistory({
    userId: authStore.currentUser?.id || null,
    questions: questionnaireStore.questions,
    answers: questionnaireStore.answers,
    recommendations,
  })

  await router.push('/recommendations')
}

watch(
  () => questionnaireStore.currentQuestionIndex,
  () => {
    scrollToQuestionStart()
  },
)

onMounted(() => {
  authStore.loadCurrentUser()

  if (questionnaireStore.isCompleted) {
    questionnaireStore.resetQuestionnaire()
  }

  recommendationStore.clearMessages()
  profileStore.clearMessages()

  if (questionnaireStore.totalQuestions === 0) {
    questionnaireStore.loadQuestions()
  }
})
</script>

<style scoped>
.questionnaire-wrapper {
  display: grid;
  gap: 36px;
}

.questionnaire-wrapper__intro {
  max-width: 760px;
  margin: 0 auto;

  text-align: center;
}

.questionnaire-wrapper__title {
  margin: 0 0 18px;

  color: var(--color-text);
  font-size: 40px;
  line-height: 1.15;
}

.questionnaire-wrapper__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.7;
}

.questionnaire-wrapper__content {
  scroll-margin-top: 96px;

  display: grid;
  gap: 24px;

  max-width: 820px;
  width: 100%;
  margin: 0 auto;
}

.questionnaire-wrapper__error {
  margin: 0;
  padding: 14px 16px;
  border: 1px solid rgba(220, 38, 38, 0.25);
  border-radius: var(--radius-sm);

  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);

  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
}

@media (max-width: 760px) {
  .questionnaire-wrapper {
    gap: 28px;
  }

  .questionnaire-wrapper__title {
    font-size: 34px;
  }

  .questionnaire-wrapper__text {
    font-size: 16px;
  }
}

@media (max-width: 520px) {
  .questionnaire-wrapper__title {
    font-size: 28px;
  }
}
</style>