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
          {/* iOS wallpaper - authentic iOS 17/18 gradient */}
          <div className="absolute inset-0">
            {/* Base gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500" />
            
            {/* Layered mesh gradients for depth */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/40 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-purple-600/30 to-pink-600/40" />
            
            {/* Subtle radial gradients */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-blue-400/30 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-pink-400/30 via-transparent to-transparent" />
            
            {/* Noise texture */}
            <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIvPjwvc3ZnPg==')] bg-repeat" />
          </div>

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
        <MacOSMenuBar 
          onSpotlightOpen={() => setIsSpotlightOpen(true)} 
          onToggleTheme={() => {
            const root = document.documentElement
            root.classList.toggle('dark')
          }}
        />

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
