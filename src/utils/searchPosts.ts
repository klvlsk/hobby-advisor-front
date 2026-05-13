import type { SocialPost } from '@/mock/posts'

const normalizeText = (value: string) => {
  return value.trim().toLowerCase()
}

export const searchPosts = (
  posts: SocialPost[],
  searchQuery: string,
) => {
  const preparedQuery = normalizeText(searchQuery)

  if (!preparedQuery) {
    return posts
  }

  return posts.filter((post) => {
    const searchableText = [
      post.title,
      post.text,
      post.category,
      post.authorName,
      post.authorUsername,
    ]
      .map((value) => {
        return normalizeText(value)
      })
      .join(' ')

    return searchableText.includes(preparedQuery)
  })
}