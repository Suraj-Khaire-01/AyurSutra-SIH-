// Smart scheduling engine for Panchakarma treatments
export interface TreatmentRule {
  id: string
  name: string
  minGapHours: number
  maxSessionsPerDay: number
  requiredPreparation: string[]
  conflictsWith: string[]
  mustFollowTreatments: string[]
}

export interface SchedulingSlot {
  datetime: Date
  therapistId: string
  available: boolean
  reason?: string
}

export class PanchakarmaScheduler {
  private treatmentRules: Map<string, TreatmentRule> = new Map()

  constructor() {
    this.initializeTreatmentRules()
  }

  private initializeTreatmentRules() {
    const rules: TreatmentRule[] = [
      {
        id: "abhyanga",
        name: "Abhyanga (Oil Massage)",
        minGapHours: 2,
        maxSessionsPerDay: 1,
        requiredPreparation: ["light_meal_2hrs_before"],
        conflictsWith: ["swedana"],
        mustFollowTreatments: [],
      },
      {
        id: "swedana",
        name: "Swedana (Steam Therapy)",
        minGapHours: 4,
        maxSessionsPerDay: 1,
        requiredPreparation: ["empty_stomach", "hydration"],
        conflictsWith: ["abhyanga"],
        mustFollowTreatments: ["abhyanga"],
      },
      {
        id: "virechana",
        name: "Virechana (Purgation)",
        minGapHours: 24,
        maxSessionsPerDay: 1,
        requiredPreparation: ["fasting_12hrs", "medication_compliance"],
        conflictsWith: ["all"],
        mustFollowTreatments: ["abhyanga", "swedana"],
      },
      {
        id: "basti",
        name: "Basti (Enema Therapy)",
        minGapHours: 12,
        maxSessionsPerDay: 1,
        requiredPreparation: ["light_meal_3hrs_before", "bowel_preparation"],
        conflictsWith: ["virechana"],
        mustFollowTreatments: [],
      },
    ]

    rules.forEach((rule) => this.treatmentRules.set(rule.id, rule))
  }

  async generateOptimalSchedule(
    patientId: string,
    treatmentPlan: string[],
    startDate: Date,
    preferredTimes: string[],
  ): Promise<SchedulingSlot[]> {
    const schedule: SchedulingSlot[] = []
    let currentDate = new Date(startDate)

    for (const treatmentId of treatmentPlan) {
      const rule = this.treatmentRules.get(treatmentId)
      if (!rule) continue

      const slot = await this.findNextAvailableSlot(patientId, treatmentId, currentDate, preferredTimes, schedule)

      if (slot) {
        schedule.push(slot)
        currentDate = new Date(slot.datetime.getTime() + rule.minGapHours * 60 * 60 * 1000)
      }
    }

    return schedule
  }

  private async findNextAvailableSlot(
    patientId: string,
    treatmentId: string,
    fromDate: Date,
    preferredTimes: string[],
    existingSchedule: SchedulingSlot[],
  ): Promise<SchedulingSlot | null> {
    const rule = this.treatmentRules.get(treatmentId)
    if (!rule) return null

    // Check safety rules and conflicts
    const safetyCheck = this.validateSafetyRules(treatmentId, existingSchedule)
    if (!safetyCheck.safe) {
      return {
        datetime: fromDate,
        therapistId: "",
        available: false,
        reason: safetyCheck.reason,
      }
    }

    // Find optimal time slot
    const optimalTime = this.calculateOptimalTime(fromDate, preferredTimes, rule)

    return {
      datetime: optimalTime,
      therapistId: "therapist_1", // In real app, would check therapist availability
      available: true,
    }
  }

  private validateSafetyRules(
    treatmentId: string,
    existingSchedule: SchedulingSlot[],
  ): { safe: boolean; reason?: string } {
    const rule = this.treatmentRules.get(treatmentId)
    if (!rule) return { safe: false, reason: "Unknown treatment type" }

    // Check for conflicts with existing treatments
    const recentTreatments = existingSchedule.filter((slot) => {
      const hoursDiff = (Date.now() - slot.datetime.getTime()) / (1000 * 60 * 60)
      return hoursDiff < rule.minGapHours
    })

    if (recentTreatments.length > 0) {
      return {
        safe: false,
        reason: `Must wait ${rule.minGapHours} hours after previous treatment`,
      }
    }

    return { safe: true }
  }

  private calculateOptimalTime(fromDate: Date, preferredTimes: string[], rule: TreatmentRule): Date {
    // AI-optimized scheduling logic
    const optimalHour = preferredTimes.length > 0 ? Number.parseInt(preferredTimes[0].split(":")[0]) : 10

    const scheduledDate = new Date(fromDate)
    scheduledDate.setHours(optimalHour, 0, 0, 0)

    // Ensure it's not in the past
    if (scheduledDate < new Date()) {
      scheduledDate.setDate(scheduledDate.getDate() + 1)
    }

    return scheduledDate
  }

  async checkPatientCompliance(
    patientId: string,
    treatmentId: string,
  ): Promise<{
    compliant: boolean
    violations: string[]
  }> {
    const rule = this.treatmentRules.get(treatmentId)
    if (!rule) return { compliant: false, violations: ["Unknown treatment"] }

    // Mock compliance check - in real app would check patient logs
    const violations: string[] = []

    // Simulate checking preparation requirements
    if (rule.requiredPreparation.includes("fasting_12hrs")) {
      // Check if patient logged fasting compliance
      const fastingCompliant = Math.random() > 0.3 // Mock check
      if (!fastingCompliant) {
        violations.push("12-hour fasting requirement not met")
      }
    }

    if (rule.requiredPreparation.includes("medication_compliance")) {
      const medicationCompliant = Math.random() > 0.2 // Mock check
      if (!medicationCompliant) {
        violations.push("Prescribed medications not taken as directed")
      }
    }

    return {
      compliant: violations.length === 0,
      violations,
    }
  }
}

export const scheduler = new PanchakarmaScheduler()
