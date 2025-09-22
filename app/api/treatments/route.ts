import { type NextRequest, NextResponse } from "next/server"
import { mockTreatmentTypes } from "@/lib/db-config"

export async function GET(request: NextRequest) {
  try {
    // Return all treatment types
    return NextResponse.json({
      treatments: mockTreatmentTypes,
    })
  } catch (error) {
    console.error("Treatments API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const treatmentData = await request.json()

    // Mock creation - implement actual database insertion
    const newTreatment = {
      id: Date.now().toString(),
      ...treatmentData,
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json(
      {
        treatment: newTreatment,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Create treatment API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
