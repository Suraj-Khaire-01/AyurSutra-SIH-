import { SafetyDashboard } from "@/components/safety/safety-dashboard"

export default function SafetyPage() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Safety Monitoring</h1>
      </div>

      <SafetyDashboard />
    </div>
  )
}
