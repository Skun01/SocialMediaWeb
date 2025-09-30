import { apiClient } from "./api-client"
import type { NotificationResponse, CursorApiResponse } from "./types"

export const notificationsService = {
  async getNotifications(cursor?: string, pageSize = 20) {
    const params = new URLSearchParams()
    if (cursor) params.append("cursor", cursor)
    params.append("pageSize", pageSize.toString())

    return apiClient.get<CursorApiResponse<NotificationResponse>>(`/notifications?${params.toString()}`)
  },

  async getUnreadCount() {
    return apiClient.get<{ count: number }>("/notifications/unread")
  },

  async markAsRead(notificationId: string) {
    return apiClient.put(`/notifications/${notificationId}`)
  },

  async markAllAsRead() {
    return apiClient.put<{ notificationChangedNumber: number }>("/notifications/read-all")
  },
}
