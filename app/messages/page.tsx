import { AppLayout } from "@/components/layout/app-layout"
import { ConversationList } from "@/components/chat/conversation-list"

export default function MessagesPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Tin nhắn</h1>
        <ConversationList />
      </div>
    </AppLayout>
  )
}
