// Onboarding page for first-time users

"use client"

import { useEffect, useState } from "react"
import { useDisciplineStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"
import { useRouter } from "next/navigation"

export default function OnboardingPage() {
  const store = useDisciplineStore()
  const router = useRouter()
  const [step, setStep] = useState(0)

  useEffect(() => {
    store.initializeStore()
  }, [store])

  const handleComplete = () => {
    localStorage.setItem("discipline-onboarded", "true")
    router.push("/")
  }

  const steps = [
    {
      title: "Welcome to Discipline",
      description: "Build better habits and maintain discipline with daily tracking",
      icon: "🎯",
    },
    {
      title: "Track Your Habits",
      description: "Check off habits as you complete them throughout the day",
      icon: "✓",
    },
    {
      title: "View Your Progress",
      description: "Monitor your streaks and completion rates over time",
      icon: "📊",
    },
    {
      title: "Stay Consistent",
      description: "The key to success is showing up every single day",
      icon: "🔥",
    },
  ]

  if (store.isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  const currentStep = steps[step]

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Progress indicator */}
        <div className="flex gap-2 mb-8">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`h-1 flex-1 rounded-full transition-all ${index <= step ? "bg-primary" : "bg-muted"}`}
            />
          ))}
        </div>

        {/* Content */}
        <Card className="p-8 text-center">
          <div className="text-6xl mb-6">{currentStep.icon}</div>
          <h1 className="text-2xl font-bold text-foreground mb-3">{currentStep.title}</h1>
          <p className="text-muted-foreground mb-8">{currentStep.description}</p>

          {/* Navigation */}
          <div className="flex gap-3">
            {step > 0 && (
              <Button variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                Back
              </Button>
            )}
            {step < steps.length - 1 ? (
              <Button onClick={() => setStep(step + 1)} className="flex-1">
                Next
              </Button>
            ) : (
              <Button onClick={handleComplete} className="flex-1 gap-2">
                <CheckCircle2 className="h-4 w-4" />
                Get Started
              </Button>
            )}
          </div>
        </Card>

        {/* Skip button */}
        <div className="text-center mt-4">
          <button
            onClick={handleComplete}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Skip for now
          </button>
        </div>
      </div>
    </main>
  )
}
