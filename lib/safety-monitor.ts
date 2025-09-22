// Safety monitoring system for Panchakarma treatments
export interface SafetyAlert {
  id: string
  patientId: string
  type: "compliance" | "symptom" | "schedule" | "emergency"
  severity: "low" | "medium" | "high" | "critical"
  message: string
  timestamp: Date
  resolved: boolean
  actionRequired: string
}

export interface NotificationPreference {
  userId: string
  email: boolean
  sms: boolean
  inApp: boolean
  emergencyOnly: boolean
}

export class SafetyMonitor {
  private alerts: SafetyAlert[] = []
  private notificationPreferences: Map<string, NotificationPreference> = new Map()

  constructor() {
    this.initializeMockData()
  }

  private initializeMockData() {
    // Mock safety alerts
    this.alerts = [
      {
        id: "alert_1",
        patientId: "patient_1",
        type: "compliance",
        severity: "high",
        message: "Patient missed fasting requirement for Virechana treatment",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        resolved: false,
        actionRequired: "Reschedule treatment and counsel patient on preparation",
      },
      {
        id: "alert_2",
        patientId: "patient_2",
        type: "symptom",
        severity: "medium",
        message: "Patient reported severe nausea after Abhyanga session",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
        resolved: false,
        actionRequired: "Contact patient and assess need for medical evaluation",
      },
      {
        id: "alert_3",
        patientId: "patient_3",
        type: "schedule",
        severity: "medium",
        message: "Minimum gap violation: Swedana scheduled too soon after Abhyanga",
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
        resolved: true,
        actionRequired: "Treatment automatically rescheduled",
      },
    ]
  }

  async createAlert(alert: Omit<SafetyAlert, "id" | "timestamp" | "resolved">): Promise<SafetyAlert> {
    const newAlert: SafetyAlert = {
      ...alert,
      id: `alert_${Date.now()}`,
      timestamp: new Date(),
      resolved: false,
    }

    this.alerts.unshift(newAlert)
    await this.sendNotifications(newAlert)
    return newAlert
  }

  async getActiveAlerts(severity?: SafetyAlert["severity"]): Promise<SafetyAlert[]> {
    let activeAlerts = this.alerts.filter((alert) => !alert.resolved)

    if (severity) {
      activeAlerts = activeAlerts.filter((alert) => alert.severity === severity)
    }

    return activeAlerts.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
  }

  async resolveAlert(alertId: string, resolvedBy: string): Promise<boolean> {
    const alertIndex = this.alerts.findIndex((alert) => alert.id === alertId)
    if (alertIndex === -1) return false

    this.alerts[alertIndex].resolved = true
    return true
  }

  async checkPatientSafety(patientId: string): Promise<{
    safe: boolean
    alerts: SafetyAlert[]
    recommendations: string[]
  }> {
    const patientAlerts = this.alerts.filter((alert) => alert.patientId === patientId && !alert.resolved)

    const criticalAlerts = patientAlerts.filter((alert) => alert.severity === "critical" || alert.severity === "high")

    const recommendations: string[] = []

    if (criticalAlerts.length > 0) {
      recommendations.push("Immediate medical evaluation required")
      recommendations.push("Suspend all treatments until cleared")
    } else if (patientAlerts.length > 0) {
      recommendations.push("Monitor patient closely")
      recommendations.push("Consider treatment modifications")
    }

    return {
      safe: criticalAlerts.length === 0,
      alerts: patientAlerts,
      recommendations,
    }
  }

  private async sendNotifications(alert: SafetyAlert): Promise<void> {
    // Mock notification sending
    console.log(`[Safety Alert] ${alert.severity.toUpperCase()}: ${alert.message}`)

    // In real implementation, would send SMS, email, push notifications
    if (alert.severity === "critical") {
      console.log("🚨 CRITICAL ALERT - Immediate action required")
    }
  }

  async getNotificationStats(): Promise<{
    totalAlerts: number
    criticalAlerts: number
    resolvedToday: number
    averageResolutionTime: number
  }> {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const resolvedToday = this.alerts.filter((alert) => alert.resolved && alert.timestamp >= today).length

    return {
      totalAlerts: this.alerts.length,
      criticalAlerts: this.alerts.filter((alert) => alert.severity === "critical" && !alert.resolved).length,
      resolvedToday,
      averageResolutionTime: 2.5, // Mock average in hours
    }
  }
}

export const safetyMonitor = new SafetyMonitor()
