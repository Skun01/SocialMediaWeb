import { AppLayout } from "@/components/layout/app-layout"
import { SearchUsers } from "@/components/users/search-users"
import { FriendRequests } from "@/components/users/friend-requests"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SearchPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Tìm kiếm & Kết bạn</h1>

        <Tabs defaultValue="search" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="search">Tìm kiếm</TabsTrigger>
            <TabsTrigger value="requests">Lời mời kết bạn</TabsTrigger>
          </TabsList>

          <TabsContent value="search" className="mt-4">
            <SearchUsers />
          </TabsContent>

          <TabsContent value="requests" className="mt-4">
            <FriendRequests />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
