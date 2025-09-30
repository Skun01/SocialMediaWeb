"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Search, MessageCircle, Bell } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"
import { useNotifications } from "@/contexts/notification-context"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const navItems = [
  { href: "/", icon: Home, label: "Trang chủ" },
  { href: "/search", icon: Search, label: "Tìm kiếm" },
  { href: "/messages", icon: MessageCircle, label: "Tin nhắn" },
  { href: "/notifications", icon: Bell, label: "Thông báo" },
]

export function MainNav() {
  const pathname = usePathname()
  const { user } = useAuth()
  const { unreadCount } = useNotifications()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto max-w-2xl px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            Social
          </Link>

          <div className="flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              const showBadge = item.href === "/notifications" && unreadCount > 0

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center gap-1 transition-colors hover:text-foreground relative",
                    isActive ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  <Icon className="h-6 w-6" />
                  {showBadge && (
                    <Badge
                      variant="destructive"
                      className="absolute -top-1 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
                    >
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </Badge>
                  )}
                  <span className="sr-only">{item.label}</span>
                </Link>
              )
            })}

            <Link
              href={`/profile/${user?.id}`}
              className={cn(
                "transition-opacity hover:opacity-80",
                pathname?.startsWith("/profile") ? "opacity-100" : "opacity-60",
              )}
            >
              <Avatar className="h-8 w-8">
                <AvatarImage src={user?.profilePictureUrl || undefined} />
                <AvatarFallback>
                  {user?.firstName?.[0]}
                  {user?.lastName?.[0]}
                </AvatarFallback>
              </Avatar>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
