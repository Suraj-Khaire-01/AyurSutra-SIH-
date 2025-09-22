"use client"

import { useState } from "react"
import { RoleGuard } from "@/components/auth/role-guard"
import { Navbar } from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Settings, Shield, Bell, Clock, Database } from "lucide-react"
import Link from "next/link"

export default function AdminSettings() {
  const [clinicName, setClinicName] = useState("AyurSutra Wellness Center")
  const [clinicAddress, setClinicAddress] = useState("123 Wellness Street, Health City, HC 12345")
  const [clinicPhone, setClinicPhone] = useState("+91-9876543210")
  const [clinicEmail, setClinicEmail] = useState("info@ayursutra.com")
  const [workingHours, setWorkingHours] = useState("9:00 AM - 6:00 PM")
  const [timezone, setTimezone] = useState("Asia/Kolkata")

  const [emailNotifications, setEmailNotifications] = useState(true)
  const [smsNotifications, setSmsNotifications] = useState(true)
  const [safetyAlerts, setSafetyAlerts] = useState(true)
  const [appointmentReminders, setAppointmentReminders] = useState(true)

  const [autoBackup, setAutoBackup] = useState(true)
  const [backupFrequency, setBackupFrequency] = useState("daily")
  const [dataRetention, setDataRetention] = useState("5")

  const handleSave = () => {
    // Mock save functionality
    alert("Settings saved successfully!")
  }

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
              <h1 className="text-3xl font-bold text-foreground text-elder-large">System Settings</h1>
              <p className="text-muted-foreground text-elder-friendly">
                Configure clinic settings and system preferences
              </p>
            </div>
            <Button onClick={handleSave} className="text-elder-friendly">
              Save Changes
            </Button>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Clinic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <Settings className="h-5 w-5" />
                  Clinic Information
                </CardTitle>
                <CardDescription className="text-elder-friendly">
                  Basic clinic details and contact information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="clinicName" className="text-elder-friendly">
                    Clinic Name
                  </Label>
                  <Input
                    id="clinicName"
                    value={clinicName}
                    onChange={(e) => setClinicName(e.target.value)}
                    className="text-elder-friendly"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="clinicAddress" className="text-elder-friendly">
                    Address
                  </Label>
                  <Textarea
                    id="clinicAddress"
                    value={clinicAddress}
                    onChange={(e) => setClinicAddress(e.target.value)}
                    className="text-elder-friendly"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="clinicPhone" className="text-elder-friendly">
                      Phone
                    </Label>
                    <Input
                      id="clinicPhone"
                      value={clinicPhone}
                      onChange={(e) => setClinicPhone(e.target.value)}
                      className="text-elder-friendly"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="clinicEmail" className="text-elder-friendly">
                      Email
                    </Label>
                    <Input
                      id="clinicEmail"
                      type="email"
                      value={clinicEmail}
                      onChange={(e) => setClinicEmail(e.target.value)}
                      className="text-elder-friendly"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="workingHours" className="text-elder-friendly">
                      Working Hours
                    </Label>
                    <Input
                      id="workingHours"
                      value={workingHours}
                      onChange={(e) => setWorkingHours(e.target.value)}
                      className="text-elder-friendly"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone" className="text-elder-friendly">
                      Timezone
                    </Label>
                    <Select value={timezone} onValueChange={setTimezone}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Asia/Kolkata">Asia/Kolkata (IST)</SelectItem>
                        <SelectItem value="UTC">UTC</SelectItem>
                        <SelectItem value="America/New_York">America/New_York (EST)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <Bell className="h-5 w-5" />
                  Notification Settings
                </CardTitle>
                <CardDescription className="text-elder-friendly">
                  Configure system notifications and alerts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className="text-elder-friendly">Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Send notifications via email</p>
                  </div>
                  <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className="text-elder-friendly">SMS Notifications</Label>
                    <p className="text-sm text-muted-foreground">Send notifications via SMS</p>
                  </div>
                  <Switch checked={smsNotifications} onCheckedChange={setSmsNotifications} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className="text-elder-friendly">Safety Alerts</Label>
                    <p className="text-sm text-muted-foreground">Critical safety notifications</p>
                  </div>
                  <Switch checked={safetyAlerts} onCheckedChange={setSafetyAlerts} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className="text-elder-friendly">Appointment Reminders</Label>
                    <p className="text-sm text-muted-foreground">Automatic appointment reminders</p>
                  </div>
                  <Switch checked={appointmentReminders} onCheckedChange={setAppointmentReminders} />
                </div>
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <Shield className="h-5 w-5" />
                  Security Settings
                </CardTitle>
                <CardDescription className="text-elder-friendly">System security and access controls</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="text-elder-friendly">Two-Factor Authentication</Label>
                      <p className="text-sm text-muted-foreground">Require 2FA for admin accounts</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="text-elder-friendly">Session Timeout</Label>
                      <p className="text-sm text-muted-foreground">Auto-logout after inactivity</p>
                    </div>
                    <Select defaultValue="30">
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="120">2 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="text-elder-friendly">Password Policy</Label>
                      <p className="text-sm text-muted-foreground">Enforce strong passwords</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="text-elder-friendly">Audit Logging</Label>
                      <p className="text-sm text-muted-foreground">Log all system activities</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Management */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-elder-friendly">
                  <Database className="h-5 w-5" />
                  Data Management
                </CardTitle>
                <CardDescription className="text-elder-friendly">Backup and data retention settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className="text-elder-friendly">Automatic Backup</Label>
                    <p className="text-sm text-muted-foreground">Enable automatic data backups</p>
                  </div>
                  <Switch checked={autoBackup} onCheckedChange={setAutoBackup} />
                </div>

                <div className="space-y-2">
                  <Label className="text-elder-friendly">Backup Frequency</Label>
                  <Select value={backupFrequency} onValueChange={setBackupFrequency}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Hourly</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-elder-friendly">Data Retention (Years)</Label>
                  <Input
                    type="number"
                    value={dataRetention}
                    onChange={(e) => setDataRetention(e.target.value)}
                    className="text-elder-friendly"
                    min="1"
                    max="10"
                  />
                  <p className="text-sm text-muted-foreground">
                    How long to keep patient data after treatment completion
                  </p>
                </div>

                <div className="pt-4 border-t space-y-2">
                  <Button variant="outline" className="w-full text-elder-friendly bg-transparent">
                    <Database className="h-4 w-4 mr-2" />
                    Create Manual Backup
                  </Button>
                  <Button variant="outline" className="w-full text-elder-friendly bg-transparent">
                    <Clock className="h-4 w-4 mr-2" />
                    View Backup History
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </RoleGuard>
  )
}
