import { AppLayout } from "@/components/layout/app-layout"
import { NotificationList } from "@/components/notifications/notification-list"

export default function NotificationsPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Thông báo</h1>
        <NotificationList />
      </div>
    </AppLayout>
  )
}
