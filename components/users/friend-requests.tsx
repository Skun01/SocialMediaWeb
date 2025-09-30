"use client"

import { useState, useEffect } from "react"
import { UserCard } from "./user-card"
import { friendshipsService } from "@/lib/friendships"
import type { UserResponse } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"
import { Loader2 } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function FriendRequests() {
  const [receivedRequests, setReceivedRequests] = useState<UserResponse[]>([])
  const [sentRequests, setSentRequests] = useState<UserResponse[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  const loadRequests = async () => {
    setLoading(true)
    try {
      const [received, sent] = await Promise.all([
        friendshipsService.getReceivedRequests(),
        friendshipsService.getSentRequests(),
      ])
      setReceivedRequests(received.data || [])
      setSentRequests(sent.data || [])
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể tải lời mời kết bạn",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRequests()
  }, [])

  const handleAccept = async (userId: string) => {
    try {
      await friendshipsService.acceptFriendRequest(userId)
      toast({ title: "Đã chấp nhận lời mời kết bạn" })
      loadRequests()
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể chấp nhận lời mời",
        variant: "destructive",
      })
    }
  }

  const handleDecline = async (userId: string) => {
    try {
      await friendshipsService.declineFriendRequest(userId)
      toast({ title: "Đã từ chối lời mời kết bạn" })
      loadRequests()
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể từ chối lời mời",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <Tabs defaultValue="received" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="received">
          Đã nhận {receivedRequests.length > 0 && `(${receivedRequests.length})`}
        </TabsTrigger>
        <TabsTrigger value="sent">Đã gửi {sentRequests.length > 0 && `(${sentRequests.length})`}</TabsTrigger>
      </TabsList>

      <TabsContent value="received" className="space-y-2 mt-4">
        {receivedRequests.length > 0 ? (
          receivedRequests.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              friendshipStatus="RequestReceived"
              onAction={() => handleAccept(user.id)}
              onSecondaryAction={() => handleDecline(user.id)}
              showDeclineButton={true}
            />
          ))
        ) : (
          <p className="text-center text-muted-foreground py-8">Không có lời mời kết bạn nào</p>
        )}
      </TabsContent>

      <TabsContent value="sent" className="space-y-2 mt-4">
        {sentRequests.length > 0 ? (
          sentRequests.map((user) => <UserCard key={user.id} user={user} friendshipStatus="RequestSent" />)
        ) : (
          <p className="text-center text-muted-foreground py-8">Bạn chưa gửi lời mời kết bạn nào</p>
        )}
      </TabsContent>
    </Tabs>
  )
}
