import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Shield, Calendar, Users, Sparkles, ArrowRight } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Navbar />

      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-primary/5"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              Advanced Healthcare Management
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Complete Healthcare Management for{" "}
              <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                Panchakarma Therapy
              </span>
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto text-pretty leading-relaxed">
              AyurSutra provides intelligent scheduling, safety monitoring, and comprehensive patient care management
              specifically designed for Ayurvedic treatment centers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/patient">
                <Button size="lg" className="btn-gradient text-elder-large px-8 py-4 group">
                  Patient Portal
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/therapist">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-elder-large px-8 py-4 bg-card/50 backdrop-blur-sm border-2 hover:bg-card"
                >
                  Therapist Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h3 className="text-4xl font-bold mb-4 text-foreground">Core Features</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the powerful features that make AyurSutra the perfect choice for modern Ayurvedic healthcare
              management
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="card-enhanced card-hover text-center group animate-slide-in-right">
              <CardHeader className="pb-4">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-elder-friendly">Smart Scheduling</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-elder-friendly leading-relaxed">
                  AI-optimized appointment scheduling with automatic sequencing of multi-step treatments
                </CardDescription>
              </CardContent>
            </Card>

            <Card
              className="card-enhanced card-hover text-center group animate-slide-in-right"
              style={{ animationDelay: "0.1s" }}
            >
              <CardHeader className="pb-4">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                  <Shield className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle className="text-elder-friendly">Safety Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-elder-friendly leading-relaxed">
                  Real-time safety checks and automatic alerts for treatment compliance
                </CardDescription>
              </CardContent>
            </Card>

            <Card
              className="card-enhanced card-hover text-center group animate-slide-in-right"
              style={{ animationDelay: "0.2s" }}
            >
              <CardHeader className="pb-4">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-elder-friendly">Patient Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-elder-friendly leading-relaxed">
                  Comprehensive progress monitoring with symptom logging and recovery analytics
                </CardDescription>
              </CardContent>
            </Card>

            <Card
              className="card-enhanced card-hover text-center group animate-slide-in-right"
              style={{ animationDelay: "0.3s" }}
            >
              <CardHeader className="pb-4">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-chart-3/10 to-chart-3/5 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                  <Heart className="h-8 w-8 text-chart-3" />
                </div>
                <CardTitle className="text-elder-friendly">Elder-Friendly</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-elder-friendly leading-relaxed">
                  Large fonts, simple navigation, and voice assistance in local languages
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-r from-card to-muted/50 border-t border-border py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center mb-4">
            <Heart className="h-6 w-6 text-primary mr-2" />
            <span className="text-lg font-semibold text-foreground">AyurSutra</span>
          </div>
          <p className="text-muted-foreground text-elder-friendly">
            © 2024 AyurSutra. Specialized healthcare management for Panchakarma therapy.
          </p>
        </div>
      </footer>
    </div>
  )
}
