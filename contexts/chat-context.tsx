"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import type { MessageResponse } from "@/lib/types"
import { chatHub } from "@/lib/signalr"
import { authService } from "@/lib/auth"
import { useAuth } from "./auth-context"

interface ChatContextType {
  isConnected: boolean
  onMessageReceived: (callback: (message: MessageResponse) => void) => void
  sendMessage: (conversationId: string, content: string) => Promise<void>
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export function ChatProvider({ children }: { children: ReactNode }) {
  const [isConnected, setIsConnected] = useState(false)
  const { user } = useAuth()
  const [messageCallbacks, setMessageCallbacks] = useState<Array<(message: MessageResponse) => void>>([])

  useEffect(() => {
    const connectToHub = async () => {
      if (!user) return

      const token = authService.getToken()
      if (!token) return

      try {
        const connection = await chatHub.connect("/chatHub", token)
        setIsConnected(true)

        connection.on("ReceiveMessage", (message: MessageResponse) => {
          messageCallbacks.forEach((callback) => callback(message))
        })
      } catch (error) {
        console.error("[v0] Failed to connect to chat hub:", error)
      }
    }

    connectToHub()

    return () => {
      chatHub.disconnect()
      setIsConnected(false)
    }
  }, [user])

  const onMessageReceived = (callback: (message: MessageResponse) => void) => {
    setMessageCallbacks((prev) => [...prev, callback])
  }

  const sendMessage = async (conversationId: string, content: string) => {
    const connection = chatHub.getConnection()
    if (connection) {
      await connection.invoke("SendMessage", conversationId, content)
    }
  }

  return <ChatContext.Provider value={{ isConnected, onMessageReceived, sendMessage }}>{children}</ChatContext.Provider>
}

export function useChat() {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error("useChat must be used within a ChatProvider")
  }
  return context
}
