"use client"

import { RoleGuard } from "@/components/auth/role-guard"
import { Navbar } from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/lib/auth-context"
import {
  Users,
  Calendar,
  TrendingUp,
  AlertTriangle,
  Shield,
  BarChart3,
  UserPlus,
  Settings,
  FileText,
  Clock,
} from "lucide-react"
import Link from "next/link"

// Mock data for admin dashboard
const mockStats = {
  totalPatients: 156,
  activePatients: 89,
  totalTherapists: 8,
  todayAppointments: 32,
  completedToday: 18,
  pendingAppointments: 14,
  safetyAlerts: 3,
  systemAlerts: 1,
  monthlyRevenue: 125000,
  patientSatisfaction: 94,
}

const mockRecentActivity = [
  {
    id: "1",
    type: "new_patient",
    description: "New patient registration: Kavita Sharma",
    time: "2 hours ago",
    priority: "normal",
  },
  {
    id: "2",
    type: "safety_alert",
    description: "High severity symptom reported by Arjun Singh",
    time: "3 hours ago",
    priority: "high",
  },
  {
    id: "3",
    type: "appointment",
    description: "Treatment session completed: Rajesh Kumar - Abhyanga",
    time: "4 hours ago",
    priority: "normal",
  },
  {
    id: "4",
    type: "system",
    description: "Automated backup completed successfully",
    time: "6 hours ago",
    priority: "low",
  },
]

const mockTherapistPerformance = [
  {
    name: "Dr. Priya Sharma",
    patients: 24,
    completionRate: 96,
    satisfaction: 4.8,
    status: "active",
  },
  {
    name: "Dr. Amit Patel",
    patients: 18,
    completionRate: 92,
    satisfaction: 4.6,
    status: "active",
  },
  {
    name: "Dr. Sunita Gupta",
    patients: 21,
    completionRate: 98,
    satisfaction: 4.9,
    status: "active",
  },
]

const mockSystemHealth = {
  uptime: 99.8,
  responseTime: 245,
  activeUsers: 67,
  storageUsed: 78,
}

export default function AdminDashboard() {
  const { user } = useAuth()

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto px-4 py-8">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground text-elder-large mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground text-elder-friendly">
              Clinic management and system oversight for AyurSutra
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="text-center pb-4">
                <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                <CardTitle className="text-elder-friendly">Total Patients</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-primary">{mockStats.totalPatients}</p>
                <p className="text-sm text-muted-foreground">{mockStats.activePatients} active</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center pb-4">
                <Calendar className="h-8 w-8 text-secondary mx-auto mb-2" />
                <CardTitle className="text-elder-friendly">Today's Sessions</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-secondary">{mockStats.todayAppointments}</p>
                <p className="text-sm text-muted-foreground">{mockStats.completedToday} completed</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center pb-4">
                <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
                <CardTitle className="text-elder-friendly">Monthly Revenue</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-primary">₹{mockStats.monthlyRevenue.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center pb-4">
                <AlertTriangle className="h-8 w-8 text-amber-500 mx-auto mb-2" />
                <CardTitle className="text-elder-friendly">Active Alerts</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-amber-500">{mockStats.safetyAlerts}</p>
                <p className="text-sm text-muted-foreground">Safety alerts</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-elder-friendly">Quick Actions</CardTitle>
              <CardDescription className="text-elder-friendly">Common administrative tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Link href="/admin/users">
                  <Button variant="outline" className="w-full justify-start text-elder-friendly bg-transparent">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Manage Users
                  </Button>
                </Link>
                <Link href="/admin/analytics">
                  <Button variant="outline" className="w-full justify-start text-elder-friendly bg-transparent">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                </Link>
                <Link href="/admin/settings">
                  <Button variant="outline" className="w-full justify-start text-elder-friendly bg-transparent">
                    <Settings className="h-4 w-4 mr-2" />
                    System Settings
                  </Button>
                </Link>
                <Link href="/admin/reports">
                  <Button variant="outline" className="w-full justify-start text-elder-friendly bg-transparent">
                    <FileText className="h-4 w-4 mr-2" />
                    Generate Reports
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <Clock className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
                <CardDescription className="text-elder-friendly">
                  Latest system events and notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockRecentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        activity.priority === "high"
                          ? "bg-red-500"
                          : activity.priority === "normal"
                            ? "bg-blue-500"
                            : "bg-gray-400"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-elder-friendly">{activity.description}</p>
                      <p className="text-sm text-muted-foreground">{activity.time}</p>
                    </div>
                    <Badge
                      variant={
                        activity.priority === "high"
                          ? "destructive"
                          : activity.priority === "normal"
                            ? "default"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {activity.priority}
                    </Badge>
                  </div>
                ))}
                <Link href="/admin/activity">
                  <Button variant="outline" className="w-full text-elder-friendly bg-transparent">
                    View All Activity
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* System Health */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <Shield className="h-5 w-5" />
                  System Health
                </CardTitle>
                <CardDescription className="text-elder-friendly">Current system performance metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>System Uptime</span>
                    <span className="font-medium">{mockSystemHealth.uptime}%</span>
                  </div>
                  <Progress value={mockSystemHealth.uptime} className="h-2" />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Storage Used</span>
                    <span className="font-medium">{mockSystemHealth.storageUsed}%</span>
                  </div>
                  <Progress value={mockSystemHealth.storageUsed} className="h-2" />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">{mockSystemHealth.activeUsers}</p>
                    <p className="text-sm text-muted-foreground">Active Users</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-secondary">{mockSystemHealth.responseTime}ms</p>
                    <p className="text-sm text-muted-foreground">Response Time</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Therapist Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <Users className="h-5 w-5" />
                  Therapist Performance
                </CardTitle>
                <CardDescription className="text-elder-friendly">Staff performance overview</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockTherapistPerformance.map((therapist, index) => (
                  <div key={index} className="border rounded-lg p-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-elder-friendly">{therapist.name}</h4>
                        <p className="text-sm text-muted-foreground">{therapist.patients} active patients</p>
                      </div>
                      <Badge variant="default" className="text-elder-friendly">
                        {therapist.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Completion Rate</span>
                        <p className="font-medium">{therapist.completionRate}%</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Satisfaction</span>
                        <p className="font-medium">{therapist.satisfaction}/5.0</p>
                      </div>
                    </div>
                  </div>
                ))}
                <Link href="/admin/staff">
                  <Button variant="outline" className="w-full text-elder-friendly bg-transparent">
                    View All Staff
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Patient Satisfaction */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <TrendingUp className="h-5 w-5" />
                  Patient Satisfaction
                </CardTitle>
                <CardDescription className="text-elder-friendly">Overall patient feedback metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">{mockStats.patientSatisfaction}%</p>
                  <p className="text-muted-foreground">Overall Satisfaction</p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Treatment Quality</span>
                    <span className="text-sm font-medium">96%</span>
                  </div>
                  <Progress value={96} className="h-2" />

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Staff Friendliness</span>
                    <span className="text-sm font-medium">98%</span>
                  </div>
                  <Progress value={98} className="h-2" />

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Facility Cleanliness</span>
                    <span className="text-sm font-medium">95%</span>
                  </div>
                  <Progress value={95} className="h-2" />

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Appointment Scheduling</span>
                    <span className="text-sm font-medium">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>

                <Link href="/admin/feedback">
                  <Button variant="outline" className="w-full text-elder-friendly bg-transparent">
                    View Detailed Feedback
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </RoleGuard>
  )
}
