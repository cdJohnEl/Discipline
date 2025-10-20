// Notification permission prompt component

"use client"

import { useNotifications } from "@/hooks/use-notifications"
import { Button } from "@/components/ui/button"
import { X, Bell } from "lucide-react"
import { useState } from "react"

export function NotificationPrompt() {
  const { isSupported, isGranted, requestPermission } = useNotifications()
  const [dismissed, setDismissed] = useState(false)

  if (!isSupported || isGranted || dismissed) return null

  const handleEnable = async () => {
    const granted = await requestPermission()
    if (granted) {
      setDismissed(true)
    }
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 max-w-sm mx-auto bg-card border border-border rounded-lg shadow-lg p-4 z-50">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="font-semibold text-foreground mb-1 flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Enable Reminders
          </h3>
          <p className="text-sm text-muted-foreground">Get notified about your daily habits</p>
        </div>
        <button onClick={() => setDismissed(true)} className="text-muted-foreground hover:text-foreground">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="flex gap-2 mt-4">
        <Button variant="outline" size="sm" onClick={() => setDismissed(true)} className="flex-1">
          Not Now
        </Button>
        <Button size="sm" onClick={handleEnable} className="flex-1">
          Enable
        </Button>
      </div>
    </div>
  )
}
