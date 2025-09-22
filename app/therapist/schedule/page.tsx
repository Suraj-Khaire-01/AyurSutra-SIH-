"use client"

import { useState } from "react"
import { RoleGuard } from "@/components/auth/role-guard"
import { Navbar } from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Clock, CheckCircle, AlertTriangle } from "lucide-react"
import Link from "next/link"

const mockWeeklySchedule = {
  "2024-01-15": [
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
      status: "scheduled",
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
  ],
  "2024-01-16": [
    {
      id: "4",
      time: "10:00 AM",
      patient: "Sunita Devi",
      treatment: "Abhyanga",
      duration: "60 min",
      status: "scheduled",
      preparationCompleted: true,
      safetyChecked: true,
    },
    {
      id: "5",
      time: "1:00 PM",
      patient: "Rajesh Kumar",
      treatment: "Shirodhara",
      duration: "45 min",
      status: "scheduled",
      preparationCompleted: false,
      safetyChecked: false,
    },
  ],
  "2024-01-17": [
    {
      id: "6",
      time: "9:30 AM",
      patient: "Meera Patel",
      treatment: "Basti",
      duration: "90 min",
      status: "scheduled",
      preparationCompleted: true,
      safetyChecked: true,
    },
  ],
}

const weekDays = [
  { date: "2024-01-15", day: "Monday", isToday: true },
  { date: "2024-01-16", day: "Tuesday", isToday: false },
  { date: "2024-01-17", day: "Wednesday", isToday: false },
  { date: "2024-01-18", day: "Thursday", isToday: false },
  { date: "2024-01-19", day: "Friday", isToday: false },
]

export default function TherapistSchedule() {
  const [selectedDate, setSelectedDate] = useState("2024-01-15")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "default"
      case "in_progress":
        return "secondary"
      case "scheduled":
        return "outline"
      case "cancelled":
        return "destructive"
      default:
        return "outline"
    }
  }

  return (
    <RoleGuard allowedRoles={["therapist"]}>
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Link href="/therapist">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground text-elder-large">My Schedule</h1>
              <p className="text-muted-foreground text-elder-friendly">
                View and manage your weekly appointment schedule
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Week Navigation */}
            <Card>
              <CardHeader>
                <CardTitle className="text-elder-friendly">This Week</CardTitle>
                <CardDescription className="text-elder-friendly">January 15-19, 2024</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {weekDays.map((day) => {
                  const dayAppointments = mockWeeklySchedule[day.date] || []
                  const isSelected = selectedDate === day.date
                  return (
                    <Button
                      key={day.date}
                      variant={isSelected ? "default" : "ghost"}
                      className={`w-full justify-start text-elder-friendly ${
                        day.isToday ? "ring-2 ring-primary ring-offset-2" : ""
                      }`}
                      onClick={() => setSelectedDate(day.date)}
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className="text-left">
                          <div className="font-medium">{day.day}</div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(day.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}
                          </div>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {dayAppointments.length}
                        </Badge>
                      </div>
                    </Button>
                  )
                })}
              </CardContent>
            </Card>

            {/* Daily Schedule */}
            <div className="lg:col-span-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-elder-friendly">
                    <Calendar className="h-5 w-5" />
                    {weekDays.find((d) => d.date === selectedDate)?.day} Schedule
                  </CardTitle>
                  <CardDescription className="text-elder-friendly">
                    {new Date(selectedDate).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {mockWeeklySchedule[selectedDate]?.length === 0 || !mockWeeklySchedule[selectedDate] ? (
                    <div className="text-center py-12">
                      <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-elder-friendly text-muted-foreground">
                        No appointments scheduled for this day
                      </p>
                    </div>
                  ) : (
                    mockWeeklySchedule[selectedDate]?.map((appointment) => (
                      <div key={appointment.id} className="border rounded-lg p-6 space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <h3 className="font-semibold text-elder-friendly">{appointment.patient}</h3>
                            <p className="text-muted-foreground">{appointment.treatment}</p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {appointment.time}
                              </span>
                              <span>{appointment.duration}</span>
                            </div>
                          </div>
                          <Badge variant={getStatusColor(appointment.status)} className="text-elder-friendly">
                            {appointment.status.replace("_", " ")}
                          </Badge>
                        </div>

                        {/* Safety Checklist */}
                        <div className="bg-muted/30 rounded-lg p-4 space-y-3">
                          <h4 className="font-medium text-elder-friendly">Pre-Session Checklist</h4>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="flex items-center gap-3">
                              <CheckCircle
                                className={`h-5 w-5 ${
                                  appointment.preparationCompleted ? "text-green-500" : "text-gray-300"
                                }`}
                              />
                              <span
                                className={`text-elder-friendly ${
                                  appointment.preparationCompleted ? "text-green-600" : "text-gray-500"
                                }`}
                              >
                                Patient Preparation Complete
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <CheckCircle
                                className={`h-5 w-5 ${appointment.safetyChecked ? "text-green-500" : "text-gray-300"}`}
                              />
                              <span
                                className={`text-elder-friendly ${
                                  appointment.safetyChecked ? "text-green-600" : "text-gray-500"
                                }`}
                              >
                                Safety Guidelines Reviewed
                              </span>
                            </div>
                          </div>
                          {(!appointment.preparationCompleted || !appointment.safetyChecked) && (
                            <div className="flex items-center gap-2 text-amber-600 bg-amber-50 p-2 rounded">
                              <AlertTriangle className="h-4 w-4" />
                              <span className="text-sm">Checklist incomplete - Review before starting session</span>
                            </div>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          {appointment.status === "scheduled" && (
                            <>
                              <Button size="sm" className="text-elder-friendly">
                                Start Session
                              </Button>
                              <Button size="sm" variant="outline" className="text-elder-friendly bg-transparent">
                                View Patient
                              </Button>
                              <Button size="sm" variant="outline" className="text-elder-friendly bg-transparent">
                                Reschedule
                              </Button>
                            </>
                          )}
                          {appointment.status === "in_progress" && (
                            <>
                              <Button size="sm" className="text-elder-friendly">
                                Complete Session
                              </Button>
                              <Button size="sm" variant="outline" className="text-elder-friendly bg-transparent">
                                Add Notes
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </RoleGuard>
  )
}
