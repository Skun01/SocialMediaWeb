"use client"

import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { vi } from "date-fns/locale"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import type { NotificationResponse } from "@/lib/types"
import { cn } from "@/lib/utils"
import { Heart, MessageCircle, UserPlus, UserCheck } from "lucide-react"

interface NotificationItemProps {
  notification: NotificationResponse
  onRead?: () => void
}

export function NotificationItem({ notification, onRead }: NotificationItemProps) {
  const timeAgo = formatDistanceToNow(new Date(notification.createdAt), {
    addSuffix: true,
    locale: vi,
  })

  const getIcon = () => {
    switch (notification.type) {
      case "NewLikeOnPost":
        return <Heart className="h-4 w-4 text-red-500" />
      case "NewCommentOnPost":
        return <MessageCircle className="h-4 w-4 text-blue-500" />
      case "NewFriendRequest":
        return <UserPlus className="h-4 w-4 text-green-500" />
      case "FriendRequestAccepted":
        return <UserCheck className="h-4 w-4 text-green-500" />
      default:
        return null
    }
  }

  return (
    <Link href={notification.link} onClick={onRead}>
      <Card className={cn("transition-colors hover:bg-accent", !notification.isRead && "bg-accent/50")}>
        <CardContent className="flex items-start gap-3 p-4">
          <Avatar className="h-10 w-10">
            <AvatarImage src={notification.triggeredByUser.profilePictureUrl || undefined} />
            <AvatarFallback>
              {notification.triggeredByUser.firstName[0]}
              {notification.triggeredByUser.lastName[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2">
              <div className="flex-1">
                <p className="text-sm leading-relaxed">
                  <span className="font-semibold">
                    {notification.triggeredByUser.firstName} {notification.triggeredByUser.lastName}
                  </span>{" "}
                  {notification.message}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{timeAgo}</p>
              </div>
              <div className="shrink-0">{getIcon()}</div>
            </div>
          </div>
          {!notification.isRead && <div className="h-2 w-2 rounded-full bg-primary shrink-0 mt-2" />}
        </CardContent>
      </Card>
    </Link>
  )
}
