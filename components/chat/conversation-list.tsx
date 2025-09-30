"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { vi } from "date-fns/locale"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { chatService } from "@/lib/chat"
import type { ConversationResponse } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"
import { Loader2, MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface ConversationListProps {
  selectedId?: string
}

export function ConversationList({ selectedId }: ConversationListProps) {
  const [conversations, setConversations] = useState<ConversationResponse[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    const loadConversations = async () => {
      setLoading(true)
      try {
        const response = await chatService.getConversations()
        setConversations(response.data || [])
      } catch (error: any) {
        toast({
          title: "Lỗi",
          description: error.message || "Không thể tải danh sách cuộc trò chuyện",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadConversations()
  }, [toast])

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (conversations.length === 0) {
    return (
      <div className="text-center py-12">
        <MessageCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <p className="text-muted-foreground">Chưa có cuộc trò chuyện nào</p>
        <p className="text-sm text-muted-foreground mt-2">Hãy bắt đầu trò chuyện với bạn bè!</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {conversations.map((conversation) => {
        const isSelected = selectedId === conversation.id
        const lastMessageTime = conversation.lastMessage
          ? formatDistanceToNow(new Date(conversation.lastMessage.timestamp), {
              addSuffix: true,
              locale: vi,
            })
          : null

        return (
          <Link key={conversation.id} href={`/messages/${conversation.id}`}>
            <Card className={cn("transition-colors hover:bg-accent", isSelected && "bg-accent")}>
              <CardContent className="flex items-center gap-3 p-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={undefined || "/placeholder.svg"} />
                  <AvatarFallback>{conversation.displayName[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold truncate">{conversation.displayName}</h3>
                    {lastMessageTime && <span className="text-xs text-muted-foreground">{lastMessageTime}</span>}
                  </div>
                  {conversation.lastMessage && (
                    <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage.content}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
