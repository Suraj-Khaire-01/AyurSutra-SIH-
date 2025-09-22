"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Loader2 } from "lucide-react"

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && user) {
      // Redirect to role-specific dashboard
      switch (user.role) {
        case "patient":
          router.push("/patient")
          break
        case "therapist":
          router.push("/therapist")
          break
        case "admin":
          router.push("/admin")
          break
        default:
          router.push("/")
      }
    } else if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
        <p className="text-elder-friendly text-muted-foreground">Redirecting to your dashboard...</p>
      </div>
    </div>
  )
}
