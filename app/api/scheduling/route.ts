import { type NextRequest, NextResponse } from "next/server"
import { scheduler } from "@/lib/scheduling-engine"

export async function POST(request: NextRequest) {
  try {
    const { patientId, treatmentPlan, startDate, preferredTimes } = await request.json()

    const schedule = await scheduler.generateOptimalSchedule(
      patientId,
      treatmentPlan,
      new Date(startDate),
      preferredTimes,
    )

    return NextResponse.json({ schedule })
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate schedule" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const patientId = searchParams.get("patientId")
  const treatmentId = searchParams.get("treatmentId")

  if (!patientId || !treatmentId) {
    return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
  }

  try {
    const compliance = await scheduler.checkPatientCompliance(patientId, treatmentId)
    return NextResponse.json({ compliance })
  } catch (error) {
    return NextResponse.json({ error: "Failed to check compliance" }, { status: 500 })
  }
}
