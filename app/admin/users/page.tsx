"use client"

import { useState } from "react"
import { RoleGuard } from "@/components/auth/role-guard"
import { Navbar } from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Search, UserPlus, User, Mail, Phone, Calendar } from "lucide-react"
import Link from "next/link"

const mockUsers = [
  {
    id: "1",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@example.com",
    phone: "+91-9876543210",
    role: "patient",
    status: "active",
    joinDate: "2024-01-01",
    lastLogin: "2024-01-12",
    treatmentPlan: "Stress Relief Package",
  },
  {
    id: "2",
    name: "Dr. Priya Sharma",
    email: "priya.sharma@clinic.com",
    phone: "+91-9876543211",
    role: "therapist",
    status: "active",
    joinDate: "2023-06-15",
    lastLogin: "2024-01-13",
    specialization: "Panchakarma Specialist",
  },
  {
    id: "3",
    name: "Meera Patel",
    email: "meera.patel@example.com",
    phone: "+91-9876543212",
    role: "patient",
    status: "active",
    joinDate: "2024-01-05",
    lastLogin: "2024-01-11",
    treatmentPlan: "Detox & Rejuvenation",
  },
  {
    id: "4",
    name: "Admin User",
    email: "admin@clinic.com",
    phone: "+91-9876543213",
    role: "admin",
    status: "active",
    joinDate: "2023-01-01",
    lastLogin: "2024-01-13",
    permissions: "Full Access",
  },
  {
    id: "5",
    name: "Dr. Amit Patel",
    email: "amit.patel@clinic.com",
    phone: "+91-9876543214",
    role: "therapist",
    status: "inactive",
    joinDate: "2023-08-20",
    lastLogin: "2024-01-05",
    specialization: "Ayurvedic Medicine",
  },
]

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === "all" || user.role === roleFilter
    const matchesStatus = statusFilter === "all" || user.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
  })

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "destructive"
      case "therapist":
        return "default"
      case "patient":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getStatusColor = (status: string) => {
    return status === "active" ? "default" : "secondary"
  }

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Link href="/admin">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground text-elder-large">User Management</h1>
              <p className="text-muted-foreground text-elder-friendly">
                Manage patients, therapists, and administrative users
              </p>
            </div>
            <Button className="text-elder-friendly">
              <UserPlus className="h-4 w-4 mr-2" />
              Add New User
            </Button>
          </div>

          {/* Filters */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-elder-friendly">Filter Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name or email..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 text-elder-friendly"
                    />
                  </div>
                </div>
                <Select value={roleFilter} onValueChange={setRoleFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="patient">Patients</SelectItem>
                    <SelectItem value="therapist">Therapists</SelectItem>
                    <SelectItem value="admin">Administrators</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* User Statistics */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="text-center pb-4">
                <User className="h-8 w-8 text-primary mx-auto mb-2" />
                <CardTitle className="text-elder-friendly">Total Users</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-primary">{mockUsers.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="text-center pb-4">
                <User className="h-8 w-8 text-secondary mx-auto mb-2" />
                <CardTitle className="text-elder-friendly">Patients</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-secondary">
                  {mockUsers.filter((u) => u.role === "patient").length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="text-center pb-4">
                <User className="h-8 w-8 text-primary mx-auto mb-2" />
                <CardTitle className="text-elder-friendly">Therapists</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-primary">
                  {mockUsers.filter((u) => u.role === "therapist").length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="text-center pb-4">
                <User className="h-8 w-8 text-amber-500 mx-auto mb-2" />
                <CardTitle className="text-elder-friendly">Admins</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-amber-500">
                  {mockUsers.filter((u) => u.role === "admin").length}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* User List */}
          <Card>
            <CardHeader>
              <CardTitle className="text-elder-friendly">All Users</CardTitle>
              <CardDescription className="text-elder-friendly">
                Showing {filteredUsers.length} of {mockUsers.length} users
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredUsers.map((user) => (
                  <div key={user.id} className="border rounded-lg p-6">
                    <div className="grid lg:grid-cols-4 gap-6">
                      {/* User Info */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <User className="h-5 w-5 text-primary" />
                          <h3 className="font-semibold text-elder-friendly">{user.name}</h3>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Mail className="h-4 w-4" />
                          <span>{user.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Phone className="h-4 w-4" />
                          <span>{user.phone}</span>
                        </div>
                        <div className="flex gap-2">
                          <Badge variant={getRoleColor(user.role)} className="text-elder-friendly">
                            {user.role}
                          </Badge>
                          <Badge variant={getStatusColor(user.status)} className="text-elder-friendly">
                            {user.status}
                          </Badge>
                        </div>
                      </div>

                      {/* Role-specific Info */}
                      <div className="space-y-2">
                        <h4 className="font-medium text-elder-friendly">Details</h4>
                        {user.role === "patient" && (
                          <p className="text-sm text-muted-foreground">Treatment: {user.treatmentPlan}</p>
                        )}
                        {user.role === "therapist" && (
                          <p className="text-sm text-muted-foreground">Specialization: {user.specialization}</p>
                        )}
                        {user.role === "admin" && (
                          <p className="text-sm text-muted-foreground">Permissions: {user.permissions}</p>
                        )}
                      </div>

                      {/* Dates */}
                      <div className="space-y-2">
                        <h4 className="font-medium text-elder-friendly">Activity</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>Joined: {user.joinDate}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>Last login: {user.lastLogin}</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="space-y-2">
                        <h4 className="font-medium text-elder-friendly">Actions</h4>
                        <div className="flex flex-col gap-2">
                          <Button size="sm" variant="outline" className="text-elder-friendly bg-transparent">
                            View Profile
                          </Button>
                          <Button size="sm" variant="outline" className="text-elder-friendly bg-transparent">
                            Edit User
                          </Button>
                          {user.status === "active" ? (
                            <Button size="sm" variant="destructive" className="text-elder-friendly">
                              Deactivate
                            </Button>
                          ) : (
                            <Button size="sm" className="text-elder-friendly">
                              Activate
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredUsers.length === 0 && (
                <div className="text-center py-12">
                  <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-elder-friendly text-muted-foreground">
                    No users found matching your search criteria
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </RoleGuard>
  )
}
