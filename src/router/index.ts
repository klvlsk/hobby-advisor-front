import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import HomePage from '@/pages/HomePage.vue'
import QuestionnairePage from '@/pages/QuestionnairePage.vue'
import RecommendationsPage from '@/pages/RecommendationsPage.vue'
import AboutPage from '@/pages/AboutPage.vue'
import SocialPage from '@/pages/SocialPage.vue'
import LoginPage from '@/pages/LoginPage.vue'
import RegisterPage from '@/pages/RegisterPage.vue'
import ProfilePage from '@/pages/ProfilePage.vue'
import AdminPage from '@/pages/AdminPage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/questionnaire',
      name: 'questionnaire',
      component: QuestionnairePage,
    },
    {
      path: '/recommendations',
      name: 'recommendations',
      component: RecommendationsPage,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/about',
      name: 'about',
      component: AboutPage,
    },
    {
      path: '/social',
      name: 'social',
      component: SocialPage,
    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterPage,
    },
    {
      path: '/profile',
      name: 'profile',
      component: ProfilePage,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/admin',
      name: 'admin',
      component: AdminPage,
      meta: {
        requiresAuth: true,
        requiresAdmin: true,
      },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundPage,
    },
  ],

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            el: to.hash,
            top: 96,
            behavior: 'smooth',
          })
        }, 100)
      })
    }

    return {
      top: 0,
      behavior: 'smooth',
    }
  },
})

router.beforeEach((to) => {
  const authStore = useAuthStore()

  authStore.loadCurrentUser()

  const requiresAuth = to.matched.some((route) => {
    return route.meta.requiresAuth
  })

  const requiresAdmin = to.matched.some((route) => {
    return route.meta.requiresAdmin
  })

  if (requiresAuth && !authStore.isAuthenticated) {
    return {
      path: '/login',
      query: {
        redirect: to.fullPath,
      },
    }
  }

  if (requiresAdmin && !authStore.isAdmin) {
    return {
      path: '/',
    }
  }

  return true
})

export default router