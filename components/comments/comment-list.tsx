"use client"

import { useState, useEffect } from "react"
import { CommentItem } from "./comment-item"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { commentsService } from "@/lib/comments"
import type { CommentResponse } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"
import { Loader2 } from "lucide-react"

interface CommentListProps {
  postId: string
}

export function CommentList({ postId }: CommentListProps) {
  const [comments, setComments] = useState<CommentResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [newComment, setNewComment] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()

  const loadComments = async () => {
    setLoading(true)
    try {
      const response = await commentsService.getPostComments(postId)
      setComments(response.data || [])
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể tải bình luận",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadComments()
  }, [postId])

  const handleSubmit = async () => {
    if (!newComment.trim()) return

    setSubmitting(true)
    try {
      await commentsService.createComment(postId, { content: newComment })
      toast({ title: "Đã thêm bình luận" })
      setNewComment("")
      loadComments()
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể thêm bình luận",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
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
    <div className="space-y-6">
      <div className="space-y-3">
        <h3 className="font-semibold">Bình luận</h3>
        <div className="space-y-2">
          <Textarea
            placeholder="Viết bình luận..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="min-h-[80px] resize-none"
          />
          <div className="flex justify-end">
            <Button onClick={handleSubmit} disabled={submitting || !newComment.trim()}>
              {submitting ? "Đang gửi..." : "Gửi bình luận"}
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} onDeleted={loadComments} onReplyAdded={loadComments} />
          ))
        ) : (
          <p className="text-center text-muted-foreground py-8">Chưa có bình luận nào</p>
        )}
      </div>
    </div>
  )
}
