"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { Heart, LogOut, User, Calendar, Shield, Users, BarChart3 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Navbar() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const getDashboardLink = () => {
    if (!user) return "/"
    switch (user.role) {
      case "patient":
        return "/patient"
      case "therapist":
        return "/therapist"
      case "admin":
        return "/admin"
      default:
        return "/"
    }
  }

  const getRoleSpecificMenuItems = () => {
    if (!user) return []

    switch (user.role) {
      case "patient":
        return [
          { href: "/patient/appointments", label: "My Appointments", icon: Calendar },
          { href: "/patient/symptoms", label: "Log Symptoms", icon: Heart },
          { href: "/patient/progress", label: "My Progress", icon: BarChart3 },
        ]
      case "therapist":
        return [
          { href: "/therapist/patients", label: "My Patients", icon: Users },
          { href: "/therapist/schedule", label: "Schedule", icon: Calendar },
          { href: "/therapist/reviews", label: "Symptom Reviews", icon: Heart },
        ]
      case "admin":
        return [
          { href: "/admin/users", label: "User Management", icon: Users },
          { href: "/admin/scheduling", label: "Smart Scheduling", icon: Calendar },
          { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
          { href: "/safety", label: "Safety Monitor", icon: Shield },
        ]
      default:
        return []
    }
  }

  return (
    <header className="border-b border-border/50 bg-card/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="p-2 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl group-hover:scale-105 transition-transform duration-300">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              AyurSutra
            </h1>
          </Link>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link href={getDashboardLink()}>
                  <Button
                    variant="outline"
                    className="text-elder-friendly bg-card/50 backdrop-blur-sm border-2 hover:bg-card"
                  >
                    Dashboard
                  </Button>
                </Link>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center space-x-2 bg-gradient-to-r from-muted/50 to-card/50 hover:from-muted to-card backdrop-blur-sm"
                    >
                      <div className="p-1 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full">
                        <User className="h-4 w-4" />
                      </div>
                      <span className="text-elder-friendly">
                        {user.firstName} {user.lastName}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 bg-card/95 backdrop-blur-md border border-border/50">
                    <div className="px-3 py-2 bg-gradient-to-r from-muted/30 to-transparent rounded-t-md">
                      <p className="text-sm font-medium text-foreground">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                      <p className="text-xs text-accent capitalize font-medium">{user.role}</p>
                    </div>
                    <DropdownMenuSeparator />
                    {getRoleSpecificMenuItems().map((item) => (
                      <DropdownMenuItem key={item.href} asChild className="hover:bg-muted/50">
                        <Link href={item.href} className="flex items-center">
                          <item.icon className="mr-2 h-4 w-4 text-muted-foreground" />
                          <span>{item.label}</span>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="hover:bg-destructive/10 text-destructive">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Sign Out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button
                    variant="outline"
                    className="text-elder-friendly bg-card/50 backdrop-blur-sm border-2 hover:bg-card"
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button className="btn-gradient text-elder-friendly">Register</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
