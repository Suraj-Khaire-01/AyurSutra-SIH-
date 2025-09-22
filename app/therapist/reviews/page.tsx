"use client"

import { useState } from "react"
import { RoleGuard } from "@/components/auth/role-guard"
import { Navbar } from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, FileText, AlertTriangle, User, Calendar } from "lucide-react"
import Link from "next/link"

const mockSymptomLogs = [
  {
    id: "1",
    patient: "Rajesh Kumar",
    date: "2024-01-12",
    symptoms: ["mild_headache", "good_sleep"],
    positiveChanges: ["increased_energy", "better_digestion"],
    severity: 3,
    notes: "Feeling much better after the last session. Sleep quality has improved significantly.",
    requiresAttention: false,
    reviewed: false,
  },
  {
    id: "2",
    patient: "Meera Patel",
    date: "2024-01-12",
    symptoms: ["fatigue", "stress", "digestive_issues"],
    positiveChanges: ["reduced_stress"],
    severity: 7,
    notes: "Still experiencing fatigue but stress levels are decreasing. Some digestive discomfort after meals.",
    requiresAttention: true,
    reviewed: false,
  },
  {
    id: "3",
    patient: "Arjun Singh",
    date: "2024-01-11",
    symptoms: ["joint_pain", "sleep_issues"],
    positiveChanges: [],
    severity: 8,
    notes: "Joint pain is quite severe, especially in the mornings. Having trouble sleeping due to discomfort.",
    requiresAttention: true,
    reviewed: false,
  },
  {
    id: "4",
    patient: "Sunita Devi",
    date: "2024-01-11",
    symptoms: [],
    positiveChanges: ["better_digestion", "increased_energy", "improved_mood"],
    severity: 2,
    notes: "Feeling wonderful! Energy levels are much higher and digestion has improved dramatically.",
    requiresAttention: false,
    reviewed: true,
  },
]

export default function TherapistReviews() {
  const [selectedLog, setSelectedLog] = useState<string | null>(null)
  const [response, setResponse] = useState("")
  const [filter, setFilter] = useState<"all" | "pending" | "attention">("pending")

  const filteredLogs = mockSymptomLogs.filter((log) => {
    switch (filter) {
      case "pending":
        return !log.reviewed
      case "attention":
        return log.requiresAttention && !log.reviewed
      case "all":
      default:
        return true
    }
  })

  const handleReview = (logId: string) => {
    // Mock review submission
    console.log(`Reviewing log ${logId} with response: ${response}`)
    setSelectedLog(null)
    setResponse("")
    alert("Response sent to patient successfully!")
  }

  const getSeverityColor = (severity: number) => {
    if (severity >= 7) return "destructive"
    if (severity >= 4) return "secondary"
    return "default"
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
              <h1 className="text-3xl font-bold text-foreground text-elder-large">Symptom Reviews</h1>
              <p className="text-muted-foreground text-elder-friendly">Review and respond to patient symptom logs</p>
            </div>
          </div>

          {/* Filter Tabs */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-elder-friendly">Filter Reviews</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button
                  variant={filter === "pending" ? "default" : "outline"}
                  onClick={() => setFilter("pending")}
                  className="text-elder-friendly"
                >
                  Pending Review ({mockSymptomLogs.filter((log) => !log.reviewed).length})
                </Button>
                <Button
                  variant={filter === "attention" ? "destructive" : "outline"}
                  onClick={() => setFilter("attention")}
                  className="text-elder-friendly"
                >
                  Needs Attention ({mockSymptomLogs.filter((log) => log.requiresAttention && !log.reviewed).length})
                </Button>
                <Button
                  variant={filter === "all" ? "default" : "outline"}
                  onClick={() => setFilter("all")}
                  className="text-elder-friendly"
                >
                  All Reviews
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Symptom Logs */}
          <div className="space-y-6">
            {filteredLogs.map((log) => (
              <Card key={log.id} className={`${log.requiresAttention ? "border-amber-200 bg-amber-50/30" : ""}`}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2 text-elder-friendly">
                        <User className="h-5 w-5" />
                        {log.patient}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2 text-elder-friendly">
                        <Calendar className="h-4 w-4" />
                        {log.date}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      {log.requiresAttention && (
                        <Badge variant="destructive" className="text-elder-friendly">
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Attention Required
                        </Badge>
                      )}
                      <Badge variant={getSeverityColor(log.severity)} className="text-elder-friendly">
                        Severity: {log.severity}/10
                      </Badge>
                      <Badge variant={log.reviewed ? "default" : "secondary"} className="text-elder-friendly">
                        {log.reviewed ? "Reviewed" : "Pending"}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Symptoms */}
                  {log.symptoms.length > 0 && (
                    <div>
                      <h4 className="font-medium text-elder-friendly mb-2 text-amber-800">Current Symptoms</h4>
                      <div className="flex flex-wrap gap-2">
                        {log.symptoms.map((symptom, index) => (
                          <Badge key={index} variant="outline" className="text-amber-700 border-amber-300">
                            {symptom.replace("_", " ")}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Positive Changes */}
                  {log.positiveChanges.length > 0 && (
                    <div>
                      <h4 className="font-medium text-elder-friendly mb-2 text-green-800">Positive Changes</h4>
                      <div className="flex flex-wrap gap-2">
                        {log.positiveChanges.map((change, index) => (
                          <Badge key={index} variant="outline" className="text-green-700 border-green-300">
                            {change.replace("_", " ")}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Patient Notes */}
                  <div>
                    <h4 className="font-medium text-elder-friendly mb-2">Patient Notes</h4>
                    <div className="bg-muted/30 rounded-lg p-4">
                      <p className="text-elder-friendly">{log.notes}</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {!log.reviewed && (
                    <div className="flex gap-2">
                      <Button
                        onClick={() => setSelectedLog(selectedLog === log.id ? null : log.id)}
                        className="text-elder-friendly"
                      >
                        {selectedLog === log.id ? "Cancel Review" : "Review & Respond"}
                      </Button>
                      <Button variant="outline" className="text-elder-friendly bg-transparent">
                        View Patient History
                      </Button>
                      {log.requiresAttention && (
                        <Button variant="destructive" className="text-elder-friendly">
                          Schedule Urgent Consultation
                        </Button>
                      )}
                    </div>
                  )}

                  {/* Response Form */}
                  {selectedLog === log.id && (
                    <div className="border-t pt-6 space-y-4">
                      <h4 className="font-medium text-elder-friendly">Your Response to Patient</h4>
                      <Textarea
                        value={response}
                        onChange={(e) => setResponse(e.target.value)}
                        placeholder="Write your response and recommendations for the patient..."
                        className="min-h-[120px] text-elder-friendly"
                      />
                      <div className="flex gap-2">
                        <Button onClick={() => handleReview(log.id)} className="text-elder-friendly">
                          Send Response
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setSelectedLog(null)
                            setResponse("")
                          }}
                          className="text-elder-friendly bg-transparent"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredLogs.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-elder-friendly text-muted-foreground">
                  No symptom logs found matching your filter criteria
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </RoleGuard>
  )
}
