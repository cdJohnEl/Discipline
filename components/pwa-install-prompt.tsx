// PWA installation prompt component

"use client"

import { usePWA } from "@/hooks/use-pwa"
import { Button } from "@/components/ui/button"
import { X, Download } from "lucide-react"
import { useState } from "react"

export function PWAInstallPrompt() {
  const { isInstallable, installApp } = usePWA()
  const [dismissed, setDismissed] = useState(false)

  if (!isInstallable || dismissed) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 max-w-sm mx-auto bg-card border border-border rounded-lg shadow-lg p-4 z-50">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="font-semibold text-foreground mb-1">Install Discipline</h3>
          <p className="text-sm text-muted-foreground">Add to your home screen for quick access</p>
        </div>
        <button onClick={() => setDismissed(true)} className="text-muted-foreground hover:text-foreground">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="flex gap-2 mt-4">
        <Button variant="outline" size="sm" onClick={() => setDismissed(true)} className="flex-1">
          Not Now
        </Button>
        <Button size="sm" onClick={installApp} className="flex-1 gap-2">
          <Download className="h-4 w-4" />
          Install
        </Button>
      </div>
    </div>
  )
}
