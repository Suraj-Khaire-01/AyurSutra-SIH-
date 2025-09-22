"use client"

import type React from "react"

import { useState } from "react"
import { RoleGuard } from "@/components/auth/role-guard"
import { Navbar } from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { ArrowLeft, Heart, AlertTriangle } from "lucide-react"
import Link from "next/link"

const commonSymptoms = [
  { id: "headache", label: "Headache" },
  { id: "fatigue", label: "Fatigue" },
  { id: "stress", label: "Stress/Anxiety" },
  { id: "sleep_issues", label: "Sleep Issues" },
  { id: "digestive_issues", label: "Digestive Issues" },
  { id: "joint_pain", label: "Joint Pain" },
  { id: "muscle_tension", label: "Muscle Tension" },
  { id: "mood_changes", label: "Mood Changes" },
  { id: "energy_low", label: "Low Energy" },
  { id: "appetite_changes", label: "Appetite Changes" },
]

const positiveSymptoms = [
  { id: "good_sleep", label: "Good Sleep Quality" },
  { id: "increased_energy", label: "Increased Energy" },
  { id: "improved_mood", label: "Improved Mood" },
  { id: "better_digestion", label: "Better Digestion" },
  { id: "reduced_stress", label: "Reduced Stress" },
  { id: "pain_relief", label: "Pain Relief" },
]

export default function PatientSymptoms() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([])
  const [selectedPositive, setSelectedPositive] = useState<string[]>([])
  const [severity, setSeverity] = useState([5])
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSymptomChange = (symptomId: string, checked: boolean) => {
    if (checked) {
      setSelectedSymptoms([...selectedSymptoms, symptomId])
    } else {
      setSelectedSymptoms(selectedSymptoms.filter((id) => id !== symptomId))
    }
  }

  const handlePositiveChange = (symptomId: string, checked: boolean) => {
    if (checked) {
      setSelectedPositive([...selectedPositive, symptomId])
    } else {
      setSelectedPositive(selectedPositive.filter((id) => id !== symptomId))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Mock submission - replace with actual API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Reset form
    setSelectedSymptoms([])
    setSelectedPositive([])
    setSeverity([5])
    setNotes("")
    setIsSubmitting(false)

    alert("Symptoms logged successfully! Your therapist will review them.")
  }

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
              <h1 className="text-3xl font-bold text-foreground text-elder-large">Log Symptoms</h1>
              <p className="text-muted-foreground text-elder-friendly">
                Track your daily health and treatment progress
              </p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Current Symptoms */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-elder-friendly">
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                    Current Symptoms or Concerns
                  </CardTitle>
                  <CardDescription className="text-elder-friendly">
                    Select any symptoms you're currently experiencing
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {commonSymptoms.map((symptom) => (
                      <div key={symptom.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={symptom.id}
                          checked={selectedSymptoms.includes(symptom.id)}
                          onCheckedChange={(checked) => handleSymptomChange(symptom.id, checked as boolean)}
                        />
                        <Label htmlFor={symptom.id} className="text-elder-friendly cursor-pointer">
                          {symptom.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Positive Changes */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-elder-friendly">
                    <Heart className="h-5 w-5 text-green-500" />
                    Positive Changes
                  </CardTitle>
                  <CardDescription className="text-elder-friendly">
                    Select any improvements you've noticed
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {positiveSymptoms.map((symptom) => (
                      <div key={symptom.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`positive_${symptom.id}`}
                          checked={selectedPositive.includes(symptom.id)}
                          onCheckedChange={(checked) => handlePositiveChange(symptom.id, checked as boolean)}
                        />
                        <Label htmlFor={`positive_${symptom.id}`} className="text-elder-friendly cursor-pointer">
                          {symptom.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Severity Level */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-elder-friendly">Overall Severity Level</CardTitle>
                  <CardDescription className="text-elder-friendly">
                    Rate your overall discomfort level today (1 = minimal, 10 = severe)
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="px-4">
                    <Slider value={severity} onValueChange={setSeverity} max={10} min={1} step={1} className="w-full" />
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground px-4">
                    <span>1 - Minimal</span>
                    <span className="font-semibold text-lg text-foreground">{severity[0]}</span>
                    <span>10 - Severe</span>
                  </div>
                </CardContent>
              </Card>

              {/* Additional Notes */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-elder-friendly">Additional Notes</CardTitle>
                  <CardDescription className="text-elder-friendly">
                    Any other details you'd like to share with your therapist
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Describe any other symptoms, changes, or concerns..."
                    className="min-h-[120px] text-elder-friendly"
                  />
                </CardContent>
              </Card>

              {/* Submit Button */}
              <div className="flex justify-center">
                <Button type="submit" size="lg" className="text-elder-large px-12 py-4" disabled={isSubmitting}>
                  {isSubmitting ? "Logging Symptoms..." : "Log Symptoms"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </RoleGuard>
  )
}
