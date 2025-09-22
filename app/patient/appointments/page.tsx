"use client"

import { RoleGuard } from "@/components/auth/role-guard"
import { Navbar } from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User, AlertTriangle, ArrowLeft } from "lucide-react"
import Link from "next/link"

const mockAppointments = [
  {
    id: "1",
    treatmentName: "Abhyanga",
    date: "2024-01-15",
    time: "10:00 AM",
    therapist: "Dr. Priya Sharma",
    status: "scheduled",
    duration: "60 minutes",
    preparationInstructions: "Light meal 2 hours before, avoid heavy foods",
    postTreatmentCare: "Rest for 30 minutes, avoid cold water",
  },
  {
    id: "2",
    treatmentName: "Shirodhara",
    date: "2024-01-17",
    time: "2:00 PM",
    therapist: "Dr. Priya Sharma",
    status: "scheduled",
    duration: "45 minutes",
    preparationInstructions: "Empty stomach, no heavy meals 3 hours prior",
    postTreatmentCare: "Complete rest for 1 hour, avoid exposure to wind/AC",
  },
  {
    id: "3",
    treatmentName: "Abhyanga",
    date: "2024-01-12",
    time: "10:00 AM",
    therapist: "Dr. Priya Sharma",
    status: "completed",
    duration: "60 minutes",
    patientFeedback: "Felt very relaxed and energized after the session",
  },
]

export default function PatientAppointments() {
  const upcomingAppointments = mockAppointments.filter((apt) => apt.status === "scheduled")
  const pastAppointments = mockAppointments.filter((apt) => apt.status === "completed")

  return (
    <RoleGuard allowedRoles={["patient"]}>
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Link href="/patient">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground text-elder-large">My Appointments</h1>
              <p className="text-muted-foreground text-elder-friendly">View and manage your treatment sessions</p>
            </div>
          </div>

          {/* Upcoming Appointments */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-elder-friendly">Upcoming Sessions</CardTitle>
              <CardDescription className="text-elder-friendly">Your scheduled treatment appointments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {upcomingAppointments.length === 0 ? (
                <p className="text-center text-muted-foreground text-elder-friendly py-8">
                  No upcoming appointments scheduled
                </p>
              ) : (
                upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="border rounded-lg p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-semibold text-elder-friendly">{appointment.treatmentName}</h3>
                        <p className="text-muted-foreground text-elder-friendly">Duration: {appointment.duration}</p>
                      </div>
                      <Badge className="text-elder-friendly">{appointment.status}</Badge>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 text-elder-friendly">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        <span>{appointment.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        <span>{appointment.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="h-5 w-5 text-primary" />
                        <span>{appointment.therapist}</span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                        <h4 className="font-medium text-amber-800 mb-2 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4" />
                          Preparation Instructions
                        </h4>
                        <p className="text-sm text-amber-700 text-elder-friendly">
                          {appointment.preparationInstructions}
                        </p>
                      </div>
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h4 className="font-medium text-blue-800 mb-2">Post-Treatment Care</h4>
                        <p className="text-sm text-blue-700 text-elder-friendly">{appointment.postTreatmentCare}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Past Appointments */}
          <Card>
            <CardHeader>
              <CardTitle className="text-elder-friendly">Past Sessions</CardTitle>
              <CardDescription className="text-elder-friendly">Your completed treatment history</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {pastAppointments.length === 0 ? (
                <p className="text-center text-muted-foreground text-elder-friendly py-8">No past appointments found</p>
              ) : (
                pastAppointments.map((appointment) => (
                  <div key={appointment.id} className="border rounded-lg p-4 space-y-3 opacity-75">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-elder-friendly">{appointment.treatmentName}</h4>
                        <p className="text-sm text-muted-foreground">with {appointment.therapist}</p>
                      </div>
                      <Badge variant="secondary" className="text-elder-friendly">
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
                    {appointment.patientFeedback && (
                      <div className="bg-green-50 border border-green-200 rounded p-3">
                        <p className="text-sm text-green-700 text-elder-friendly">
                          <strong>Your feedback:</strong> {appointment.patientFeedback}
                        </p>
                      </div>
                    )}
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </RoleGuard>
  )
}
