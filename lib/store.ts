// Zustand store for state management with IndexedDB persistence

"use client"

import { create } from "zustand"
import { type Habit, type DayCheck, type DayNote, DEFAULT_HABITS } from "./types"
import { getAllFromDB, putInDB, deleteFromDB, clearStore } from "./db"

interface DisciplineStore {
  // State
  habits: Habit[]
  dayChecks: DayCheck[]
  dayNotes: DayNote[]
  selectedDate: string
  isLoading: boolean

  // Actions
  initializeStore: () => Promise<void>
  setSelectedDate: (date: string) => void
  addHabit: (habit: Habit) => Promise<void>
  updateHabit: (habit: Habit) => Promise<void>
  deleteHabit: (habitId: string) => Promise<void>
  reorderHabits: (habits: Habit[]) => Promise<void>
  toggleHabitCompletion: (habitId: string, date: string) => Promise<void>
  getDayChecks: (date: string) => DayCheck[]
  getCompletionRate: (date: string) => number
  addDayNote: (note: DayNote) => Promise<void>
  updateDayNote: (note: DayNote) => Promise<void>
  getDayNote: (date: string) => DayNote | undefined
  getHabitStreak: (habitId: string) => { current: number; longest: number }
  exportData: () => string
  importData: (jsonData: string) => Promise<void>
}

export const useDisciplineStore = create<DisciplineStore>((set, get) => ({
  habits: [],
  dayChecks: [],
  dayNotes: [],
  selectedDate: new Date().toISOString().split("T")[0],
  isLoading: true,

  initializeStore: async () => {
    try {
      const habits = await getAllFromDB<Habit>("habits")
      const dayChecks = await getAllFromDB<DayCheck>("dayChecks")
      const dayNotes = await getAllFromDB<DayNote>("dayNotes")

      if (habits.length === 0) {
        // Initialize with default habits
        for (const habit of DEFAULT_HABITS) {
          await putInDB("habits", habit)
        }
        set({ habits: DEFAULT_HABITS })
      } else {
        set({ habits })
      }

      set({ dayChecks, dayNotes, isLoading: false })
    } catch (error) {
      console.error("Failed to initialize store:", error)
      set({ isLoading: false })
    }
  },

  setSelectedDate: (date: string) => set({ selectedDate: date }),

  addHabit: async (habit: Habit) => {
    await putInDB("habits", habit)
    set((state) => ({ habits: [...state.habits, habit] }))
  },

  updateHabit: async (habit: Habit) => {
    await putInDB("habits", habit)
    set((state) => ({
      habits: state.habits.map((h) => (h.id === habit.id ? habit : h)),
    }))
  },

  deleteHabit: async (habitId: string) => {
    await deleteFromDB("habits", habitId)
    set((state) => ({
      habits: state.habits.filter((h) => h.id !== habitId),
    }))
  },

  reorderHabits: async (habits: Habit[]) => {
    for (const habit of habits) {
      await putInDB("habits", habit)
    }
    set({ habits })
  },

  toggleHabitCompletion: async (habitId: string, date: string) => {
    const state = get()
    const existingCheck = state.dayChecks.find((dc) => dc.habitId === habitId && dc.date === date)

    if (existingCheck) {
      const updated = {
        ...existingCheck,
        completed: !existingCheck.completed,
        completedAt: !existingCheck.completed ? Date.now() : undefined,
      }
      await putInDB("dayChecks", updated)
      set((state) => ({
        dayChecks: state.dayChecks.map((dc) => (dc.id === updated.id ? updated : dc)),
      }))
    } else {
      const newCheck: DayCheck = {
        id: `${habitId}-${date}-${Date.now()}`,
        habitId,
        date,
        completed: true,
        completedAt: Date.now(),
      }
      await putInDB("dayChecks", newCheck)
      set((state) => ({ dayChecks: [...state.dayChecks, newCheck] }))
    }
  },

  getDayChecks: (date: string) => {
    const state = get()
    return state.dayChecks.filter((dc) => dc.date === date)
  },

  getCompletionRate: (date: string) => {
    const state = get()
    const dayChecks = state.dayChecks.filter((dc) => dc.date === date)
    const activeHabits = state.habits.filter((h) => h.isActive).length
    if (activeHabits === 0) return 0
    const completed = dayChecks.filter((dc) => dc.completed).length
    return Math.round((completed / activeHabits) * 100)
  },

  addDayNote: async (note: DayNote) => {
    await putInDB("dayNotes", note)
    set((state) => ({ dayNotes: [...state.dayNotes, note] }))
  },

  updateDayNote: async (note: DayNote) => {
    await putInDB("dayNotes", note)
    set((state) => ({
      dayNotes: state.dayNotes.map((n) => (n.id === note.id ? note : n)),
    }))
  },

  getDayNote: (date: string) => {
    const state = get()
    return state.dayNotes.find((n) => n.date === date)
  },

  getHabitStreak: (habitId: string) => {
    const state = get()
    const checks = state.dayChecks
      .filter((dc) => dc.habitId === habitId && dc.completed)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    let currentStreak = 0
    let longestStreak = 0
    let tempStreak = 0
    let lastDate: Date | null = null

    for (const check of checks) {
      const checkDate = new Date(check.date)
      if (!lastDate) {
        tempStreak = 1
      } else {
        const dayDiff = Math.floor((lastDate.getTime() - checkDate.getTime()) / (1000 * 60 * 60 * 24))
        if (dayDiff === 1) {
          tempStreak++
        } else {
          break
        }
      }
      lastDate = checkDate
    }

    currentStreak = tempStreak
    longestStreak = Math.max(currentStreak, longestStreak)

    return { current: currentStreak, longest: longestStreak }
  },

  exportData: () => {
    const state = get()
    return JSON.stringify({
      habits: state.habits,
      dayChecks: state.dayChecks,
      dayNotes: state.dayNotes,
      exportedAt: new Date().toISOString(),
    })
  },

  importData: async (jsonData: string) => {
    try {
      const data = JSON.parse(jsonData)
      await clearStore("habits")
      await clearStore("dayChecks")
      await clearStore("dayNotes")

      for (const habit of data.habits) {
        await putInDB("habits", habit)
      }
      for (const check of data.dayChecks) {
        await putInDB("dayChecks", check)
      }
      for (const note of data.dayNotes) {
        await putInDB("dayNotes", note)
      }

      set({
        habits: data.habits,
        dayChecks: data.dayChecks,
        dayNotes: data.dayNotes,
      })
    } catch (error) {
      console.error("Failed to import data:", error)
      throw error
    }
  },
}))
