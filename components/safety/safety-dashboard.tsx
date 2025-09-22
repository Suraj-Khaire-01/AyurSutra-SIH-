"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Shield, Clock, CheckCircle, Bell } from "lucide-react"

interface SafetyAlert {
  id: string
  patientId: string
  type: "compliance" | "symptom" | "schedule" | "emergency"
  severity: "low" | "medium" | "high" | "critical"
  message: string
  timestamp: Date
  resolved: boolean
  actionRequired: string
}

interface SafetyStats {
  totalAlerts: number
  criticalAlerts: number
  resolvedToday: number
  averageResolutionTime: number
}

export function SafetyDashboard() {
  const [alerts, setAlerts] = useState<SafetyAlert[]>([])
  const [stats, setStats] = useState<SafetyStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSafetyData()
  }, [])

  const fetchSafetyData = async () => {
    try {
      const response = await fetch("/api/safety")
      const data = await response.json()
      setAlerts(data.alerts || [])
      setStats(data.stats)
    } catch (error) {
      console.error("Failed to fetch safety data:", error)
    } finally {
      setLoading(false)
    }
  }

  const resolveAlert = async (alertId: string) => {
    try {
      await fetch("/api/safety", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ alertId, resolvedBy: "current_user" }),
      })

      setAlerts((prev) => prev.filter((alert) => alert.id !== alertId))
    } catch (error) {
      console.error("Failed to resolve alert:", error)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
      case "high":
        return <AlertTriangle className="h-4 w-4" />
      case "medium":
        return <Clock className="h-4 w-4" />
      case "low":
        return <Bell className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
  }

  if (loading) {
    return <div className="p-6">Loading safety dashboard...</div>
  }

  return (
    <div className="space-y-6">
      {/* Safety Stats */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-8 w-8 text-red-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.criticalAlerts}</div>
                  <div className="text-sm text-gray-500">Critical Alerts</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Shield className="h-8 w-8 text-emerald-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.totalAlerts}</div>
                  <div className="text-sm text-gray-500">Total Alerts</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.resolvedToday}</div>
                  <div className="text-sm text-gray-500">Resolved Today</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Clock className="h-8 w-8 text-amber-600" />
                <div>
                  <div className="text-2xl font-bold">{stats.averageResolutionTime}h</div>
                  <div className="text-sm text-gray-500">Avg Resolution</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Active Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Active Safety Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          {alerts.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Shield className="h-12 w-12 mx-auto mb-4 text-emerald-500" />
              <div className="text-lg font-medium">All Clear!</div>
              <div>No active safety alerts at this time.</div>
            </div>
          ) : (
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className={`p-4 border rounded-lg ${getSeverityColor(alert.severity)}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      {getSeverityIcon(alert.severity)}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs">
                            {alert.type.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            Patient: {alert.patientId}
                          </Badge>
                        </div>
                        <div className="font-medium mb-1">{alert.message}</div>
                        <div className="text-sm opacity-75 mb-2">Action Required: {alert.actionRequired}</div>
                        <div className="text-xs opacity-60">{new Date(alert.timestamp).toLocaleString()}</div>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => resolveAlert(alert.id)} className="ml-4">
                      Resolve
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
