"use client"

import { useState, useEffect } from "react"
import { AppLayout } from "@/components/layout/app-layout"
import { PostCard } from "@/components/posts/post-card"
import { CommentList } from "@/components/comments/comment-list"
import { postsService } from "@/lib/posts"
import type { PostResponse } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"
import { Loader2, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PostDetailPage({ params }: { params: { postId: string } }) {
  const [post, setPost] = useState<PostResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    const loadPost = async () => {
      setLoading(true)
      try {
        const response = await postsService.getPostById(params.postId)
        setPost(response.data)
      } catch (error: any) {
        toast({
          title: "Lỗi",
          description: error.message || "Không thể tải bài viết",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadPost()
  }, [params.postId, toast])

  if (loading) {
    return (
      <AppLayout>
        <div className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AppLayout>
    )
  }

  if (!post) {
    return (
      <AppLayout>
        <div className="space-y-4">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Quay lại
            </Button>
          </Link>
          <p className="text-center text-muted-foreground py-8">Không tìm thấy bài viết</p>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <Link href="/">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Quay lại
          </Button>
        </Link>

        <PostCard post={post} />

        <CommentList postId={params.postId} />
      </div>
    </AppLayout>
  )
}
