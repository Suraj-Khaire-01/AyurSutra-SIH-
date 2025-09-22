"use client"

import { RoleGuard } from "@/components/auth/role-guard"
import { Navbar } from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { Calendar, Users, AlertTriangle, FileText, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"

// Mock data for therapist dashboard
const mockTodaySchedule = [
  {
    id: "1",
    time: "9:00 AM",
    patient: "Rajesh Kumar",
    treatment: "Abhyanga",
    duration: "60 min",
    status: "scheduled",
    preparationCompleted: true,
    safetyChecked: false,
  },
  {
    id: "2",
    time: "11:00 AM",
    patient: "Meera Patel",
    treatment: "Shirodhara",
    duration: "45 min",
    status: "in_progress",
    preparationCompleted: true,
    safetyChecked: true,
  },
  {
    id: "3",
    time: "2:00 PM",
    patient: "Arjun Singh",
    treatment: "Swedana",
    duration: "30 min",
    status: "scheduled",
    preparationCompleted: false,
    safetyChecked: false,
  },
]

const mockPendingReviews = [
  {
    id: "1",
    patient: "Rajesh Kumar",
    date: "2024-01-12",
    symptoms: ["mild_headache", "good_sleep"],
    severity: 3,
    requiresAttention: false,
  },
  {
    id: "2",
    patient: "Meera Patel",
    date: "2024-01-12",
    symptoms: ["fatigue", "stress"],
    severity: 7,
    requiresAttention: true,
  },
]

const mockSafetyAlerts = [
  {
    id: "1",
    patient: "Arjun Singh",
    alertType: "Preparation Incomplete",
    description: "Patient has not completed fasting requirement for Virechana",
    severity: "high",
    time: "30 minutes ago",
  },
]

const mockStats = {
  todayAppointments: 8,
  completedToday: 3,
  pendingReviews: 5,
  safetyAlerts: 1,
}

export default function TherapistDashboard() {
  const { user } = useAuth()

  return (
    <RoleGuard allowedRoles={["therapist"]}>
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto px-4 py-8">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground text-elder-large mb-2">
              Good morning, {user?.firstName}!
            </h1>
            <p className="text-muted-foreground text-elder-friendly">
              Manage your patient sessions and monitor treatment progress
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="text-center pb-4">
                <Calendar className="h-8 w-8 text-primary mx-auto mb-2" />
                <CardTitle className="text-elder-friendly">Today's Sessions</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-primary">{mockStats.todayAppointments}</p>
                <p className="text-sm text-muted-foreground">{mockStats.completedToday} completed</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center pb-4">
                <FileText className="h-8 w-8 text-secondary mx-auto mb-2" />
                <CardTitle className="text-elder-friendly">Pending Reviews</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-secondary">{mockStats.pendingReviews}</p>
                <p className="text-sm text-muted-foreground">Symptom logs</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center pb-4">
                <AlertTriangle className="h-8 w-8 text-amber-500 mx-auto mb-2" />
                <CardTitle className="text-elder-friendly">Safety Alerts</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-amber-500">{mockStats.safetyAlerts}</p>
                <p className="text-sm text-muted-foreground">Require attention</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center pb-4">
                <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                <CardTitle className="text-elder-friendly">Active Patients</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-2xl font-bold text-primary">24</p>
                <p className="text-sm text-muted-foreground">Under treatment</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Today's Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <Calendar className="h-5 w-5" />
                  Today's Schedule
                </CardTitle>
                <CardDescription className="text-elder-friendly">Your patient appointments for today</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockTodaySchedule.map((appointment) => (
                  <div key={appointment.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-elder-friendly">{appointment.patient}</h4>
                        <p className="text-sm text-muted-foreground">
                          {appointment.treatment} • {appointment.duration}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge
                          variant={
                            appointment.status === "completed"
                              ? "default"
                              : appointment.status === "in_progress"
                                ? "secondary"
                                : "outline"
                          }
                          className="mb-2"
                        >
                          {appointment.status.replace("_", " ")}
                        </Badge>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 mr-1" />
                          {appointment.time}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle
                          className={`h-4 w-4 ${appointment.preparationCompleted ? "text-green-500" : "text-gray-300"}`}
                        />
                        <span className={appointment.preparationCompleted ? "text-green-600" : "text-gray-500"}>
                          Preparation
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle
                          className={`h-4 w-4 ${appointment.safetyChecked ? "text-green-500" : "text-gray-300"}`}
                        />
                        <span className={appointment.safetyChecked ? "text-green-600" : "text-gray-500"}>
                          Safety Check
                        </span>
                      </div>
                    </div>

                    {appointment.status === "scheduled" && (
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          Start Session
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                          View Details
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
                <Link href="/therapist/schedule">
                  <Button variant="outline" className="w-full text-elder-friendly bg-transparent">
                    View Full Schedule
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Safety Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Safety Alerts
                </CardTitle>
                <CardDescription className="text-elder-friendly">
                  Important safety notifications requiring attention
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockSafetyAlerts.length === 0 ? (
                  <div className="text-center py-8">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <p className="text-elder-friendly text-muted-foreground">No safety alerts at this time</p>
                  </div>
                ) : (
                  mockSafetyAlerts.map((alert) => (
                    <div key={alert.id} className="border border-amber-200 bg-amber-50 rounded-lg p-4 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-amber-800 text-elder-friendly">{alert.patient}</h4>
                          <p className="text-sm text-amber-700">{alert.alertType}</p>
                        </div>
                        <Badge variant="destructive" className="text-elder-friendly">
                          {alert.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-amber-700 text-elder-friendly">{alert.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-amber-600">{alert.time}</span>
                        <Button size="sm" variant="outline" className="bg-white">
                          Resolve
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            {/* Pending Symptom Reviews */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <FileText className="h-5 w-5" />
                  Pending Reviews
                </CardTitle>
                <CardDescription className="text-elder-friendly">
                  Patient symptom logs awaiting your review
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockPendingReviews.map((review) => (
                  <div key={review.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-elder-friendly">{review.patient}</h4>
                        <p className="text-sm text-muted-foreground">{review.date}</p>
                      </div>
                      <div className="text-right">
                        {review.requiresAttention && (
                          <Badge variant="destructive" className="mb-2">
                            Attention Required
                          </Badge>
                        )}
                        <p className="text-sm text-muted-foreground">Severity: {review.severity}/10</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {review.symptoms.map((symptom, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {symptom.replace("_", " ")}
                        </Badge>
                      ))}
                    </div>
                    <Button size="sm" className="w-full">
                      Review & Respond
                    </Button>
                  </div>
                ))}
                <Link href="/therapist/reviews">
                  <Button variant="outline" className="w-full text-elder-friendly bg-transparent">
                    View All Reviews
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-elder-friendly">Quick Actions</CardTitle>
                <CardDescription className="text-elder-friendly">Common tasks and shortcuts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/therapist/patients">
                  <Button variant="outline" className="w-full justify-start text-elder-friendly bg-transparent">
                    <Users className="h-4 w-4 mr-2" />
                    View All Patients
                  </Button>
                </Link>
                <Link href="/therapist/schedule">
                  <Button variant="outline" className="w-full justify-start text-elder-friendly bg-transparent">
                    <Calendar className="h-4 w-4 mr-2" />
                    Manage Schedule
                  </Button>
                </Link>
                <Link href="/therapist/treatments">
                  <Button variant="outline" className="w-full justify-start text-elder-friendly bg-transparent">
                    <FileText className="h-4 w-4 mr-2" />
                    Treatment Protocols
                  </Button>
                </Link>
                <Button variant="outline" className="w-full justify-start text-elder-friendly bg-transparent">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Safety Guidelines
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </RoleGuard>
  )
}
