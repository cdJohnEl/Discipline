// Settings page

"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useDisciplineStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Download, Upload } from "lucide-react"
import Link from "next/link"

export default function SettingsPage() {
  const store = useDisciplineStore()
  const [exportData, setExportData] = useState("")

  useEffect(() => {
    store.initializeStore()
  }, [store])

  const handleExport = () => {
    const data = store.exportData()
    setExportData(data)
    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(data))
    element.setAttribute("download", `discipline-backup-${Date.now()}.json`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = async (e) => {
      try {
        const content = e.target?.result as string
        await store.importData(content)
        alert("Data imported successfully!")
      } catch (error) {
        alert("Failed to import data. Please check the file format.")
      }
    }
    reader.readAsText(file)
  }

  if (store.isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading settings...</p>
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
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Data Management */}
        <Card className="p-6 mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Data Management</h2>
          <div className="space-y-3">
            <Button onClick={handleExport} className="w-full gap-2 bg-transparent" variant="outline">
              <Download className="h-4 w-4" />
              Export Data
            </Button>
            <div className="relative">
              <input type="file" accept=".json" onChange={handleImport} className="hidden" id="import-file" />
              <label htmlFor="import-file" className="block">
                <Button asChild className="w-full gap-2 bg-transparent" variant="outline">
                  <span>
                    <Upload className="h-4 w-4" />
                    Import Data
                  </span>
                </Button>
              </label>
            </div>
          </div>
        </Card>

        {/* About */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">About</h2>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              <strong>Discipline</strong> is an offline-first habit tracker PWA designed to help you build better habits
              and maintain discipline.
            </p>
            <p>All your data is stored locally on your device.</p>
            <p className="text-xs pt-4">Version 1.0.0</p>
          </div>
        </Card>
      </div>
    </main>
  )
}
