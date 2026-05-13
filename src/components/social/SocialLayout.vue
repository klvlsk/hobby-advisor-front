<template>
  <section class="social-layout">
    <div class="social-layout__header">
      <p class="social-layout__label">
        Сообщество
      </p>

      <h1 class="social-layout__title">
        Общайтесь с людьми, которым интересны хобби
      </h1>

      <p class="social-layout__text">
        Делитесь опытом, читайте истории других пользователей, ставьте лайки и находите идеи для новых занятий.
      </p>
    </div>

    <div class="social-layout__body">
      <div class="social-layout__main">
        <CreatePostForm />

        <section class="social-layout__tools">
          <PostSearch />

          <PostFilters />
        </section>

        <PostList />
      </div>

      <FindFriendsBlock />
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useSocialStore } from '@/stores/socialStore'
import CreatePostForm from '@/components/social/CreatePostForm.vue'
import PostSearch from '@/components/social/PostSearch.vue'
import PostFilters from '@/components/social/PostFilters.vue'
import PostList from '@/components/social/PostList.vue'
import FindFriendsBlock from '@/components/social/FindFriendsBlock.vue'

const authStore = useAuthStore()
const socialStore = useSocialStore()

onMounted(() => {
  authStore.loadCurrentUser()
  socialStore.loadPosts()
})
</script>

<style scoped>
.social-layout {
  display: grid;
  gap: 40px;
}

.social-layout__header {
  max-width: 820px;
  margin: 0 auto;

  text-align: center;
}

.social-layout__label {
  margin: 0 0 12px;

  color: var(--color-primary);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.social-layout__title {
  margin: 0 0 18px;

  color: var(--color-text);
  font-size: 40px;
  line-height: 1.15;
}

.social-layout__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 17px;
  line-height: 1.7;
}

.social-layout__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 28px;
  align-items: start;
}

.social-layout__main {
  display: grid;
  gap: 24px;
}

.social-layout__tools {
  display: grid;
  gap: 18px;

  padding: 22px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: rgba(108, 99, 255, 0.035);
}

@media (max-width: 980px) {
  .social-layout__body {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 760px) {
  .social-layout {
    gap: 30px;
  }

  .social-layout__title {
    font-size: 34px;
  }

  .social-layout__text {
    font-size: 16px;
  }
}

@media (max-width: 520px) {
  .social-layout__title {
    font-size: 28px;
  }

  .social-layout__tools {
    padding: 20px;
  }
}
</style>