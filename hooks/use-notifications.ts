// Hook for managing web push notifications

"use client"

import { useEffect, useState } from "react"

export function useNotifications() {
  const [isSupported, setIsSupported] = useState(false)
  const [isGranted, setIsGranted] = useState(false)

  useEffect(() => {
    const supported = "Notification" in window && "serviceWorker" in navigator
    setIsSupported(supported)

    if (supported && Notification.permission === "granted") {
      setIsGranted(true)
    }
  }, [])

  const requestPermission = async () => {
    if (!isSupported) return false

    try {
      const permission = await Notification.requestPermission()
      if (permission === "granted") {
        setIsGranted(true)
        return true
      }
      return false
    } catch (error) {
      console.error("[v0] Failed to request notification permission:", error)
      return false
    }
  }

  const sendNotification = async (title: string, options?: NotificationOptions) => {
    if (!isGranted || !("serviceWorker" in navigator)) return

    try {
      const registration = await navigator.serviceWorker.ready
      registration.showNotification(title, {
        icon: "/icon-192.png",
        badge: "/icon-192.png",
        ...options,
      })
    } catch (error) {
      console.error("[v0] Failed to send notification:", error)
    }
  }

  return { isSupported, isGranted, requestPermission, sendNotification }
}
