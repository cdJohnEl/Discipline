// Modal for adding/editing habits

"use client"

import { useState } from "react"
import type { Habit } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"

interface AddHabitModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (habit: Habit) => void
  initialHabit?: Habit
}

const EMOJIS = ["🏃", "💧", "🧘", "📚", "💻", "📝", "😴", "🥗", "📵", "🙏", "🤸", "🎯", "🚶", "🤔", "🌙"]
const COLORS = [
  "#FF6B6B",
  "#4ECDC4",
  "#95E1D3",
  "#FFE66D",
  "#A8E6CF",
  "#FFD3B6",
  "#FFAAA5",
  "#FF8B94",
  "#A8D8EA",
  "#AA96DA",
]
const CATEGORIES = ["health", "productivity", "learning", "personal", "other"] as const
type Category = (typeof CATEGORIES)[number]

export function AddHabitModal({ open, onOpenChange, onSave, initialHabit }: AddHabitModalProps) {
  const [name, setName] = useState(initialHabit?.name ?? "")
  const [emoji, setEmoji] = useState(initialHabit?.emoji ?? EMOJIS[0])
  const [color, setColor] = useState(initialHabit?.color ?? COLORS[0])
  const [category, setCategory] = useState<Category>(initialHabit?.category ?? "health")

  const handleSave = () => {
    if (!name.trim()) return

    const habit: Habit = {
      id: initialHabit?.id ?? `habit-${Date.now()}`,
      name: name.trim(),
      emoji,
      color,
      category: category as any,
      createdAt: initialHabit?.createdAt ?? Date.now(),
      order: initialHabit?.order ?? 0,
      isActive: initialHabit?.isActive ?? true,
    }

    onSave(habit)
    setName("")
    setEmoji(EMOJIS[0])
    setColor(COLORS[0])
    setCategory("health")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{initialHabit ? "Edit Habit" : "Add New Habit"}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <label className="text-sm font-medium">Habit Name</label>
            <Input placeholder="e.g., Morning Exercise" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium">Emoji</label>
            <div className="grid grid-cols-5 gap-2">
              {EMOJIS.map((e) => (
                <button
                  key={e}
                  onClick={() => setEmoji(e)}
                  className={`p-2 text-2xl rounded border transition-all ${
                    emoji === e ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium">Color</label>
            <div className="grid grid-cols-5 gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`p-3 rounded border transition-all ${
                    color === c ? "border-foreground border-2" : "border-border"
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium">Category</label>
            <select
              value={category}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCategory(e.target.value as Category)}
              className="px-3 py-2 rounded border border-border bg-background text-foreground"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>{initialHabit ? "Update" : "Add"} Habit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
