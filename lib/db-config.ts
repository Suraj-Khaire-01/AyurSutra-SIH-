// Database configuration and connection utilities
// This would typically connect to MongoDB in a real application

export interface User {
  id: string
  email: string
  role: "patient" | "therapist" | "admin"
  firstName: string
  lastName: string
  phone?: string
  dateOfBirth?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Patient {
  id: string
  userId: string
  medicalHistory?: string
  allergies?: string
  emergencyContactName?: string
  emergencyContactPhone?: string
  preferredLanguage: string
  accessibilityNeeds?: string
  createdAt: string
  updatedAt: string
}

export interface Therapist {
  id: string
  userId: string
  licenseNumber?: string
  specializations: string[]
  yearsExperience?: number
  availableHours: Record<string, any>
  createdAt: string
  updatedAt: string
}

export interface TreatmentType {
  id: string
  name: string
  description?: string
  durationMinutes: number
  preparationRequirements?: string
  postTreatmentInstructions?: string
  safetyRules: Record<string, any>
  sequenceOrder?: number
  createdAt: string
}

export interface TreatmentPlan {
  id: string
  patientId: string
  therapistId?: string
  name: string
  description?: string
  startDate: string
  endDate?: string
  status: "active" | "completed" | "paused" | "cancelled"
  createdAt: string
  updatedAt: string
}

export interface TreatmentSession {
  id: string
  treatmentPlanId: string
  treatmentTypeId: string
  therapistId?: string
  scheduledDate: string
  scheduledTime: string
  durationMinutes: number
  status: "scheduled" | "in_progress" | "completed" | "cancelled" | "no_show"
  preparationCompleted: boolean
  safetyCheckPassed: boolean
  therapistNotes?: string
  patientFeedback?: string
  createdAt: string
  updatedAt: string
}

export interface SymptomLog {
  id: string
  patientId: string
  treatmentSessionId?: string
  symptoms: Record<string, any>
  severityLevel?: number
  loggedAt: string
  requiresAttention: boolean
  reviewedByTherapist: boolean
}

export interface Notification {
  id: string
  userId: string
  type: "reminder" | "alert" | "info" | "safety"
  title: string
  message: string
  scheduledFor?: string
  sentAt?: string
  readAt?: string
  priority: "low" | "normal" | "high" | "urgent"
  createdAt: string
}

export interface SafetyAlert {
  id: string
  patientId: string
  treatmentSessionId?: string
  alertType: string
  description: string
  severity: "low" | "medium" | "high" | "critical"
  resolved: boolean
  resolvedBy?: string
  resolvedAt?: string
  createdAt: string
}

// Mock data for development - replace with actual database calls
export const mockUsers: User[] = [
  {
    id: "1",
    email: "patient@example.com",
    role: "patient",
    firstName: "Rajesh",
    lastName: "Kumar",
    phone: "+91-9876543210",
    dateOfBirth: "1965-03-15",
    isActive: true,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    email: "therapist@example.com",
    role: "therapist",
    firstName: "Dr. Priya",
    lastName: "Sharma",
    phone: "+91-9876543211",
    isActive: true,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "3",
    email: "admin@example.com",
    role: "admin",
    firstName: "Clinic",
    lastName: "Manager",
    phone: "+91-9876543212",
    isActive: true,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
]

export const mockTreatmentTypes: TreatmentType[] = [
  {
    id: "1",
    name: "Abhyanga",
    description: "Full body oil massage with warm herbal oils",
    durationMinutes: 60,
    preparationRequirements: "Light meal 2 hours before, avoid heavy foods",
    postTreatmentInstructions: "Rest for 30 minutes, avoid cold water, light warm shower after 2 hours",
    safetyRules: {
      contraindications: ["fever", "acute_illness", "pregnancy_first_trimester"],
      minGapHours: 24,
    },
    sequenceOrder: 1,
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    name: "Shirodhara",
    description: "Continuous pouring of warm oil on forehead",
    durationMinutes: 45,
    preparationRequirements: "Empty stomach, no heavy meals 3 hours prior",
    postTreatmentInstructions: "Complete rest for 1 hour, avoid exposure to wind/AC, no head wash for 24 hours",
    safetyRules: {
      contraindications: ["head_injury", "severe_hypertension", "pregnancy"],
      minGapHours: 48,
    },
    sequenceOrder: 2,
    createdAt: "2024-01-01T00:00:00Z",
  },
]
