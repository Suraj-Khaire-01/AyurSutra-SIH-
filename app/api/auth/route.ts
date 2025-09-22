import { type NextRequest, NextResponse } from "next/server"
import { mockUsers } from "@/lib/db-config"

// Simple authentication API - replace with proper auth in production
export async function POST(request: NextRequest) {
  try {
    const { email, password, action } = await request.json()

    if (action === "login") {
      // Mock login - replace with proper password verification
      const user = mockUsers.find((u) => u.email === email && u.isActive)

      if (!user) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
      }

      // In production, verify password hash
      if (password !== "demo123") {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
      }

      // Return user data without sensitive information
      const { ...userData } = user
      return NextResponse.json({
        user: userData,
        token: `mock-jwt-token-${user.id}`, // Replace with actual JWT
      })
    }

    if (action === "register") {
      // Mock registration - implement proper user creation
      return NextResponse.json({ message: "Registration not implemented in demo" }, { status: 501 })
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 })
  } catch (error) {
    console.error("Auth API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
