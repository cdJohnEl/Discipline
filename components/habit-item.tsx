// Individual habit checkbox component

"use client"

import type { Habit, DayCheck } from "@/lib/types"
import { Checkbox } from "@/components/ui/checkbox"

interface HabitItemProps {
  habit: Habit
  dayCheck?: DayCheck
  onToggle: (habitId: string) => void
}

export function HabitItem({ habit, dayCheck, onToggle }: HabitItemProps) {
  const isCompleted = dayCheck?.completed ?? false

  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-lg border transition-all ${
        isCompleted ? "bg-primary/10 border-primary/30" : "bg-card border-border hover:border-primary/50"
      }`}
    >
      <Checkbox checked={isCompleted} onCheckedChange={() => onToggle(habit.id)} className="h-6 w-6" />
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{habit.emoji}</span>
          <span className={`font-medium ${isCompleted ? "line-through text-muted-foreground" : "text-foreground"}`}>
            {habit.name}
          </span>
        </div>
      </div>
      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: habit.color }} />
    </div>
  )
}
