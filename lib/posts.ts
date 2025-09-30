import { apiClient } from "./api-client"
import type { PostResponse, CreatePostRequest, UpdatePostRequest, CursorApiResponse } from "./types"

export const postsService = {
  async getFeed(cursor?: string, pageSize = 10) {
    const params = new URLSearchParams()
    if (cursor) params.append("cursor", cursor)
    params.append("pageSize", pageSize.toString())

    // Note: Assuming feed endpoint exists, adjust if different
    const response = await apiClient.get<any>(`/posts?${params.toString()}`)

    // Transform response to match CursorApiResponse structure
    return {
      ...response,
      data: response.data || [],
      cursor: {
        nextCursor: response.cursor?.nextCursor || null,
        hasNextPage: response.cursor?.hasNextPage || false,
      },
    }
  },

  async getPostById(postId: string) {
    return apiClient.get<PostResponse>(`/posts/${postId}`)
  },

  async getUserPosts(userId: string, cursor?: string, pageSize = 10) {
    const params = new URLSearchParams()
    if (cursor) params.append("cursor", cursor)
    params.append("pageSize", pageSize.toString())

    return apiClient.get<CursorApiResponse<PostResponse>>(`/users/${userId}/posts?${params.toString()}`)
  },

  async createPost(data: CreatePostRequest) {
    return apiClient.post<PostResponse>("/posts", data)
  },

  async updatePost(postId: string, data: UpdatePostRequest) {
    return apiClient.put<PostResponse>(`/posts/${postId}`, data)
  },

  async deletePost(postId: string) {
    return apiClient.delete(`/posts/${postId}`)
  },

  async likePost(postId: string) {
    return apiClient.post(`/posts/${postId}/likes`)
  },

  async unlikePost(postId: string) {
    return apiClient.delete(`/posts/${postId}/likes`)
  },
}
