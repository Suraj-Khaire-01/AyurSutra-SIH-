import { type NextRequest, NextResponse } from "next/server"
import { safetyMonitor } from "@/lib/safety-monitor"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const patientId = searchParams.get("patientId")
  const severity = searchParams.get("severity") as any

  try {
    if (patientId) {
      const safetyCheck = await safetyMonitor.checkPatientSafety(patientId)
      return NextResponse.json({ safetyCheck })
    }

    const alerts = await safetyMonitor.getActiveAlerts(severity)
    const stats = await safetyMonitor.getNotificationStats()

    return NextResponse.json({ alerts, stats })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch safety data" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const alertData = await request.json()
    const alert = await safetyMonitor.createAlert(alertData)
    return NextResponse.json({ alert })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create alert" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { alertId, resolvedBy } = await request.json()
    const resolved = await safetyMonitor.resolveAlert(alertId, resolvedBy)

    if (!resolved) {
      return NextResponse.json({ error: "Alert not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to resolve alert" }, { status: 500 })
  }
}
