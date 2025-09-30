"use client"

import { useState } from "react"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { vi } from "date-fns/locale"
import { Heart, MessageCircle, MoreHorizontal, Trash2, Edit } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { PostResponse } from "@/lib/types"
import { postsService } from "@/lib/posts"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface PostCardProps {
  post: PostResponse
  onPostDeleted?: () => void
  onPostUpdated?: () => void
}

export function PostCard({ post, onPostDeleted, onPostUpdated }: PostCardProps) {
  const { user } = useAuth()
  const { toast } = useToast()
  const [isLiked, setIsLiked] = useState(post.isLikedByMe)
  const [likeCount, setLikeCount] = useState(post.likeCount)
  const [isLiking, setIsLiking] = useState(false)

  const isOwner = user?.id === post.authorId

  const handleLike = async () => {
    if (isLiking) return

    setIsLiking(true)
    const previousLiked = isLiked
    const previousCount = likeCount

    // Optimistic update
    setIsLiked(!isLiked)
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1)

    try {
      if (isLiked) {
        await postsService.unlikePost(post.id)
      } else {
        await postsService.likePost(post.id)
      }
    } catch (error: any) {
      // Revert on error
      setIsLiked(previousLiked)
      setLikeCount(previousCount)
      toast({
        title: "Lỗi",
        description: error.message || "Không thể thực hiện thao tác",
        variant: "destructive",
      })
    } finally {
      setIsLiking(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm("Bạn có chắc muốn xóa bài viết này?")) return

    try {
      await postsService.deletePost(post.id)
      toast({
        title: "Thành công",
        description: "Đã xóa bài viết",
      })
      onPostDeleted?.()
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể xóa bài viết",
        variant: "destructive",
      })
    }
  }

  const timeAgo = formatDistanceToNow(new Date(post.createdAt), {
    addSuffix: true,
    locale: vi,
  })

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
        <div className="flex items-start gap-3">
          <Link href={`/profile/${post.authorId}`}>
            <Avatar className="h-10 w-10">
              <AvatarImage src={post.authorAvatar || undefined} />
              <AvatarFallback>{post.authorName[0]}</AvatarFallback>
            </Avatar>
          </Link>
          <div className="flex flex-col">
            <Link href={`/profile/${post.authorId}`} className="font-semibold hover:underline">
              {post.authorName}
            </Link>
            <span className="text-sm text-muted-foreground">{timeAgo}</span>
          </div>
        </div>

        {isOwner && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onPostUpdated}>
                <Edit className="mr-2 h-4 w-4" />
                Chỉnh sửa
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleDelete} className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Xóa
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </CardHeader>

      <CardContent className="pb-3">
        <p className="whitespace-pre-wrap text-pretty leading-relaxed">{post.content}</p>

        {post.files && post.files.length > 0 && (
          <div className="mt-3 grid gap-2">
            {post.files.map((file) => (
              <img
                key={file.id}
                src={file.url || "/placeholder.svg"}
                alt="Post attachment"
                className="rounded-lg w-full object-cover max-h-96"
              />
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="flex items-center gap-4 pt-3 border-t">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLike}
          disabled={isLiking}
          className={cn("gap-2", isLiked && "text-red-500")}
        >
          <Heart className={cn("h-5 w-5", isLiked && "fill-current")} />
          <span>{likeCount}</span>
        </Button>

        <Link href={`/posts/${post.id}`}>
          <Button variant="ghost" size="sm" className="gap-2">
            <MessageCircle className="h-5 w-5" />
            <span>{post.commentCount}</span>
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
