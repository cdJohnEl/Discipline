// Habits management page

"use client"

import { useEffect, useState } from "react"
import { useDisciplineStore } from "@/lib/store"
import type { Habit } from "@/lib/types"
import { AddHabitModal } from "@/components/add-habit-modal"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Edit2, Trash2, Plus } from "lucide-react"
import Link from "next/link"

export default function HabitsPage() {
  const store = useDisciplineStore()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingHabit, setEditingHabit] = useState<Habit | undefined>()

  useEffect(() => {
    store.initializeStore()
  }, [store])

  const handleAddHabit = (habit: Habit) => {
    if (habit.id.startsWith("habit-")) {
      store.addHabit(habit)
    } else {
      store.updateHabit(habit)
    }
    setEditingHabit(undefined)
  }

  const handleDeleteHabit = (habitId: string) => {
    if (confirm("Are you sure you want to delete this habit?")) {
      store.deleteHabit(habitId)
    }
  }

  const handleEditHabit = (habit: Habit) => {
    setEditingHabit(habit)
    setIsModalOpen(true)
  }

  if (store.isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading habits...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Manage Habits</h1>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="space-y-3 mb-8">
          {store.habits.map((habit) => (
            <Card key={habit.id} className="flex items-center justify-between p-4 border border-border">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{habit.emoji}</span>
                <div>
                  <p className="font-medium text-foreground">{habit.name}</p>
                  <p className="text-sm text-muted-foreground capitalize">{habit.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => handleEditHabit(habit)}>
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDeleteHabit(habit.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <Button
          onClick={() => {
            setEditingHabit(undefined)
            setIsModalOpen(true)
          }}
          className="w-full gap-2"
          size="lg"
        >
          <Plus className="h-4 w-4" />
          Add New Habit
        </Button>
      </div>

      {/* Modal */}
      <AddHabitModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onSave={handleAddHabit}
        initialHabit={editingHabit}
      />
    </main>
  )
}
