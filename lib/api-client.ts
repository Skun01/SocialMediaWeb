import type { ApiResponse } from "./types"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/v1"

class ApiClient {
  private getAuthHeader(): HeadersInit {
    const token = localStorage.getItem("accessToken")
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`

    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...this.getAuthHeader(),
        ...options.headers,
      },
    })

    const data = await response.json()

    if (!data.success) {
      throw new Error(data.errors?.[0] || data.message || "An error occurred")
    }

    return data
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: "GET" })
  }

  async post<T>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: body ? JSON.stringify(body) : undefined,
    })
  }

  async put<T>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: body ? JSON.stringify(body) : undefined,
    })
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: "DELETE" })
  }

  async uploadFile(endpoint: string, file: File): Promise<ApiResponse<{ url: string }>> {
    const formData = new FormData()
    formData.append("file", file)

    const url = `${API_BASE_URL}${endpoint}`
    const response = await fetch(url, {
      method: "POST",
      headers: this.getAuthHeader(),
      body: formData,
    })

    const data = await response.json()

    if (!data.success) {
      throw new Error(data.errors?.[0] || data.message || "Upload failed")
    }

    return data
  }
}

export const apiClient = new ApiClient()
