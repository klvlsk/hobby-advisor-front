<template>
  <section class="liked-posts">
    <ProfileSectionTitle
      label="Лайкнутые посты"
      title="Понравившиеся публикации"
      text="Здесь отображаются посты из сообщества, которые пользователь отметил как понравившиеся."
    />

    <BaseLoader
      v-if="socialStore.isLoading"
      text="Загружаем понравившиеся посты..."
    />

    <p
      v-else-if="socialStore.errorMessage"
      class="liked-posts__message liked-posts__message--error"
    >
      {{ socialStore.errorMessage }}
    </p>

    <div
      v-else-if="authStore.currentUser && likedPosts.length > 0"
      class="liked-posts__list"
    >
      <PostCard
        v-for="post in likedPosts"
        :key="post.id"
        :post="post"
      />
    </div>

    <div
      v-else-if="authStore.currentUser"
      class="liked-posts__empty"
    >
      <h3 class="liked-posts__empty-title">
        Понравившихся постов пока нет
      </h3>

      <p class="liked-posts__empty-text">
        Отмечайте интересные публикации в сообществе, чтобы быстро возвращаться к ним из личного кабинета.
      </p>

      <RouterLink
        to="/social"
        class="liked-posts__empty-link"
      >
        Перейти в сообщество
      </RouterLink>
    </div>

    <div
      v-else
      class="liked-posts__empty"
    >
      <h3 class="liked-posts__empty-title">
        Войдите в аккаунт
      </h3>

      <p class="liked-posts__empty-text">
        После входа в личном кабинете будут отображаться публикации, которые вы отметили как понравившиеся.
      </p>

      <RouterLink
        to="/login"
        class="liked-posts__empty-link"
      >
        Перейти ко входу
      </RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  computed,
  onMounted,
} from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useSocialStore } from '@/stores/socialStore'
import BaseLoader from '@/components/ui/BaseLoader.vue'
import ProfileSectionTitle from '@/components/profile/ProfileSectionTitle.vue'
import PostCard from '@/components/social/PostCard.vue'

const authStore = useAuthStore()
const socialStore = useSocialStore()

const currentUserId = computed(() => {
  return authStore.currentUser?.id || null
})

const likedPosts = computed(() => {
  return socialStore.getLikedPostsByUserId(currentUserId.value)
})

onMounted(() => {
  authStore.loadCurrentUser()
  socialStore.loadPosts()
})
</script>

<style scoped>
.liked-posts {
  display: grid;
  gap: 22px;
}

.liked-posts__list {
  display: grid;
  gap: 18px;
}

.liked-posts__message {
  margin: 0;
  padding: 12px 14px;
  border-radius: var(--radius-sm);

  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.liked-posts__message--error {
  border: 1px solid rgba(220, 38, 38, 0.25);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);
}

.liked-posts__empty {
  display: grid;
  justify-items: start;
  gap: 12px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.liked-posts__empty-title {
  margin: 0;

  color: var(--color-text);
  font-size: 22px;
  line-height: 1.25;
}

.liked-posts__empty-text {
  max-width: 680px;
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.liked-posts__empty-link {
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

.liked-posts__empty-link:hover {
  background: var(--color-primary-dark);
}

@media (max-width: 520px) {
  .liked-posts__empty {
    padding: 20px;
  }

  .liked-posts__empty-link {
    width: 100%;
  }
}
</style>