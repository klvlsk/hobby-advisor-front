import type { SocialPost } from '@/mock/posts'

export type PostSortOption =
  | 'newest'
  | 'oldest'
  | 'most-liked'

export const postSortLabels: Record<PostSortOption, string> = {
  newest: 'Самые новые',
  oldest: 'Самые старые',
  'most-liked': 'Самые залайканные',
}

const getPostDateTime = (post: SocialPost) => {
  return new Date(post.createdAt).getTime()
}

const getPostLikesCount = (post: SocialPost) => {
  return post.likedUserIds.length
}

export const sortPosts = (
  posts: SocialPost[],
  sortOption: PostSortOption,
) => {
  const preparedPosts = [...posts]

  if (sortOption === 'oldest') {
    return preparedPosts.sort((firstPost, secondPost) => {
      return getPostDateTime(firstPost) - getPostDateTime(secondPost)
    })
  }

  if (sortOption === 'most-liked') {
    return preparedPosts.sort((firstPost, secondPost) => {
      const likesDifference = getPostLikesCount(secondPost) - getPostLikesCount(firstPost)

      if (likesDifference !== 0) {
        return likesDifference
      }

      return getPostDateTime(secondPost) - getPostDateTime(firstPost)
    })
  }

  return preparedPosts.sort((firstPost, secondPost) => {
    return getPostDateTime(secondPost) - getPostDateTime(firstPost)
  })
}