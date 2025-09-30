import { apiClient } from "./api-client"
import type { UserResponse, LoginRequest, RegisterRequest } from "./types"

export const authService = {
  async login(credentials: LoginRequest) {
    const response = await apiClient.post<{ accessToken: string }>("/auth/login", credentials)
    if (response.data?.accessToken) {
      localStorage.setItem("accessToken", response.data.accessToken)
    }
    return response
  },

  async register(data: RegisterRequest) {
    return apiClient.post("/auth/register", data)
  },

  async getCurrentUser() {
    return apiClient.get<UserResponse>("/auth/me")
  },

  async forgotPassword(email: string) {
    return apiClient.post("/auth/forgot-password", { email })
  },

  async resetPassword(publicId: string, token: string, newPassword: string) {
    return apiClient.post("/auth/reset-password", { publicId, token, newPassword })
  },

  logout() {
    localStorage.removeItem("accessToken")
  },

  getToken() {
    return localStorage.getItem("accessToken")
  },

  isAuthenticated() {
    return !!this.getToken()
  },
}
