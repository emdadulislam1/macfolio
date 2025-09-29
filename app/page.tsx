"use client"

import { useState } from "react"
import { Desktop } from "@/components/desktop"
import { Dock } from "@/components/dock"
import { WindowManager } from "@/components/window-manager"
import { IOSHomeScreen } from "@/components/ios-home-screen"
import { IOSAppView } from "@/components/ios-app-view"
import ModernWallpaper from "@/components/modern-wallpaper"
import { MacOSMenuBar } from "@/components/macos-menu-bar-modern"
import { Spotlight } from "@/components/spotlight"
import { ThemeProvider } from "@/hooks/use-theme"
import { useIsMobile } from "@/hooks/use-mobile"

export default function OSInterface() {
  const [openWindows, setOpenWindows] = useState<
    Array<{
      id: string
      title: string
      type: string
      position: { x: number; y: number }
      size: { width: number; height: number }
      isMinimized: boolean
      zIndex: number
    }>
  >([])
  const [nextZIndex, setNextZIndex] = useState(1000)
  const [currentIOSApp, setCurrentIOSApp] = useState<string | null>(null)
  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false)
  const isMobile = useIsMobile()

  const openWindow = (type: string, title: string) => {
    if (isMobile) {
      setCurrentIOSApp(type)
      return
    }

    const existingWindow = openWindows.find((w) => w.type === type)
    if (existingWindow) {
      setOpenWindows((prev) =>
        prev.map((w) => (w.id === existingWindow.id ? { ...w, isMinimized: false, zIndex: nextZIndex } : w)),
      )
      setNextZIndex((prev) => prev + 1)
      return
    }

    const newWindow = {
      id: `${type}-${Date.now()}`,
      title,
      type,
      position: {
        x: Math.random() * 200 + 100,
        y: Math.random() * 100 + 100,
      },
      size: { width: 800, height: 600 },
      isMinimized: false,
      zIndex: nextZIndex,
    }

    setOpenWindows((prev) => [...prev, newWindow])
    setNextZIndex((prev) => prev + 1)
  }

  const closeWindow = (id: string) => {
    setOpenWindows((prev) => prev.filter((w) => w.id !== id))
  }

  const minimizeWindow = (id: string) => {
    setOpenWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)))
  }

  const focusWindow = (id: string) => {
    setOpenWindows((prev) => prev.map((w) => (w.id === id ? { ...w, zIndex: nextZIndex } : w)))
    setNextZIndex((prev) => prev + 1)
  }

  const updateWindowPosition = (id: string, position: { x: number; y: number }) => {
    setOpenWindows((prev) => prev.map((w) => (w.id === id ? { ...w, position } : w)))
  }

  const updateWindowSize = (id: string, size: { width: number; height: number }) => {
    setOpenWindows((prev) => prev.map((w) => (w.id === id ? { ...w, size } : w)))
  }

  if (isMobile) {
    return (
      <ThemeProvider>
        <div className="h-screen w-screen bg-black overflow-hidden relative">
          {/* iOS wallpaper */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600" />

          {currentIOSApp ? (
            <IOSAppView appType={currentIOSApp} onClose={() => setCurrentIOSApp(null)} />
          ) : (
            <IOSHomeScreen onOpenApp={openWindow} />
          )}
        </div>
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider>
      <div className="h-screen w-screen overflow-hidden relative">
        {/* Modern macOS wallpaper */}
        <ModernWallpaper />

        {/* macOS Menu Bar */}
        <MacOSMenuBar onSpotlightOpen={() => setIsSpotlightOpen(true)} />

        {/* Spotlight Search */}
        <Spotlight 
          isOpen={isSpotlightOpen} 
          onClose={() => setIsSpotlightOpen(false)}
          onOpenWindow={openWindow}
        />

        {/* Desktop with icons */}
        <Desktop onOpenWindow={openWindow} />

        {/* Window Manager */}
        <WindowManager
          windows={openWindows}
          onClose={closeWindow}
          onMinimize={minimizeWindow}
          onFocus={focusWindow}
          onUpdatePosition={updateWindowPosition}
          onUpdateSize={updateWindowSize}
        />

        {/* Dock */}
        <Dock openWindows={openWindows} onOpenWindow={openWindow} onFocusWindow={focusWindow} />
      </div>
    </ThemeProvider>
  )
}
