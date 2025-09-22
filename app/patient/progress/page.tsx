"use client"

import { RoleGuard } from "@/components/auth/role-guard"
import { Navbar } from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, TrendingUp, Calendar, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"

const mockTreatmentPlan = {
  name: "Stress Relief & Rejuvenation Package",
  startDate: "2024-01-01",
  endDate: "2024-02-15",
  progress: 40,
  totalSessions: 10,
  completedSessions: 4,
  upcomingSessions: 2,
  status: "active",
}

const mockSessionHistory = [
  {
    id: "1",
    date: "2024-01-12",
    treatment: "Abhyanga",
    therapist: "Dr. Priya Sharma",
    status: "completed",
    feedback: "Patient responded well, reported feeling relaxed",
    patientNotes: "Felt very energized after the session",
  },
  {
    id: "2",
    date: "2024-01-10",
    treatment: "Swedana",
    therapist: "Dr. Priya Sharma",
    status: "completed",
    feedback: "Good detoxification response, patient tolerated well",
    patientNotes: "Slight fatigue initially, then felt refreshed",
  },
  {
    id: "3",
    date: "2024-01-08",
    treatment: "Abhyanga",
    therapist: "Dr. Priya Sharma",
    status: "completed",
    feedback: "Excellent response, muscle tension reduced significantly",
    patientNotes: "Best sleep in weeks after this session",
  },
  {
    id: "4",
    date: "2024-01-05",
    treatment: "Abhyanga",
    therapist: "Dr. Priya Sharma",
    status: "completed",
    feedback: "Initial session went well, patient adapted quickly",
    patientNotes: "A bit nervous at first but very comfortable",
  },
]

const mockProgressMetrics = [
  { label: "Stress Level", current: 4, initial: 8, improvement: 50 },
  { label: "Sleep Quality", current: 7, initial: 4, improvement: 75 },
  { label: "Energy Level", current: 6, initial: 3, improvement: 100 },
  { label: "Overall Wellbeing", current: 7, initial: 4, improvement: 75 },
]

export default function PatientProgress() {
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
              <h1 className="text-3xl font-bold text-foreground text-elder-large">Treatment Progress</h1>
              <p className="text-muted-foreground text-elder-friendly">
                Track your healing journey and recovery milestones
              </p>
            </div>
          </div>

          {/* Treatment Plan Overview */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-elder-friendly">{mockTreatmentPlan.name}</CardTitle>
              <CardDescription className="text-elder-friendly">
                {mockTreatmentPlan.startDate} - {mockTreatmentPlan.endDate}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{mockTreatmentPlan.completedSessions}</div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">{mockTreatmentPlan.upcomingSessions}</div>
                  <div className="text-sm text-muted-foreground">Upcoming</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">{mockTreatmentPlan.totalSessions}</div>
                  <div className="text-sm text-muted-foreground">Total Sessions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{mockTreatmentPlan.progress}%</div>
                  <div className="text-sm text-muted-foreground">Complete</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Overall Progress</span>
                  <span>{mockTreatmentPlan.progress}%</span>
                </div>
                <Progress value={mockTreatmentPlan.progress} className="h-3" />
              </div>
            </CardContent>
          </Card>

          {/* Progress Metrics */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-elder-friendly">
                <TrendingUp className="h-5 w-5" />
                Health Improvements
              </CardTitle>
              <CardDescription className="text-elder-friendly">Your progress in key wellness areas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {mockProgressMetrics.map((metric, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-elder-friendly">{metric.label}</span>
                      <Badge variant="outline" className="text-green-600">
                        +{metric.improvement}% improvement
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Initial: {metric.initial}/10</span>
                        <span>Current: {metric.current}/10</span>
                      </div>
                      <Progress value={(metric.current / 10) * 100} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Session History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-elder-friendly">
                <Calendar className="h-5 w-5" />
                Session History
              </CardTitle>
              <CardDescription className="text-elder-friendly">
                Detailed record of your completed treatments
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {mockSessionHistory.map((session) => (
                <div key={session.id} className="border rounded-lg p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-elder-friendly">{session.treatment}</h4>
                      <p className="text-sm text-muted-foreground">with {session.therapist}</p>
                    </div>
                    <div className="text-right">
                      <Badge className="mb-2">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {session.status}
                      </Badge>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 mr-1" />
                        {session.date}
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h5 className="font-medium text-blue-800 mb-2">Therapist Notes</h5>
                      <p className="text-sm text-blue-700 text-elder-friendly">{session.feedback}</p>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h5 className="font-medium text-green-800 mb-2">Your Experience</h5>
                      <p className="text-sm text-green-700 text-elder-friendly">{session.patientNotes}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </RoleGuard>
  )
}
