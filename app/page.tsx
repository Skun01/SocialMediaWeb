import { AppLayout } from "@/components/layout/app-layout"
import { PostFeed } from "@/components/posts/post-feed"

export default function HomePage() {
  return (
    <AppLayout>
      <PostFeed />
    </AppLayout>
  )
}
