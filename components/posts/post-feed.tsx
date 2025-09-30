"use client"

import { useState, useEffect, useCallback } from "react"
import { PostCard } from "./post-card"
import { CreatePostDialog } from "./create-post-dialog"
import type { PostResponse } from "@/lib/types"
import { postsService } from "@/lib/posts"
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll"
import { Loader2 } from "lucide-react"

export function PostFeed() {
  const [posts, setPosts] = useState<PostResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [cursor, setCursor] = useState<string | null>(null)
  const [hasMore, setHasMore] = useState(true)

  const loadPosts = useCallback(async (nextCursor?: string) => {
    try {
      if (nextCursor) {
        setLoadingMore(true)
      } else {
        setLoading(true)
      }

      const response = await postsService.getFeed(nextCursor || undefined)

      if (response.data) {
        setPosts((prev) => (nextCursor ? [...prev, ...response.data] : response.data))
        setCursor(response.cursor?.nextCursor || null)
        setHasMore(response.cursor?.hasNextPage || false)
      }
    } catch (error) {
      console.error("[v0] Failed to load posts:", error)
    } finally {
      setLoading(false)
      setLoadingMore(false)
    }
  }, [])

  useEffect(() => {
    loadPosts()
  }, [loadPosts])

  const handleLoadMore = useCallback(() => {
    if (cursor && hasMore && !loadingMore) {
      loadPosts(cursor)
    }
  }, [cursor, hasMore, loadingMore, loadPosts])

  const loadMoreRef = useInfiniteScroll({
    onLoadMore: handleLoadMore,
    hasMore,
    loading: loadingMore,
  })

  const handlePostCreated = () => {
    loadPosts()
  }

  const handlePostDeleted = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId))
  }

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <CreatePostDialog onPostCreated={handlePostCreated} />

      <div className="space-y-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} onPostDeleted={() => handlePostDeleted(post.id)} />
        ))}
      </div>

      {hasMore && (
        <div ref={loadMoreRef} className="flex justify-center py-4">
          {loadingMore && <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />}
        </div>
      )}

      {!hasMore && posts.length > 0 && (
        <p className="text-center text-sm text-muted-foreground py-4">Đã hiển thị tất cả bài viết</p>
      )}

      {posts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Chưa có bài viết nào</p>
          <p className="text-sm text-muted-foreground mt-2">Hãy tạo bài viết đầu tiên của bạn!</p>
        </div>
      )}
    </div>
  )
}
