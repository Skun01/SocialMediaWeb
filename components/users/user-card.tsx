"use client"

import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { UserResponse } from "@/lib/types"
import { UserPlus, UserCheck, Clock, UserMinus, X } from "lucide-react"

interface UserCardProps {
  user: UserResponse
  friendshipStatus?: "None" | "Friend" | "RequestSent" | "RequestReceived"
  onAction?: () => void
  onSecondaryAction?: () => void
  showDeclineButton?: boolean
}

export function UserCard({
  user,
  friendshipStatus = "None",
  onAction,
  onSecondaryAction,
  showDeclineButton = false,
}: UserCardProps) {
  const getActionButtons = () => {
    switch (friendshipStatus) {
      case "Friend":
        return (
          <Button variant="outline" size="sm" onClick={onAction}>
            <UserCheck className="mr-2 h-4 w-4" />
            Bạn bè
          </Button>
        )
      case "RequestSent":
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>
              <Clock className="mr-2 h-4 w-4" />
              Đã gửi
            </Button>
            {onSecondaryAction && (
              <Button variant="ghost" size="sm" onClick={onSecondaryAction}>
                <X className="mr-2 h-4 w-4" />
                Hủy
              </Button>
            )}
          </div>
        )

      case "RequestReceived":
        return (
          <div className="flex gap-2">
            <Button size="sm" onClick={onAction}>
              <UserCheck className="mr-2 h-4 w-4" />
              Chấp nhận
            </Button>
            {showDeclineButton && onSecondaryAction && (
              <Button variant="outline" size="sm" onClick={onSecondaryAction}>
                <X className="mr-2 h-4 w-4" />
                Từ chối
              </Button>
            )}
          </div>
        )
      default:
        return (
          <Button size="sm" onClick={onAction}>
            <UserPlus className="mr-2 h-4 w-4" />
            Kết bạn
          </Button>
        )
    }
  }

  return (
    <Card>
      <CardContent className="flex items-center justify-between p-4">
        <Link href={`/profile/${user.id}`} className="flex items-center gap-3 flex-1">
          <Avatar className="h-12 w-12">
            <AvatarImage src={user.profilePictureUrl || undefined} />
            <AvatarFallback>
              {user.firstName[0]}
              {user.lastName[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-semibold">
              {user.firstName} {user.lastName}
            </span>
            <span className="text-sm text-muted-foreground">@{user.userName}</span>
          </div>
        </Link>
        {getActionButtons()}
      </CardContent>
    </Card>
  )
}
