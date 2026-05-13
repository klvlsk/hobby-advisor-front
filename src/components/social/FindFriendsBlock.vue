<template>
  <aside class="find-friends-block">
    <div class="find-friends-block__inner">
      <div class="find-friends-block__header">
        <h2 class="find-friends-block__title">
          Найти единомышленников
        </h2>

        <p class="find-friends-block__text">
          Введите хобби, чтобы найти пользователей с похожими интересами и отправить заявку в друзья.
        </p>
      </div>

      <FriendSearchForm
        :hobby-options="hobbyOptions"
        @search="handleSearch"
      />

      <FriendSearchResultList
        :users="searchResults"
        :has-searched="hasSearched"
        :active-hobby="activeHobby"
        :requested-user-ids="requestedUserIds"
        :request-messages="requestMessages"
        :request-message-types="requestMessageTypes"
        @send-request="handleSendFriendRequest"
      />
    </div>
  </aside>
</template>

<script setup lang="ts">
import {
  computed,
  onMounted,
  ref,
} from 'vue'
import { useAuthStore } from '@/stores/authStore'
import {
  useNotificationStore,
  type NotificationUser,
} from '@/stores/notificationStore'
import FriendSearchForm from '@/components/social/FriendSearchForm.vue'
import FriendSearchResultList from '@/components/social/FriendSearchResultList.vue'

const REGISTERED_USERS_STORAGE_KEY = 'hobby-advisor-registered-users'

export interface FriendSearchUser extends NotificationUser {
  description: string
}

const mockFriendUsers: FriendSearchUser[] = [
  {
    id: 2,
    fullName: 'Анна Смирнова',
    username: 'anna_creative',
    city: 'Москва',
    email: 'anna.creative@example.com',
    phone: '+7 900 111 22 33',
    hobbies: ['Рисование', 'Фотография', 'Рукоделие'],
    description: 'Любит творческие занятия, визуальные проекты и спокойные хобби.',
  },
  {
    id: 3,
    fullName: 'Илья Котов',
    username: 'run_ilya',
    city: 'Санкт-Петербург',
    email: 'ilya.run@example.com',
    phone: '+7 901 222 33 44',
    hobbies: ['Бег', 'Пешие прогулки', 'Йога'],
    description: 'Интересуется активным отдыхом, спортом и прогулками.',
  },
  {
    id: 4,
    fullName: 'Мария Лебедева',
    username: 'maria_books',
    city: 'Казань',
    email: 'maria.books@example.com',
    phone: '+7 902 444 55 66',
    hobbies: ['Чтение', 'Книжный клуб', 'Саморазвитие'],
    description: 'Любит книги, обсуждения и спокойные интеллектуальные занятия.',
  },
  {
    id: 5,
    fullName: 'Дмитрий Орлов',
    username: 'photo_walks',
    city: 'Нижний Новгород',
    email: 'dmitry.photo@example.com',
    phone: '+7 903 555 66 77',
    hobbies: ['Фотография', 'Путешествия', 'Пешие прогулки'],
    description: 'Ищет интересные места для фотопрогулок и городских маршрутов.',
  },
  {
    id: 6,
    fullName: 'Екатерина Волкова',
    username: 'home_cooking',
    city: 'Екатеринбург',
    email: 'ekaterina.cook@example.com',
    phone: '+7 904 777 88 99',
    hobbies: ['Кулинария', 'Выпечка', 'Домашний уют'],
    description: 'Делится идеями домашних рецептов и спокойных занятий.',
  },
]

const authStore = useAuthStore()
const notificationStore = useNotificationStore()

const activeHobby = ref('')
const hasSearched = ref(false)
const requestedUserIds = ref<number[]>([])
const requestMessages = ref<Record<number, string>>({})
const requestMessageTypes = ref<Record<number, 'success' | 'error'>>({})

const normalizeText = (value: string) => {
  return value.trim().toLowerCase()
}

const getRegisteredUsersFromStorage = (): FriendSearchUser[] => {
  const savedUsers = localStorage.getItem(REGISTERED_USERS_STORAGE_KEY)

  if (!savedUsers) {
    return []
  }

  try {
    const parsedUsers = JSON.parse(savedUsers)

    if (!Array.isArray(parsedUsers)) {
      return []
    }

    return parsedUsers.map((user) => {
      const hobbies = Array.isArray(user.hobbies) ? user.hobbies : []

      return {
        id: user.id,
        fullName: user.fullName,
        username: user.username,
        city: user.city,
        email: user.email,
        phone: user.phone,
        hobbies,
        description: hobbies.length > 0
          ? `Интересуется занятиями: ${hobbies.slice(0, 3).join(', ')}.`
          : 'Пользователь ищет новые хобби и единомышленников.',
      }
    })
  } catch {
    return []
  }
}

const allUsers = computed(() => {
  const usersMap = new Map<number, FriendSearchUser>()

  mockFriendUsers.forEach((user) => {
    usersMap.set(user.id, user)
  })

  getRegisteredUsersFromStorage().forEach((user) => {
    usersMap.set(user.id, user)
  })

  return Array.from(usersMap.values()).filter((user) => {
    return user.id !== authStore.currentUser?.id
  })
})

const hobbyOptions = computed(() => {
  const hobbies = new Set<string>()

  authStore.currentUser?.hobbies.forEach((hobby) => {
    hobbies.add(hobby)
  })

  allUsers.value.forEach((user) => {
    user.hobbies.forEach((hobby) => {
      hobbies.add(hobby)
    })
  })

  return Array.from(hobbies).slice(0, 8)
})

const searchResults = computed(() => {
  if (!hasSearched.value || !activeHobby.value) {
    return []
  }

  const preparedHobby = normalizeText(activeHobby.value)

  return allUsers.value.filter((user) => {
    return user.hobbies.some((hobby) => {
      const preparedUserHobby = normalizeText(hobby)

      return preparedUserHobby.includes(preparedHobby) ||
        preparedHobby.includes(preparedUserHobby)
    })
  })
})

const setRequestMessage = (
  userId: number,
  message: string,
  type: 'success' | 'error',
) => {
  requestMessages.value = {
    ...requestMessages.value,
    [userId]: message,
  }

  requestMessageTypes.value = {
    ...requestMessageTypes.value,
    [userId]: type,
  }
}

const handleSearch = (hobby: string) => {
  activeHobby.value = hobby
  hasSearched.value = true
}

const handleSendFriendRequest = (user: FriendSearchUser) => {
  notificationStore.clearMessages()

  if (!authStore.currentUser) {
    setRequestMessage(user.id, 'Войдите в аккаунт, чтобы отправить заявку.', 'error')
    return
  }

  const createdNotification = notificationStore.sendFriendRequest(user, authStore.currentUser)

  if (!createdNotification) {
    setRequestMessage(
      user.id,
      notificationStore.errorMessage || 'Не удалось отправить заявку.',
      'error',
    )
    return
  }

  requestedUserIds.value = [
    ...requestedUserIds.value,
    user.id,
  ]

  setRequestMessage(user.id, 'Заявка отправлена. Пользователь увидит ее в личном кабинете.', 'success')
}

onMounted(() => {
  authStore.loadCurrentUser()
})
</script>

<style scoped>
.find-friends-block {
  position: sticky;
  top: 96px;

  max-height: calc(100vh - 120px);
  overflow-y: auto;
  scrollbar-width: thin;
}

.find-friends-block__inner {
  display: grid;
  gap: 20px;

  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.find-friends-block__header {
  display: grid;
  gap: 8px;
}

.find-friends-block__title {
  margin: 0;

  color: var(--color-text);
  font-size: 24px;
  line-height: 1.25;
}

.find-friends-block__text {
  margin: 0;

  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

@media (max-width: 980px) {
  .find-friends-block {
    position: static;

    max-height: none;
    overflow-y: visible;
  }
}

@media (max-width: 520px) {
  .find-friends-block__inner {
    padding: 20px;
  }
}
</style>