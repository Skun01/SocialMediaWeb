"use client"

import { NotificationItem } from "./notification-item"
import { Button } from "@/components/ui/button"
import { useNotifications } from "@/contexts/notification-context"
import { CheckCheck } from "lucide-react"

export function NotificationList() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications()

  if (notifications.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Chưa có thông báo nào</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {unreadCount > 0 && (
        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">{unreadCount} thông báo chưa đọc</p>
          <Button variant="ghost" size="sm" onClick={markAllAsRead}>
            <CheckCheck className="mr-2 h-4 w-4" />
            Đánh dấu tất cả đã đọc
          </Button>
        </div>
      )}

      <div className="space-y-2">
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onRead={() => !notification.isRead && markAsRead(notification.id)}
          />
        ))}
      </div>
    </div>
  )
}
