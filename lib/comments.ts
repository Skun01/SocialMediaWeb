import { apiClient } from "./api-client"
import type { CommentResponse, CreateCommentRequest, UpdateCommentRequest } from "./types"

export const commentsService = {
  async getPostComments(postId: string) {
    return apiClient.get<CommentResponse[]>(`/posts/${postId}/comments`)
  },

  async createComment(postId: string, data: CreateCommentRequest) {
    return apiClient.post<CommentResponse>(`/posts/${postId}/comments`, data)
  },

  async getCommentReplies(commentId: string) {
    return apiClient.get<CommentResponse[]>(`/comments/${commentId}/replies`)
  },

  async replyToComment(commentId: string, data: CreateCommentRequest) {
    return apiClient.post<CommentResponse>(`/comments/${commentId}/replies`, data)
  },

  async updateComment(commentId: string, data: UpdateCommentRequest) {
    return apiClient.put<CommentResponse>(`/comments/${commentId}`, data)
  },

  async deleteComment(commentId: string) {
    return apiClient.delete(`/comments/${commentId}`)
  },

  async likeComment(commentId: string) {
    return apiClient.post(`/comments/${commentId}/likes`)
  },

  async unlikeComment(commentId: string) {
    return apiClient.delete(`/comments/${commentId}/likes`)
  },
}
