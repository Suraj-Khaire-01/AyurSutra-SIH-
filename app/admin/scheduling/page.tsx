"use client"

import { SmartScheduler } from "@/components/scheduling/smart-scheduler"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Users, Clock, AlertTriangle } from "lucide-react"

export default function SchedulingPage() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Smart Scheduling</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-emerald-600" />
              <div>
                <div className="text-2xl font-bold">24</div>
                <div className="text-sm text-gray-500">Scheduled Today</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-bold">8</div>
                <div className="text-sm text-gray-500">Active Patients</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-amber-600" />
              <div>
                <div className="text-2xl font-bold">3</div>
                <div className="text-sm text-gray-500">Pending Reschedule</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-8 w-8 text-red-600" />
              <div>
                <div className="text-2xl font-bold">2</div>
                <div className="text-sm text-gray-500">Safety Alerts</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SmartScheduler
          patientId="patient_1"
          onScheduleGenerated={(schedule) => {
            console.log("Schedule generated:", schedule)
          }}
        />

        <Card>
          <CardHeader>
            <CardTitle>Recent Safety Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 border border-red-200 bg-red-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  <span className="font-medium">Patient Compliance Issue</span>
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  Patient ID: P001 - Fasting requirement not met for Virechana
                </div>
                <div className="text-xs text-gray-500 mt-1">2 hours ago</div>
              </div>

              <div className="p-3 border border-amber-200 bg-amber-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-600" />
                  <span className="font-medium">Schedule Conflict</span>
                </div>
                <div className="text-sm text-gray-600 mt-1">Patient ID: P003 - Minimum gap violation detected</div>
                <div className="text-xs text-gray-500 mt-1">4 hours ago</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
