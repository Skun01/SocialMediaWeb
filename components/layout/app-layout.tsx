"use client"

import type React from "react"

import { useAuth } from "@/contexts/auth-context"
import { MainNav } from "./main-nav"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen">
      <MainNav />
      <main className="container mx-auto max-w-2xl px-4 pt-20 pb-8">{children}</main>
    </div>
  )
}
