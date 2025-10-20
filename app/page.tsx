"use client"

import { useEffect, useState } from "react"
import { useDisciplineStore } from "@/lib/store"
import { getDateString, formatDate, addDays } from "@/lib/utils"
import { ProgressRing } from "@/components/progress-ring"
import { HabitItem } from "@/components/habit-item"
import { AddHabitModal } from "@/components/add-habit-modal"
import { PWAInstallPrompt } from "@/components/pwa-install-prompt"
import { NotificationPrompt } from "@/components/notification-prompt"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Plus, Settings, BarChart3 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function Home() {
  const store = useDisciplineStore()
  const router = useRouter()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [hasCheckedOnboarding, setHasCheckedOnboarding] = useState(false)

  useEffect(() => {
    store.initializeStore()
  }, [store])

  useEffect(() => {
    if (!hasCheckedOnboarding && typeof window !== "undefined") {
      const hasOnboarded = localStorage.getItem("discipline-onboarded")
      if (!hasOnboarded) {
        router.push("/onboarding")
      }
      setHasCheckedOnboarding(true)
    }
  }, [hasCheckedOnboarding, router])

  const handlePrevDay = () => {
    store.setSelectedDate(addDays(store.selectedDate, -1))
  }

  const handleNextDay = () => {
    const tomorrow = addDays(store.selectedDate, 1)
    const today = getDateString()
    if (tomorrow <= today) {
      store.setSelectedDate(tomorrow)
    }
  }

  const handleToggleHabit = (habitId: string) => {
    store.toggleHabitCompletion(habitId, store.selectedDate)
  }

  const handleAddHabit = (habit: any) => {
    if (habit.id.startsWith("habit-")) {
      store.addHabit(habit)
    } else {
      store.updateHabit(habit)
    }
  }

  const dayChecks = store.getDayChecks(store.selectedDate)
  const completionRate = store.getCompletionRate(store.selectedDate)
  const activeHabits = store.habits.filter((h) => h.isActive)
  const isToday = store.selectedDate === getDateString()

  if (store.isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your discipline...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Discipline</h1>
          <div className="flex items-center gap-2">
            <Link href="/analytics">
              <Button variant="ghost" size="icon">
                <BarChart3 className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/settings">
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Date Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" size="icon" onClick={handlePrevDay}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">{isToday ? "Today" : "Selected Date"}</p>
            <p className="text-lg font-semibold text-foreground">{formatDate(store.selectedDate)}</p>
          </div>
          <Button variant="outline" size="icon" onClick={handleNextDay} disabled={!isToday}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Progress Ring */}
        <Card className="flex justify-center p-8 mb-8">
          <ProgressRing percentage={completionRate} />
        </Card>

        {/* Habits List */}
        <div className="space-y-3 mb-8">
          {activeHabits.map((habit) => {
            const dayCheck = dayChecks.find((dc) => dc.habitId === habit.id)
            return <HabitItem key={habit.id} habit={habit} dayCheck={dayCheck} onToggle={handleToggleHabit} />
          })}
        </div>

        {/* Add Habit Button */}
        <Button onClick={() => setIsModalOpen(true)} className="w-full gap-2" size="lg">
          <Plus className="h-4 w-4" />
          Add Habit
        </Button>
      </div>

      {/* Add Habit Modal */}
      <AddHabitModal open={isModalOpen} onOpenChange={setIsModalOpen} onSave={handleAddHabit} />

      {/* PWA and Notification Prompts */}
      <PWAInstallPrompt />
      <NotificationPrompt />
    </main>
  )
}
