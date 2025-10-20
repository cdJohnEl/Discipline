// Analytics and progress dashboard

"use client"

import { useEffect, useState } from "react"
import { useDisciplineStore } from "@/lib/store"
import { getDateString, addDays, formatDate } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function AnalyticsPage() {
  const store = useDisciplineStore()
  const [chartData, setChartData] = useState<any[]>([])
  const [habitStreaks, setHabitStreaks] = useState<any[]>([])

  useEffect(() => {
    store.initializeStore()
  }, [store])

  useEffect(() => {
    if (store.habits.length === 0) return

    // Generate last 30 days of data
    const data = []
    for (let i = 29; i >= 0; i--) {
      const date = addDays(getDateString(), -i)
      const rate = store.getCompletionRate(date)
      data.push({
        date: formatDate(date).split(",")[0],
        completion: rate,
      })
    }
    setChartData(data)

    // Calculate streaks for each habit
    const streaks = store.habits
      .filter((h) => h.isActive)
      .map((habit) => {
        const streak = store.getHabitStreak(habit.id)
        return {
          name: habit.name,
          emoji: habit.emoji,
          current: streak.current,
          longest: streak.longest,
        }
      })
      .sort((a, b) => b.current - a.current)
    setHabitStreaks(streaks)
  }, [store.habits, store.dayChecks])

  if (store.isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading analytics...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Completion Trend */}
        <Card className="p-6 mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">30-Day Completion Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="date" stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
              <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "var(--color-foreground)" }}
              />
              <Line type="monotone" dataKey="completion" stroke="var(--color-primary)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Habit Streaks */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Habit Streaks</h2>
          <div className="space-y-3">
            {habitStreaks.map((habit) => (
              <div
                key={habit.name}
                className="flex items-center justify-between p-3 rounded-lg bg-card border border-border"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{habit.emoji}</span>
                  <div>
                    <p className="font-medium text-foreground">{habit.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Current: {habit.current} days | Best: {habit.longest} days
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">{habit.current}</p>
                  <p className="text-xs text-muted-foreground">days</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </main>
  )
}
