"use client"

import { useState, useEffect } from "react"
import { AppLayout } from "@/components/layout/app-layout"
import { MessageList } from "@/components/chat/message-list"
import { MessageInput } from "@/components/chat/message-input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { chatService } from "@/lib/chat"
import type { ConversationResponse, MessageResponse } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"

export default function ConversationPage({ params }: { params: { conversationId: string } }) {
  const [conversation, setConversation] = useState<ConversationResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [messageCallback, setMessageCallback] = useState<((message: MessageResponse) => void) | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    const loadConversation = async () => {
      setLoading(true)
      try {
        const response = await chatService.getConversations()
        const conv = response.data?.find((c) => c.id === params.conversationId)
        setConversation(conv || null)
      } catch (error: any) {
        toast({
          title: "Lỗi",
          description: error.message || "Không thể tải cuộc trò chuyện",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadConversation()
  }, [params.conversationId, toast])

  if (loading) {
    return (
      <AppLayout>
        <div className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AppLayout>
    )
  }

  if (!conversation) {
    return (
      <AppLayout>
        <div className="space-y-4">
          <Link href="/messages">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Quay lại
            </Button>
          </Link>
          <p className="text-center text-muted-foreground py-8">Không tìm thấy cuộc trò chuyện</p>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="space-y-4">
        <Link href="/messages">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Quay lại
          </Button>
        </Link>

        <Card>
          <CardHeader className="border-b">
            <CardTitle>{conversation.displayName}</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            <div className="min-h-[400px] max-h-[500px] overflow-y-auto">
              <MessageList conversationId={params.conversationId} onNewMessage={setMessageCallback} />
            </div>
            <MessageInput conversationId={params.conversationId} />
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
