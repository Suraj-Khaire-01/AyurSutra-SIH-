"use client"

import { useState } from "react"
import { RoleGuard } from "@/components/auth/role-guard"
import { Navbar } from "@/components/layout/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Search, User, Calendar, AlertTriangle, TrendingUp } from "lucide-react"
import Link from "next/link"

const mockPatients = [
  {
    id: "1",
    name: "Rajesh Kumar",
    age: 58,
    phone: "+91-9876543210",
    currentTreatment: "Stress Relief Package",
    progress: 40,
    lastSession: "2024-01-12",
    nextSession: "2024-01-15",
    status: "active",
    riskLevel: "low",
    recentSymptoms: ["mild_headache", "good_sleep"],
    severityLevel: 3,
  },
  {
    id: "2",
    name: "Meera Patel",
    age: 45,
    phone: "+91-9876543211",
    currentTreatment: "Detox & Rejuvenation",
    progress: 65,
    lastSession: "2024-01-13",
    nextSession: "2024-01-16",
    status: "active",
    riskLevel: "medium",
    recentSymptoms: ["fatigue", "stress"],
    severityLevel: 7,
  },
  {
    id: "3",
    name: "Arjun Singh",
    age: 62,
    phone: "+91-9876543212",
    currentTreatment: "Joint Pain Relief",
    progress: 25,
    lastSession: "2024-01-10",
    nextSession: "2024-01-14",
    status: "active",
    riskLevel: "high",
    recentSymptoms: ["joint_pain", "sleep_issues"],
    severityLevel: 8,
  },
  {
    id: "4",
    name: "Sunita Devi",
    age: 52,
    phone: "+91-9876543213",
    currentTreatment: "Digestive Health",
    progress: 80,
    lastSession: "2024-01-11",
    nextSession: "2024-01-17",
    status: "active",
    riskLevel: "low",
    recentSymptoms: ["better_digestion", "increased_energy"],
    severityLevel: 2,
  },
]

export default function TherapistPatients() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRisk, setSelectedRisk] = useState<string>("all")

  const filteredPatients = mockPatients.filter((patient) => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRisk = selectedRisk === "all" || patient.riskLevel === selectedRisk
    return matchesSearch && matchesRisk
  })

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "default"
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
              <h1 className="text-3xl font-bold text-foreground text-elder-large">My Patients</h1>
              <p className="text-muted-foreground text-elder-friendly">Manage and monitor your patient treatments</p>
            </div>
          </div>

          {/* Filters */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-elder-friendly">Filter Patients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search patients by name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 text-elder-friendly"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={selectedRisk === "all" ? "default" : "outline"}
                    onClick={() => setSelectedRisk("all")}
                    className="text-elder-friendly"
                  >
                    All
                  </Button>
                  <Button
                    variant={selectedRisk === "high" ? "destructive" : "outline"}
                    onClick={() => setSelectedRisk("high")}
                    className="text-elder-friendly"
                  >
                    High Risk
                  </Button>
                  <Button
                    variant={selectedRisk === "medium" ? "secondary" : "outline"}
                    onClick={() => setSelectedRisk("medium")}
                    className="text-elder-friendly"
                  >
                    Medium Risk
                  </Button>
                  <Button
                    variant={selectedRisk === "low" ? "default" : "outline"}
                    onClick={() => setSelectedRisk("low")}
                    className="text-elder-friendly"
                  >
                    Low Risk
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Patient List */}
          <div className="grid gap-6">
            {filteredPatients.map((patient) => (
              <Card key={patient.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="grid lg:grid-cols-4 gap-6">
                    {/* Patient Info */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <User className="h-5 w-5 text-primary" />
                        <h3 className="font-semibold text-elder-friendly">{patient.name}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">Age: {patient.age}</p>
                      <p className="text-sm text-muted-foreground">{patient.phone}</p>
                      <Badge variant={getRiskColor(patient.riskLevel)} className="text-elder-friendly">
                        {patient.riskLevel} risk
                      </Badge>
                    </div>

                    {/* Treatment Info */}
                    <div className="space-y-2">
                      <h4 className="font-medium text-elder-friendly">Current Treatment</h4>
                      <p className="text-sm text-muted-foreground">{patient.currentTreatment}</p>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">{patient.progress}% complete</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${patient.progress}%` }}></div>
                      </div>
                    </div>

                    {/* Schedule Info */}
                    <div className="space-y-2">
                      <h4 className="font-medium text-elder-friendly">Schedule</h4>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>Last: {patient.lastSession}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span>Next: {patient.nextSession}</span>
                      </div>
                    </div>

                    {/* Recent Symptoms */}
                    <div className="space-y-2">
                      <h4 className="font-medium text-elder-friendly">Recent Symptoms</h4>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {patient.recentSymptoms.map((symptom, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {symptom.replace("_", " ")}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        {patient.severityLevel > 6 && <AlertTriangle className="h-4 w-4 text-amber-500" />}
                        <span className="text-sm">Severity: {patient.severityLevel}/10</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-6 pt-4 border-t">
                    <Button size="sm" className="text-elder-friendly">
                      View Details
                    </Button>
                    <Button size="sm" variant="outline" className="text-elder-friendly bg-transparent">
                      Update Notes
                    </Button>
                    <Button size="sm" variant="outline" className="text-elder-friendly bg-transparent">
                      Schedule Session
                    </Button>
                    {patient.riskLevel === "high" && (
                      <Button size="sm" variant="destructive" className="text-elder-friendly">
                        Safety Review
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPatients.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-elder-friendly text-muted-foreground">
                  No patients found matching your search criteria
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </RoleGuard>
  )
}
