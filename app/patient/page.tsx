"use client"

import { RoleGuard } from "@/components/auth/role-guard"
import { Navbar } from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/lib/auth-context"
import { Calendar, Clock, Heart, AlertTriangle, CheckCircle, FileText } from "lucide-react"
import Link from "next/link"

// Mock data for patient dashboard
const mockAppointments = [
  {
    id: "1",
    treatmentName: "Abhyanga",
    date: "2024-01-15",
    time: "10:00 AM",
    therapist: "Dr. Priya Sharma",
    status: "scheduled",
    preparationRequired: true,
  },
  {
    id: "2",
    treatmentName: "Shirodhara",
    date: "2024-01-17",
    time: "2:00 PM",
    therapist: "Dr. Priya Sharma",
    status: "scheduled",
    preparationRequired: true,
  },
]

const mockTreatmentPlan = {
  name: "Stress Relief & Rejuvenation Package",
  progress: 40,
  totalSessions: 10,
  completedSessions: 4,
  nextSession: "Abhyanga - Jan 15, 10:00 AM",
}

const mockRecentSymptoms = [
  {
    id: "1",
    date: "2024-01-12",
    symptoms: ["mild_headache", "good_sleep"],
    severity: 3,
    reviewed: true,
  },
  {
    id: "2",
    date: "2024-01-10",
    symptoms: ["fatigue", "stress"],
    severity: 5,
    reviewed: true,
  },
]

export default function PatientDashboard() {
  const { user } = useAuth()

  return (
    <RoleGuard allowedRoles={["patient"]}>
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto px-4 py-8">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground text-elder-large mb-2">
              Welcome back, {user?.firstName}!
            </h1>
            <p className="text-muted-foreground text-elder-friendly">
              Track your Panchakarma treatment progress and manage your appointments
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Link href="/patient/appointments">
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader className="text-center pb-4">
                  <Calendar className="h-12 w-12 text-primary mx-auto mb-2" />
                  <CardTitle className="text-elder-friendly">My Appointments</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-2xl font-bold text-primary">{mockAppointments.length}</p>
                  <p className="text-sm text-muted-foreground">Upcoming sessions</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/patient/symptoms">
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader className="text-center pb-4">
                  <Heart className="h-12 w-12 text-secondary mx-auto mb-2" />
                  <CardTitle className="text-elder-friendly">Log Symptoms</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-2xl font-bold text-secondary">Daily</p>
                  <p className="text-sm text-muted-foreground">Track your progress</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/patient/progress">
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader className="text-center pb-4">
                  <CheckCircle className="h-12 w-12 text-primary mx-auto mb-2" />
                  <CardTitle className="text-elder-friendly">Treatment Progress</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-2xl font-bold text-primary">{mockTreatmentPlan.progress}%</p>
                  <p className="text-sm text-muted-foreground">Complete</p>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Upcoming Appointments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <Calendar className="h-5 w-5" />
                  Upcoming Appointments
                </CardTitle>
                <CardDescription className="text-elder-friendly">Your scheduled treatment sessions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockAppointments.map((appointment) => (
                  <div key={appointment.id} className="border rounded-lg p-4 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-elder-friendly">{appointment.treatmentName}</h4>
                        <p className="text-sm text-muted-foreground">with {appointment.therapist}</p>
                      </div>
                      <Badge variant="outline" className="text-elder-friendly">
                        {appointment.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {appointment.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {appointment.time}
                      </span>
                    </div>
                    {appointment.preparationRequired && (
                      <div className="flex items-center gap-2 text-sm text-amber-600 bg-amber-50 p-2 rounded">
                        <AlertTriangle className="h-4 w-4" />
                        <span>Preparation required - Check instructions</span>
                      </div>
                    )}
                  </div>
                ))}
                <Link href="/patient/appointments">
                  <Button variant="outline" className="w-full text-elder-friendly bg-transparent">
                    View All Appointments
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Treatment Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <CheckCircle className="h-5 w-5" />
                  Treatment Progress
                </CardTitle>
                <CardDescription className="text-elder-friendly">Your current treatment plan status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold text-elder-friendly mb-2">{mockTreatmentPlan.name}</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{mockTreatmentPlan.progress}%</span>
                    </div>
                    <Progress value={mockTreatmentPlan.progress} className="h-3" />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>
                        {mockTreatmentPlan.completedSessions} of {mockTreatmentPlan.totalSessions} sessions
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h5 className="font-medium text-elder-friendly mb-2">Next Session</h5>
                  <p className="text-sm text-muted-foreground">{mockTreatmentPlan.nextSession}</p>
                </div>

                <Link href="/patient/progress">
                  <Button variant="outline" className="w-full text-elder-friendly bg-transparent">
                    View Detailed Progress
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Recent Symptom Logs */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <FileText className="h-5 w-5" />
                  Recent Symptom Logs
                </CardTitle>
                <CardDescription className="text-elder-friendly">Your latest health updates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockRecentSymptoms.map((log) => (
                  <div key={log.id} className="border rounded-lg p-4 space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-sm text-muted-foreground">{log.date}</span>
                      <div className="flex items-center gap-2">
                        <Badge variant={log.reviewed ? "default" : "secondary"} className="text-xs">
                          {log.reviewed ? "Reviewed" : "Pending"}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Severity: {log.severity}/10</p>
                      <div className="flex flex-wrap gap-1">
                        {log.symptoms.map((symptom, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {symptom.replace("_", " ")}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
                <Link href="/patient/symptoms">
                  <Button className="w-full text-elder-friendly">Log New Symptoms</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Safety Reminders */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Safety Reminders
                </CardTitle>
                <CardDescription className="text-elder-friendly">
                  Important preparation and care instructions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <h5 className="font-medium text-amber-800 mb-2">Before Your Next Session</h5>
                  <ul className="text-sm text-amber-700 space-y-1">
                    <li>• Light meal 2 hours before treatment</li>
                    <li>• Avoid heavy foods and cold drinks</li>
                    <li>• Wear comfortable, loose clothing</li>
                  </ul>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h5 className="font-medium text-blue-800 mb-2">General Guidelines</h5>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Stay hydrated with warm water</li>
                    <li>• Get adequate rest between sessions</li>
                    <li>• Report any unusual symptoms immediately</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </RoleGuard>
  )
}
