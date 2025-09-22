import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/layout/navbar"
import Link from "next/link"

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-16">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-elder-large">Create Account</CardTitle>
            <CardDescription className="text-elder-friendly">
              Join AyurSutra for comprehensive healthcare management
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-elder-friendly text-muted-foreground">
              Registration is currently handled by clinic administrators.
            </p>
            <p className="text-elder-friendly">
              Please contact your clinic to create an account or use the demo credentials on the login page.
            </p>
            <Link href="/login">
              <Button className="w-full text-elder-large h-12">Back to Login</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
