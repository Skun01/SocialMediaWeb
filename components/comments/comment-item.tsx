"use client"

import { useState } from "react"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { vi } from "date-fns/locale"
import { Heart, MessageCircle, MoreHorizontal, Trash2, Edit } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { CommentResponse } from "@/lib/types"
import { commentsService } from "@/lib/comments"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface CommentItemProps {
  comment: CommentResponse
  onDeleted?: () => void
  onReplyAdded?: () => void
  level?: number
}

export function CommentItem({ comment, onDeleted, onReplyAdded, level = 0 }: CommentItemProps) {
  const { user } = useAuth()
  const { toast } = useToast()
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(comment.likeCount)
  const [showReplyForm, setShowReplyForm] = useState(false)
  const [showReplies, setShowReplies] = useState(false)
  const [replies, setReplies] = useState<CommentResponse[]>([])
  const [replyContent, setReplyContent] = useState("")
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState(comment.content)
  const [submitting, setSubmitting] = useState(false)

  const isOwner = user?.id === comment.userId

  const handleLike = async () => {
    const previousLiked = isLiked
    const previousCount = likeCount

    setIsLiked(!isLiked)
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1)

    try {
      if (isLiked) {
        await commentsService.unlikeComment(comment.id)
      } else {
        await commentsService.likeComment(comment.id)
      }
    } catch (error: any) {
      setIsLiked(previousLiked)
      setLikeCount(previousCount)
      toast({
        title: "Lỗi",
        description: error.message || "Không thể thực hiện thao tác",
        variant: "destructive",
      })
    }
  }

  const handleDelete = async () => {
    if (!confirm("Bạn có chắc muốn xóa bình luận này?")) return

    try {
      await commentsService.deleteComment(comment.id)
      toast({ title: "Đã xóa bình luận" })
      onDeleted?.()
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể xóa bình luận",
        variant: "destructive",
      })
    }
  }

  const handleUpdate = async () => {
    if (!editContent.trim()) return

    setSubmitting(true)
    try {
      await commentsService.updateComment(comment.id, { content: editContent })
      toast({ title: "Đã cập nhật bình luận" })
      setIsEditing(false)
      comment.content = editContent
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể cập nhật bình luận",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const handleReply = async () => {
    if (!replyContent.trim()) return

    setSubmitting(true)
    try {
      await commentsService.replyToComment(comment.id, { content: replyContent })
      toast({ title: "Đã thêm trả lời" })
      setReplyContent("")
      setShowReplyForm(false)
      loadReplies()
      onReplyAdded?.()
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể thêm trả lời",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const loadReplies = async () => {
    try {
      const response = await commentsService.getCommentReplies(comment.id)
      setReplies(response.data || [])
      setShowReplies(true)
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể tải trả lời",
        variant: "destructive",
      })
    }
  }

  const timeAgo = formatDistanceToNow(new Date(comment.createdAt), {
    addSuffix: true,
    locale: vi,
  })

  return (
    <div className={cn("space-y-3", level > 0 && "ml-8")}>
      <div className="flex gap-3">
        <Link href={`/profile/${comment.userId}`}>
          <Avatar className="h-8 w-8">
            <AvatarImage src={comment.userAvatar || undefined} />
            <AvatarFallback>{comment.userName?.[0] || "U"}</AvatarFallback>
          </Avatar>
        </Link>

        <div className="flex-1 space-y-2">
          <div className="bg-muted rounded-lg px-3 py-2">
            <div className="flex items-center justify-between mb-1">
              <Link href={`/profile/${comment.userId}`} className="font-semibold text-sm hover:underline">
                {comment.userName || "Unknown User"}
              </Link>
              {isOwner && !isEditing && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                      <MoreHorizontal className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setIsEditing(true)}>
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
            </div>

            {isEditing ? (
              <div className="space-y-2">
                <Textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="min-h-[60px] resize-none"
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleUpdate} disabled={submitting}>
                    {submitting ? "Đang lưu..." : "Lưu"}
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>
                    Hủy
                  </Button>
                </div>
              </div>
            ) : (
              <p className="text-sm whitespace-pre-wrap text-pretty leading-relaxed">{comment.content}</p>
            )}
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>{timeAgo}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={cn("h-6 px-2", isLiked && "text-red-500")}
            >
              <Heart className={cn("h-3 w-3 mr-1", isLiked && "fill-current")} />
              {likeCount > 0 && likeCount}
            </Button>
            {level < 2 && (
              <Button variant="ghost" size="sm" onClick={() => setShowReplyForm(!showReplyForm)} className="h-6 px-2">
                <MessageCircle className="h-3 w-3 mr-1" />
                Trả lời
              </Button>
            )}
            {comment.replyCount > 0 && !showReplies && (
              <Button variant="ghost" size="sm" onClick={loadReplies} className="h-6 px-2">
                Xem {comment.replyCount} trả lời
              </Button>
            )}
          </div>

          {showReplyForm && (
            <div className="space-y-2">
              <Textarea
                placeholder="Viết trả lời..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                className="min-h-[60px] resize-none"
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={handleReply} disabled={submitting}>
                  {submitting ? "Đang gửi..." : "Gửi"}
                </Button>
                <Button size="sm" variant="outline" onClick={() => setShowReplyForm(false)}>
                  Hủy
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showReplies && replies.length > 0 && (
        <div className="space-y-3">
          {replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              onDeleted={loadReplies}
              onReplyAdded={loadReplies}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}
