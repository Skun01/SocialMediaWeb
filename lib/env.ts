// Environment variables configuration
export const env = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/v1",
  signalrHubUrl: process.env.NEXT_PUBLIC_SIGNALR_HUB_URL || "http://localhost:5000",
}
