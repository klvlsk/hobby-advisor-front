import { defineStore } from 'pinia'
import {
  createSocialPost,
  deleteSocialPost,
  getSocialPosts,
  toggleSocialPostLike,
  type CreateSocialPostPayload,
  type SocialPost,
} from '@/services/socialService'
import { searchPosts } from '@/utils/searchPosts'
import {
  sortPosts,
  type PostSortOption,
} from '@/utils/sortPosts'

interface SocialState {
  posts: SocialPost[]
  searchQuery: string
  activeCategory: string
  activeSort: PostSortOption
  isLoading: boolean
  errorMessage: string
  successMessage: string
}

const getErrorText = (error: unknown) => {
  if (error instanceof Error) {
    return error.message
  }

  return 'Не удалось выполнить действие с постами.'
}

export const useSocialStore = defineStore('social', {
  state: (): SocialState => ({
    posts: [],
    searchQuery: '',
    activeCategory: 'all',
    activeSort: 'newest',
    isLoading: false,
    errorMessage: '',
    successMessage: '',
  }),

  getters: {
    sortedPosts: (state) => {
      return sortPosts(state.posts, 'newest')
    },

    approvedPosts: (state) => {
      return sortPosts(
        state.posts.filter((post) => {
          return post.status === 'approved'
        }),
        'newest',
      )
    },

    pendingPosts: (state) => {
      return sortPosts(
        state.posts.filter((post) => {
          return post.status === 'pending'
        }),
        'newest',
      )
    },

    rejectedPosts: (state) => {
      return sortPosts(
        state.posts.filter((post) => {
          return post.status === 'rejected'
        }),
        'newest',
      )
    },

    categories: (state) => {
      const approvedPosts = state.posts.filter((post) => {
        return post.status === 'approved'
      })

      return Array.from(new Set(approvedPosts.map((post) => {
        return post.category
      })))
    },

    postsCount: (state) => {
      return state.posts.length
    },

    approvedPostsCount: (state) => {
      return state.posts.filter((post) => {
        return post.status === 'approved'
      }).length
    },

    pendingPostsCount: (state) => {
      return state.posts.filter((post) => {
        return post.status === 'pending'
      }).length
    },

    filteredPosts: (state) => {
      const approvedPosts = state.posts.filter((post) => {
        return post.status === 'approved'
      })

      const categoryFilteredPosts = approvedPosts.filter((post) => {
        return state.activeCategory === 'all' || post.category === state.activeCategory
      })

      const searchedPosts = searchPosts(categoryFilteredPosts, state.searchQuery)

      return sortPosts(searchedPosts, state.activeSort)
    },
  },

  actions: {
    clearMessages() {
      this.errorMessage = ''
      this.successMessage = ''
    },

    setSearchQuery(query: string) {
      this.searchQuery = query
    },

    setActiveCategory(category: string) {
      this.activeCategory = category
    },

    setActiveSort(sortOption: PostSortOption) {
      this.activeSort = sortOption
    },

    async loadPosts() {
      this.isLoading = true
      this.clearMessages()

      try {
        const posts = await getSocialPosts()

        this.posts = posts

        return posts
      } catch (error) {
        this.posts = []
        this.errorMessage = getErrorText(error)

        return []
      } finally {
        this.isLoading = false
      }
    },

    async addPost(payload: CreateSocialPostPayload) {
      this.isLoading = true
      this.clearMessages()

      try {
        const createdPost = await createSocialPost(payload)

        this.posts = sortPosts([
          createdPost,
          ...this.posts,
        ], 'newest')

        this.successMessage = 'Пост отправлен на модерацию.'

        return createdPost
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return null
      } finally {
        this.isLoading = false
      }
    },

    async removePost(postId: number, authorUsername: string) {
      this.isLoading = true
      this.clearMessages()

      try {
        const isDeleted = await deleteSocialPost(postId, authorUsername)

        if (!isDeleted) {
          this.errorMessage = 'Не удалось удалить пост.'
          return false
        }

        this.posts = this.posts.filter((post) => {
          return post.id !== postId
        })

        this.successMessage = 'Пост удален.'

        return true
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return false
      } finally {
        this.isLoading = false
      }
    },

    getPostById(postId: number) {
      return this.posts.find((post) => {
        return post.id === postId
      }) || null
    },

    getLikedPostsByUserId(userId: number | null) {
      if (!userId) {
        return []
      }

      return sortPosts(
        this.approvedPosts.filter((post) => {
          return post.likedUserIds.includes(userId)
        }),
        'newest',
      )
    },

    isPostLikedByUser(postId: number, userId: number | null) {
      if (!userId) {
        return false
      }

      const post = this.getPostById(postId)

      if (!post || post.status !== 'approved') {
        return false
      }

      return post.likedUserIds.includes(userId)
    },

    async togglePostLike(postId: number, userId: number | null) {
      this.clearMessages()

      if (!userId) {
        this.errorMessage = 'Чтобы поставить лайк, войдите в аккаунт.'
        return null
      }

      try {
        const wasLikedBefore = this.isPostLikedByUser(postId, userId)
        const updatedPost = await toggleSocialPostLike(postId, userId)

        if (!updatedPost) {
          this.errorMessage = 'Пост не найден.'
          return null
        }

        this.posts = this.posts.map((post) => {
          if (post.id !== postId) {
            return post
          }

          return updatedPost
        })

        this.successMessage = wasLikedBefore
          ? 'Лайк удален.'
          : 'Пост добавлен в понравившиеся.'

        return updatedPost
      } catch (error) {
        this.errorMessage = getErrorText(error)

        return null
      }
    },
  },
})

export type {
  CreateSocialPostPayload,
  SocialPost,
}