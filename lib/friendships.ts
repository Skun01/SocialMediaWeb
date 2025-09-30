import { apiClient } from "./api-client"
import type { UserResponse, FriendshipStatusResponse } from "./types"

export const friendshipsService = {
  async sendFriendRequest(receiverId: string) {
    return apiClient.post(`/friendships/request/${receiverId}`)
  },

  async acceptFriendRequest(senderId: string) {
    return apiClient.put(`/friendships/accept/${senderId}`)
  },

  async declineFriendRequest(senderId: string) {
    return apiClient.delete(`/friendships/decline/${senderId}`)
  },

  async unfriend(friendId: string) {
    return apiClient.delete(`/friendships/${friendId}`)
  },

  async getFriends() {
    return apiClient.get<UserResponse[]>("/friendships")
  },

  async getReceivedRequests() {
    return apiClient.get<UserResponse[]>("/friendships/requests/received")
  },

  async getSentRequests() {
    return apiClient.get<UserResponse[]>("/friendships/requests/sent")
  },

  async getFriendshipStatus(userId: string) {
    return apiClient.get<FriendshipStatusResponse>(`/friendships/status/${userId}`)
  },
}
