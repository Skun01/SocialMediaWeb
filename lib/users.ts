import { apiClient } from "./api-client"
import type { UserResponse, PaginatedApiResponse } from "./types"

export const usersService = {
  async searchUsers(name?: string, pageNumber = 1, pageSize = 20) {
    const params = new URLSearchParams()
    if (name) params.append("name", name)
    params.append("pageNumber", pageNumber.toString())
    params.append("pageSize", pageSize.toString())

    return apiClient.get<PaginatedApiResponse<UserResponse>>(`/users/search?${params.toString()}`)
  },

  async getUserById(userId: string) {
    return apiClient.get<UserResponse>(`/users/${userId}`)
  },

  async uploadAvatar(userId: string, file: File) {
    return apiClient.uploadFile(`/users/${userId}/avatar`, file)
  },
}
