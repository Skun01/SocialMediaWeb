import { apiClient } from "./api-client"
import type { ConversationResponse, MessageResponse, CursorApiResponse } from "./types"

export const chatService = {
  async getConversations() {
    return apiClient.get<ConversationResponse[]>("/chat/conversations")
  },

  async getMessages(conversationId: string, cursor?: string, pageSize = 20) {
    const params = new URLSearchParams()
    if (cursor) params.append("cursor", cursor)
    params.append("pageSize", pageSize.toString())

    return apiClient.get<CursorApiResponse<MessageResponse>>(
      `/chat/conversations/${conversationId}/messages?${params.toString()}`,
    )
  },

  async createConversation(participantIds: string[]) {
    return apiClient.post<ConversationResponse>("/chat/conversations", { participantIds })
  },

  async sendMessage(conversationId: string, content: string, parentMessageId?: string) {
    return apiClient.post<MessageResponse>(`/chat/conversations/${conversationId}/messages`, {
      content,
      parentMessageId,
    })
  },
}
