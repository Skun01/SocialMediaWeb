"use client"

import { useState, useEffect, useRef } from "react"
import { formatDistanceToNow } from "date-fns"
import { vi } from "date-fns/locale"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { chatService } from "@/lib/chat"
import type { MessageResponse } from "@/lib/types"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface MessageListProps {
  conversationId: string
  onNewMessage?: (message: MessageResponse) => void
}

export function MessageList({ conversationId, onNewMessage }: MessageListProps) {
  const [messages, setMessages] = useState<MessageResponse[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const { toast } = useToast()
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    const loadMessages = async () => {
      setLoading(true)
      try {
        const response = await chatService.getMessages(conversationId)
        setMessages(response.data || [])
        setTimeout(scrollToBottom, 100)
      } catch (error: any) {
        toast({
          title: "Lỗi",
          description: error.message || "Không thể tải tin nhắn",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadMessages()
  }, [conversationId, toast])

  useEffect(() => {
    if (onNewMessage) {
      const handleNewMessage = (message: MessageResponse) => {
        setMessages((prev) => [...prev, message])
        setTimeout(scrollToBottom, 100)
      }
      onNewMessage(handleNewMessage)
    }
  }, [onNewMessage])

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (messages.length === 0) {
    return <p className="text-center text-muted-foreground py-8">Chưa có tin nhắn nào</p>
  }

  return (
    <div className="space-y-4">
      {messages.map((message) => {
        const isOwn = message.senderId === user?.id
        const timeAgo = formatDistanceToNow(new Date(message.timestamp), {
          addSuffix: true,
          locale: vi,
        })

        return (
          <div key={message.id} className={cn("flex gap-3", isOwn && "flex-row-reverse")}>
            <Avatar className="h-8 w-8">
              <AvatarImage src={undefined || "/placeholder.svg"} />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className={cn("flex flex-col gap-1 max-w-[70%]", isOwn && "items-end")}>
              <div
                className={cn(
                  "rounded-2xl px-4 py-2",
                  isOwn ? "bg-primary text-primary-foreground" : "bg-muted text-foreground",
                )}
              >
                <p className="text-sm whitespace-pre-wrap text-pretty leading-relaxed">{message.content}</p>
              </div>
              <span className="text-xs text-muted-foreground">{timeAgo}</span>
            </div>
          </div>
        )
      })}
      <div ref={messagesEndRef} />
    </div>
  )
}
