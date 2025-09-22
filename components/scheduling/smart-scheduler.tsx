"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, AlertTriangle, CheckCircle } from "lucide-react"

interface SchedulingSlot {
  datetime: Date
  therapistId: string
  available: boolean
  reason?: string
}

interface SmartSchedulerProps {
  patientId: string
  onScheduleGenerated?: (schedule: SchedulingSlot[]) => void
}

export function SmartScheduler({ patientId, onScheduleGenerated }: SmartSchedulerProps) {
  const [selectedTreatments, setSelectedTreatments] = useState<string[]>([])
  const [startDate, setStartDate] = useState<string>("")
  const [preferredTimes, setPreferredTimes] = useState<string[]>(["10:00"])
  const [generatedSchedule, setGeneratedSchedule] = useState<SchedulingSlot[]>([])
  const [loading, setLoading] = useState(false)

  const treatmentOptions = [
    { id: "abhyanga", name: "Abhyanga (Oil Massage)", duration: "60 min" },
    { id: "swedana", name: "Swedana (Steam Therapy)", duration: "45 min" },
    { id: "virechana", name: "Virechana (Purgation)", duration: "120 min" },
    { id: "basti", name: "Basti (Enema Therapy)", duration: "90 min" },
  ]

  const handleGenerateSchedule = async () => {
    if (!startDate || selectedTreatments.length === 0) return

    setLoading(true)
    try {
      const response = await fetch("/api/scheduling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          treatmentPlan: selectedTreatments,
          startDate,
          preferredTimes,
        }),
      })

      const data = await response.json()
      setGeneratedSchedule(data.schedule)
      onScheduleGenerated?.(data.schedule)
    } catch (error) {
      console.error("Failed to generate schedule:", error)
    } finally {
      setLoading(false)
    }
  }

  const toggleTreatment = (treatmentId: string) => {
    setSelectedTreatments((prev) =>
      prev.includes(treatmentId) ? prev.filter((id) => id !== treatmentId) : [...prev, treatmentId],
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Smart Treatment Scheduler
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Select Treatments</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {treatmentOptions.map((treatment) => (
                <div
                  key={treatment.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    selectedTreatments.includes(treatment.id)
                      ? "border-emerald-500 bg-emerald-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => toggleTreatment(treatment.id)}
                >
                  <div className="font-medium">{treatment.name}</div>
                  <div className="text-sm text-gray-500">{treatment.duration}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Preferred Time</label>
              <select
                value={preferredTimes[0]}
                onChange={(e) => setPreferredTimes([e.target.value])}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="09:00">9:00 AM</option>
                <option value="10:00">10:00 AM</option>
                <option value="11:00">11:00 AM</option>
                <option value="14:00">2:00 PM</option>
                <option value="15:00">3:00 PM</option>
                <option value="16:00">4:00 PM</option>
              </select>
            </div>
          </div>

          <Button
            onClick={handleGenerateSchedule}
            disabled={loading || !startDate || selectedTreatments.length === 0}
            className="w-full"
          >
            {loading ? "Generating Schedule..." : "Generate Optimal Schedule"}
          </Button>
        </CardContent>
      </Card>

      {generatedSchedule.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Treatment Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {generatedSchedule.map((slot, index) => (
                <div
                  key={index}
                  className={`p-4 border rounded-lg ${
                    slot.available ? "border-emerald-200 bg-emerald-50" : "border-red-200 bg-red-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {slot.available ? (
                        <CheckCircle className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-red-600" />
                      )}
                      <div>
                        <div className="font-medium">
                          {selectedTreatments[index] &&
                            treatmentOptions.find((t) => t.id === selectedTreatments[index])?.name}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {slot.datetime.toLocaleDateString()} at{" "}
                          {slot.datetime.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </div>
                    </div>
                    <Badge variant={slot.available ? "default" : "destructive"}>
                      {slot.available ? "Scheduled" : "Blocked"}
                    </Badge>
                  </div>
                  {slot.reason && <div className="mt-2 text-sm text-red-600">{slot.reason}</div>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
