"use client"

import { RoleGuard } from "@/components/auth/role-guard"
import { Navbar } from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, TrendingUp, Users, Calendar, DollarSign, Star } from "lucide-react"
import Link from "next/link"

// Mock analytics data
const mockAnalytics = {
  monthlyStats: {
    totalRevenue: 125000,
    revenueGrowth: 12.5,
    totalAppointments: 456,
    appointmentGrowth: 8.3,
    newPatients: 23,
    patientGrowth: 15.2,
    avgSatisfaction: 4.7,
    satisfactionGrowth: 2.1,
  },
  treatmentPopularity: [
    { name: "Abhyanga", sessions: 156, percentage: 34 },
    { name: "Shirodhara", sessions: 98, percentage: 21 },
    { name: "Swedana", sessions: 87, percentage: 19 },
    { name: "Basti", sessions: 65, percentage: 14 },
    { name: "Virechana", sessions: 32, percentage: 7 },
    { name: "Nasya", sessions: 23, percentage: 5 },
  ],
  therapistUtilization: [
    { name: "Dr. Priya Sharma", utilization: 92, sessions: 124 },
    { name: "Dr. Amit Patel", utilization: 87, sessions: 98 },
    { name: "Dr. Sunita Gupta", utilization: 95, sessions: 132 },
    { name: "Dr. Rajesh Verma", utilization: 78, sessions: 89 },
  ],
  patientDemographics: {
    ageGroups: [
      { range: "18-30", count: 45, percentage: 18 },
      { range: "31-45", count: 78, percentage: 31 },
      { range: "46-60", count: 89, percentage: 36 },
      { range: "60+", count: 38, percentage: 15 },
    ],
    genderDistribution: {
      male: 45,
      female: 55,
    },
  },
  weeklyTrends: [
    { day: "Mon", appointments: 45, revenue: 18000 },
    { day: "Tue", appointments: 52, revenue: 21000 },
    { day: "Wed", appointments: 48, revenue: 19500 },
    { day: "Thu", appointments: 56, revenue: 23000 },
    { day: "Fri", appointments: 49, revenue: 20000 },
    { day: "Sat", appointments: 38, revenue: 15500 },
    { day: "Sun", appointments: 25, revenue: 10000 },
  ],
}

export default function AdminAnalytics() {
  return (
    <RoleGuard allowedRoles={["admin"]}>
      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Link href="/admin">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground text-elder-large">Analytics & Reports</h1>
              <p className="text-muted-foreground text-elder-friendly">
                Comprehensive insights into clinic performance and trends
              </p>
            </div>
            <Button variant="outline" className="text-elder-friendly bg-transparent">
              Export Report
            </Button>
          </div>

          {/* Key Performance Indicators */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-elder-friendly">Monthly Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{mockAnalytics.monthlyStats.totalRevenue.toLocaleString()}</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />+{mockAnalytics.monthlyStats.revenueGrowth}% from last month
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-elder-friendly">Total Appointments</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockAnalytics.monthlyStats.totalAppointments}</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />+{mockAnalytics.monthlyStats.appointmentGrowth}% from last
                  month
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-elder-friendly">New Patients</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockAnalytics.monthlyStats.newPatients}</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />+{mockAnalytics.monthlyStats.patientGrowth}% from last month
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-elder-friendly">Avg Satisfaction</CardTitle>
                <Star className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockAnalytics.monthlyStats.avgSatisfaction}/5.0</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />+{mockAnalytics.monthlyStats.satisfactionGrowth}% from last
                  month
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Treatment Popularity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-elder-friendly">Treatment Popularity</CardTitle>
                <CardDescription className="text-elder-friendly">Most requested treatments this month</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockAnalytics.treatmentPopularity.map((treatment, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-elder-friendly font-medium">{treatment.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {treatment.sessions} sessions ({treatment.percentage}%)
                      </span>
                    </div>
                    <Progress value={treatment.percentage} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Therapist Utilization */}
            <Card>
              <CardHeader>
                <CardTitle className="text-elder-friendly">Therapist Utilization</CardTitle>
                <CardDescription className="text-elder-friendly">Staff workload and efficiency metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockAnalytics.therapistUtilization.map((therapist, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-elder-friendly font-medium">{therapist.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {therapist.sessions} sessions ({therapist.utilization}%)
                      </span>
                    </div>
                    <Progress value={therapist.utilization} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Patient Demographics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-elder-friendly">Patient Demographics</CardTitle>
                <CardDescription className="text-elder-friendly">Age and gender distribution</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium text-elder-friendly mb-3">Age Groups</h4>
                  <div className="space-y-3">
                    {mockAnalytics.patientDemographics.ageGroups.map((group, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-sm">{group.range} years</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full"
                              style={{ width: `${group.percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-muted-foreground w-12">{group.count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-elder-friendly mb-3">Gender Distribution</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Female</span>
                      <span className="text-sm font-medium">
                        {mockAnalytics.patientDemographics.genderDistribution.female}%
                      </span>
                    </div>
                    <Progress value={mockAnalytics.patientDemographics.genderDistribution.female} className="h-2" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Male</span>
                      <span className="text-sm font-medium">
                        {mockAnalytics.patientDemographics.genderDistribution.male}%
                      </span>
                    </div>
                    <Progress value={mockAnalytics.patientDemographics.genderDistribution.male} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="text-elder-friendly">Weekly Performance</CardTitle>
                <CardDescription className="text-elder-friendly">Daily appointments and revenue trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockAnalytics.weeklyTrends.map((day, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <span className="font-medium text-elder-friendly w-12">{day.day}</span>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{day.appointments} appointments</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">₹{day.revenue.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </RoleGuard>
  )
}
