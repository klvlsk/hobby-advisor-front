import {
  mockSocialPosts,
  type PostStatus,
  type SocialPost,
} from '@/mock/posts'

const SOCIAL_POSTS_STORAGE_KEY = 'hobby-advisor-social-posts'
const REQUEST_DELAY = 300

export interface CreateSocialPostPayload {
  authorName: string
  authorUsername: string
  authorAvatar: string
  authorCity: string
  title: string
  text: string
  category: string
}

const wait = () => {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, REQUEST_DELAY)
  })
}

const isPostStatus = (value: unknown): value is PostStatus => {
  return value === 'pending' || value === 'approved' || value === 'rejected'
}

const normalizePost = (post: SocialPost): SocialPost => {
  return {
    ...post,
    authorCity: post.authorCity || 'Город не указан',
    status: isPostStatus(post.status) ? post.status : 'approved',
    likedUserIds: Array.isArray(post.likedUserIds) ? post.likedUserIds : [],
    commentsCount: typeof post.commentsCount === 'number' ? post.commentsCount : 0,
  }
}

const normalizePosts = (posts: SocialPost[]) => {
  return posts.map((post) => {
    return normalizePost(post)
  })
}

const getPostsFromStorage = () => {
  const savedPosts = localStorage.getItem(SOCIAL_POSTS_STORAGE_KEY)

  if (!savedPosts) {
    return null
  }

  try {
    const parsedPosts = JSON.parse(savedPosts)

    if (!Array.isArray(parsedPosts)) {
      localStorage.removeItem(SOCIAL_POSTS_STORAGE_KEY)
      return null
    }

    return normalizePosts(parsedPosts as SocialPost[])
  } catch {
    localStorage.removeItem(SOCIAL_POSTS_STORAGE_KEY)
    return null
  }
}

const savePostsToStorage = (posts: SocialPost[]) => {
  localStorage.setItem(SOCIAL_POSTS_STORAGE_KEY, JSON.stringify(posts))
}

const sortPostsByDate = (posts: SocialPost[]) => {
  return [...posts].sort((firstPost, secondPost) => {
    return new Date(secondPost.createdAt).getTime() - new Date(firstPost.createdAt).getTime()
  })
}

const getAllPosts = () => {
  const savedPosts = getPostsFromStorage()

  if (savedPosts) {
    savePostsToStorage(savedPosts)
    return savedPosts
  }

  savePostsToStorage(mockSocialPosts)

  return mockSocialPosts
}

const createPostId = (posts: SocialPost[]) => {
  const maxId = posts.reduce((currentMaxId, post) => {
    return Math.max(currentMaxId, post.id)
  }, 0)

  return maxId + 1
}

export const getSocialPosts = async () => {
  await wait()

  return sortPostsByDate(getAllPosts())
}

export const createSocialPost = async (payload: CreateSocialPostPayload) => {
  await wait()

  const posts = getAllPosts()

  const newPost: SocialPost = {
    id: createPostId(posts),
    authorName: payload.authorName,
    authorUsername: payload.authorUsername,
    authorAvatar: payload.authorAvatar,
    authorCity: payload.authorCity,
    title: payload.title,
    text: payload.text,
    category: payload.category,
    status: 'pending',
    createdAt: new Date().toISOString(),
    likedUserIds: [],
    commentsCount: 0,
  }

  const updatedPosts = [
    newPost,
    ...posts,
  ]

  savePostsToStorage(updatedPosts)

  return newPost
}

export const toggleSocialPostLike = async (
  postId: number,
  userId: number,
) => {
  await wait()

  const posts = getAllPosts()

  const targetPost = posts.find((post) => {
    return post.id === postId
  })

  if (!targetPost || targetPost.status !== 'approved') {
    return null
  }

  const isLiked = targetPost.likedUserIds.includes(userId)

  const updatedPosts = posts.map((post) => {
    if (post.id !== postId) {
      return post
    }

    if (isLiked) {
      return {
        ...post,
        likedUserIds: post.likedUserIds.filter((likedUserId) => {
          return likedUserId !== userId
        }),
      }
    }

    return {
      ...post,
      likedUserIds: [
        ...post.likedUserIds,
        userId,
      ],
    }
  })

  savePostsToStorage(updatedPosts)

  return updatedPosts.find((post) => {
    return post.id === postId
  }) || null
}

export const deleteSocialPost = async (
  postId: number,
  authorUsername: string,
) => {
  await wait()

  const posts = getAllPosts()

  const targetPost = posts.find((post) => {
    return post.id === postId
  })

  if (!targetPost) {
    return false
  }

  if (targetPost.authorUsername !== authorUsername) {
    return false
  }

  const updatedPosts = posts.filter((post) => {
    return post.id !== postId
  })

  savePostsToStorage(updatedPosts)

  return true
}

export type {
  PostStatus,
  SocialPost,
}