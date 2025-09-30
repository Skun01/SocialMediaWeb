"use client"

import { useState, useEffect } from "react"
import { AppLayout } from "@/components/layout/app-layout"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PostCard } from "@/components/posts/post-card"
import { usersService } from "@/lib/users"
import { friendshipsService } from "@/lib/friendships"
import { postsService } from "@/lib/posts"
import type { UserResponse, PostResponse } from "@/lib/types"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { Loader2, UserPlus, UserCheck, MessageCircle, Settings, Clock, X } from "lucide-react"
import Link from "next/link"

export default function ProfilePage({ params }: { params: { userId: string } }) {
  const [user, setUser] = useState<UserResponse | null>(null)
  const [posts, setPosts] = useState<PostResponse[]>([])
  const [friendshipStatus, setFriendshipStatus] = useState<string>("None")
  const [loading, setLoading] = useState(true)
  const { user: currentUser } = useAuth()
  const { toast } = useToast()
  const isOwnProfile = currentUser?.id === params.userId

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true)
      try {
        const [userResponse, postsResponse] = await Promise.all([
          usersService.getUserById(params.userId),
          postsService.getUserPosts(params.userId),
        ])

        setUser(userResponse.data)
        // Handle CursorApiResponse - extract the data array
        const postsData = Array.isArray(postsResponse.data) ? postsResponse.data : []
        setPosts(postsData)

        if (!isOwnProfile) {
          const statusResponse = await friendshipsService.getFriendshipStatus(params.userId)
          setFriendshipStatus(statusResponse.data?.status || "None")
        }
      } catch (error: any) {
        toast({
          title: "Lỗi",
          description: error.message || "Không thể tải thông tin người dùng",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [params.userId, isOwnProfile, toast])

  const handleFriendAction = async () => {
    try {
      if (friendshipStatus === "None") {
        await friendshipsService.sendFriendRequest(params.userId)
        setFriendshipStatus("RequestSent")
        toast({ title: "Đã gửi lời mời kết bạn" })
      } else if (friendshipStatus === "RequestReceived") {
        await friendshipsService.acceptFriendRequest(params.userId)
        setFriendshipStatus("Friend")
        toast({ title: "Đã chấp nhận lời mời kết bạn" })
      } else if (friendshipStatus === "Friend") {
        if (confirm("Bạn có chắc muốn hủy kết bạn?")) {
          await friendshipsService.unfriend(params.userId)
          setFriendshipStatus("None")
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

  const handleDeclineOrCancel = async () => {
    try {
      await friendshipsService.declineFriendRequest(params.userId)
      setFriendshipStatus("None")
      if (friendshipStatus === "RequestSent") {
        toast({ title: "Đã hủy lời mời kết bạn" })
      } else {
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

  if (loading) {
    return (
      <AppLayout>
        <div className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AppLayout>
    )
  }

  if (!user) {
    return (
      <AppLayout>
        <p className="text-center text-muted-foreground py-8">Không tìm thấy người dùng</p>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <Avatar className="h-24 w-24">
                <AvatarImage src={user.profilePictureUrl || undefined} />
                <AvatarFallback className="text-2xl">
                  {user.firstName[0]}
                  {user.lastName[0]}
                </AvatarFallback>
              </Avatar>

              <div>
                <h1 className="text-2xl font-bold">
                  {user.firstName} {user.lastName}
                </h1>
                <p className="text-muted-foreground">@{user.userName}</p>
              </div>

              {isOwnProfile ? (
                <Link href="/settings">
                  <Button variant="outline">
                    <Settings className="mr-2 h-4 w-4" />
                    Chỉnh sửa trang cá nhân
                  </Button>
                </Link>
              ) : (
                <div className="flex gap-2">
                  {friendshipStatus === "RequestSent" ? (
                    <>
                      <Button variant="outline" disabled>
                        <Clock className="mr-2 h-4 w-4" />
                        Đã gửi lời mời
                      </Button>
                      <Button variant="ghost" onClick={handleDeclineOrCancel}>
                        <X className="mr-2 h-4 w-4" />
                        Hủy
                      </Button>
                    </>
                  ) : friendshipStatus === "RequestReceived" ? (
                    <>
                      <Button onClick={handleFriendAction}>
                        <UserCheck className="mr-2 h-4 w-4" />
                        Chấp nhận
                      </Button>
                      <Button variant="outline" onClick={handleDeclineOrCancel}>
                        <X className="mr-2 h-4 w-4" />
                        Từ chối
                      </Button>
                    </>
                  ) : (
                    <Button onClick={handleFriendAction}>
                      {friendshipStatus === "Friend" ? (
                        <>
                          <UserCheck className="mr-2 h-4 w-4" />
                          Bạn bè
                        </>
                      ) : (
                        <>
                          <UserPlus className="mr-2 h-4 w-4" />
                          Kết bạn
                        </>
                      )}
                    </Button>
                  )}
                  <Button variant="outline">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Nhắn tin
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="posts">Bài viết</TabsTrigger>
            <TabsTrigger value="about">Giới thiệu</TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="space-y-4 mt-4">
            {posts.length > 0 ? (
              posts.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              <p className="text-center text-muted-foreground py-8">Chưa có bài viết nào</p>
            )}
          </TabsContent>

          <TabsContent value="about" className="mt-4">
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Thông tin cá nhân</h3>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="text-muted-foreground">Email:</span> {user.email}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Giới tính:</span>{" "}
                      {user.gender === "Male" ? "Nam" : user.gender === "Female" ? "Nữ" : "Khác"}
                    </p>
                    {user.dateOfBirth && (
                      <p>
                        <span className="text-muted-foreground">Ngày sinh:</span>{" "}
                        {new Date(user.dateOfBirth).toLocaleDateString("vi-VN")}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
