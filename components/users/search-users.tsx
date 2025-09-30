"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { UserCard } from "./user-card"
import { usersService } from "@/lib/users"
import { friendshipsService } from "@/lib/friendships"
import type { UserResponse } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"
import { Search, Loader2 } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export function SearchUsers() {
  const [query, setQuery] = useState("")
  const [users, setUsers] = useState<UserResponse[]>([])
  const [loading, setLoading] = useState(false)
  const [friendshipStatuses, setFriendshipStatuses] = useState<Record<string, string>>({})
  const { toast } = useToast()
  const { user: currentUser } = useAuth()

  useEffect(() => {
    const searchUsers = async () => {
      if (!query.trim()) {
        setUsers([])
        return
      }

      setLoading(true)
      try {
        const response = await usersService.searchUsers(query)
        const filteredUsers = response.data?.filter((u) => u.id !== currentUser?.id) || []
        setUsers(filteredUsers)

        // Load friendship statuses
        const statuses: Record<string, string> = {}
        await Promise.all(
          filteredUsers.map(async (user) => {
            try {
              const statusResponse = await friendshipsService.getFriendshipStatus(user.id)
              statuses[user.id] = statusResponse.data?.status || "None"
            } catch (error) {
              statuses[user.id] = "None"
            }
          }),
        )
        setFriendshipStatuses(statuses)
      } catch (error: any) {
        toast({
          title: "Lỗi",
          description: error.message || "Không thể tìm kiếm người dùng",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    const debounce = setTimeout(searchUsers, 300)
    return () => clearTimeout(debounce)
  }, [query, currentUser?.id, toast])

  const handleAction = async (userId: string, status: string) => {
    try {
      if (status === "None") {
        await friendshipsService.sendFriendRequest(userId)
        setFriendshipStatuses((prev) => ({ ...prev, [userId]: "RequestSent" }))
        toast({ title: "Đã gửi lời mời kết bạn" })
      } else if (status === "RequestReceived") {
        await friendshipsService.acceptFriendRequest(userId)
        setFriendshipStatuses((prev) => ({ ...prev, [userId]: "Friend" }))
        toast({ title: "Đã chấp nhận lời mời kết bạn" })
      } else if (status === "Friend") {
        if (confirm("Bạn có chắc muốn hủy kết bạn?")) {
          await friendshipsService.unfriend(userId)
          setFriendshipStatuses((prev) => ({ ...prev, [userId]: "None" }))
          toast({ title: "Đã hủy kết bạn" })
        }
      }
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể thực hiện thao tác",
        variant: "destructive",
      })
    }
  }

  const handleSecondaryAction = async (userId: string, status: string) => {
    try {
      if (status === "RequestSent") {
        // Cancel sent request by declining it
        await friendshipsService.declineFriendRequest(userId)
        setFriendshipStatuses((prev) => ({ ...prev, [userId]: "None" }))
        toast({ title: "Đã hủy lời mời kết bạn" })
      } else if (status === "RequestReceived") {
        // Decline received request
        await friendshipsService.declineFriendRequest(userId)
        setFriendshipStatuses((prev) => ({ ...prev, [userId]: "None" }))
        toast({ title: "Đã từ chối lời mời kết bạn" })
      }
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể thực hiện thao tác",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Tìm kiếm người dùng..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {loading && (
        <div className="flex justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {!loading && users.length > 0 && (
        <div className="space-y-2">
          {users.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              friendshipStatus={friendshipStatuses[user.id] as any}
              onAction={() => handleAction(user.id, friendshipStatuses[user.id])}
              onSecondaryAction={
                friendshipStatuses[user.id] === "RequestSent" ||
                friendshipStatuses[user.id] === "RequestReceived"
                  ? () => handleSecondaryAction(user.id, friendshipStatuses[user.id])
                  : undefined
              }
              showDeclineButton={friendshipStatuses[user.id] === "RequestReceived"}
            />
          ))}
        </div>
      )}

      {!loading && query && users.length === 0 && (
        <p className="text-center text-muted-foreground py-8">Không tìm thấy người dùng nào</p>
      )}
    </div>
  )
}
