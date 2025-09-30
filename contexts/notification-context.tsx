"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import type { NotificationResponse } from "@/lib/types"
import { notificationHub } from "@/lib/signalr"
import { authService } from "@/lib/auth"
import { notificationsService } from "@/lib/notifications"
import { useAuth } from "./auth-context"

interface NotificationContextType {
  isConnected: boolean
  unreadCount: number
  notifications: NotificationResponse[]
  refreshNotifications: () => Promise<void>
  markAsRead: (notificationId: string) => Promise<void>
  markAllAsRead: () => Promise<void>
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [isConnected, setIsConnected] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [notifications, setNotifications] = useState<NotificationResponse[]>([])
  const { user } = useAuth()

  const refreshNotifications = async () => {
    try {
      const [notifResponse, countResponse] = await Promise.all([
        notificationsService.getNotifications(),
        notificationsService.getUnreadCount(),
      ])
      setNotifications(notifResponse.data || [])
      setUnreadCount(countResponse.data?.count || 0)
    } catch (error) {
      console.error("[v0] Failed to refresh notifications:", error)
    }
  }

  useEffect(() => {
    const connectToHub = async () => {
      if (!user) return

      const token = authService.getToken()
      if (!token) return

      try {
        const connection = await notificationHub.connect("/notificationHub", token)
        setIsConnected(true)

        connection.on("ReceiveNotification", (notification: NotificationResponse) => {
          setNotifications((prev) => [notification, ...prev])
          setUnreadCount((prev) => prev + 1)
        })

        await refreshNotifications()
      } catch (error) {
        console.error("[v0] Failed to connect to notification hub:", error)
      }
    }

    connectToHub()

    return () => {
      notificationHub.disconnect()
      setIsConnected(false)
    }
  }, [user])

  const markAsRead = async (notificationId: string) => {
    try {
      await notificationsService.markAsRead(notificationId)
      setNotifications((prev) => prev.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n)))
      setUnreadCount((prev) => Math.max(0, prev - 1))
    } catch (error) {
      console.error("[v0] Failed to mark notification as read:", error)
    }
  }

  const markAllAsRead = async () => {
    try {
      await notificationsService.markAllAsRead()
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
      setUnreadCount(0)
    } catch (error) {
      console.error("[v0] Failed to mark all notifications as read:", error)
    }
  }

  return (
    <NotificationContext.Provider
      value={{
        isConnected,
        unreadCount,
        notifications,
        refreshNotifications,
        markAsRead,
        markAllAsRead,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error("useNotifications must be used within a NotificationProvider")
  }
  return context
}
