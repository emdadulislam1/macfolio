"use client"

import { useState } from "react"
import { DockItem } from "./dock-item"
import { Apple, Flashlight, PanelsTopLeft, PhoneCallIcon, Settings, Trash2Icon, User } from "lucide-react"

interface DockProps {
  openWindows: Array<{
    id: string
    title: string
    type: string
    isMinimized: boolean
  }>
  onOpenWindow: (type: string, title: string) => void
  onFocusWindow: (id: string) => void
}

export function Dock({ openWindows, onOpenWindow, onFocusWindow }: DockProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [bouncingIndex, setBouncingIndex] = useState<number | null>(null)

  const dockApps = [
    { id: "finder", title: "Finder", icon: <Apple/>, type: "finder", color: "from-blue-500 to-cyan-500" },
    { id: "about", title: "About", icon: <User/>, type: "about", color: "from-purple-500 to-indigo-500" },
    { id: "services", title: "Services", icon: <Flashlight/>, type: "services", color: "from-yellow-500 to-orange-500" },
    { id: "portfolio", title: "Portfolio", icon: <PanelsTopLeft/>, type: "portfolio", color: "from-pink-500 to-red-500" },
    { id: "contact", title: "Contact", icon: <PhoneCallIcon/>, type: "contact", color: "from-green-500 to-emerald-500" },
    { id: "settings", title: "Settings", icon: <Settings/>, type: "settings", color: "from-gray-500 to-slate-500" },
    { id: "trash", title: "Trash", icon: <Trash2Icon/>, type: "trash", color: "from-red-500 to-pink-500" },
  ]

  const handleItemClick = (app: (typeof dockApps)[0], index: number) => {
    const openWindow = openWindows.find((w) => w.type === app.type)
    if (openWindow) {
      if (openWindow.isMinimized) {
        // Trigger bounce animation for restore
        setBouncingIndex(index)
        setTimeout(() => setBouncingIndex(null), 600)
        // Restore the minimized window by triggering the openWindow function
        onOpenWindow(app.type, app.title)
      } else {
        // Focus the existing window
        onFocusWindow(openWindow.id)
      }
    } else {
      // Open new window - bounce animation
      setBouncingIndex(index)
      setTimeout(() => setBouncingIndex(null), 600)
      onOpenWindow(app.type, app.title)
    }
  }

  // Calculate scale for magnification effect
  const getScale = (index: number) => {
    if (hoveredIndex === null) return 1
    const distance = Math.abs(index - hoveredIndex)
    if (distance === 0) return 1.5
    if (distance === 1) return 1.2
    if (distance === 2) return 1.1
    return 1
  }

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 hidden md:block animate-fade-in-up">
      {/* Dock Container with enhanced glass effect */}
      <div className="relative">
        {/* Background glow with blur */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-white/5 backdrop-blur-3xl rounded-[28px] blur-md scale-105 shadow-2xl" />
        
        {/* Main dock with authentic macOS styling */}
        <div className="relative flex items-end gap-1.5 px-3 py-2.5 bg-white/[0.12] dark:bg-black/30 backdrop-blur-2xl rounded-[24px] border border-white/30 dark:border-white/20 shadow-2xl">
          {/* Top glass reflection */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-white/25 dark:via-white/5 dark:to-white/15 rounded-[24px] pointer-events-none" />
          <div className="absolute top-1 left-8 right-8 h-[1px] bg-white/40 dark:bg-white/30 rounded-full" />
          
          {/* Dock separator (optional) */}
          <div className="absolute left-[calc(100%-80px)] top-1/2 -translate-y-1/2 h-12 w-[1px] bg-white/20" />
          
          {dockApps.map((app, index) => {
            const isOpen = openWindows.some((w) => w.type === app.type)
            const isMinimized = openWindows.some((w) => w.type === app.type && w.isMinimized)
            const scale = getScale(index)
            const isBouncing = bouncingIndex === index

            return (
              <div 
                key={app.id}
                className={`transition-transform duration-300 ease-out ${isBouncing ? 'macos-dock-bounce' : ''}`}
                style={{ 
                  transform: hoveredIndex !== null ? `scale(${scale}) translateY(${scale > 1 ? -8 * (scale - 1) : 0}px)` : 'scale(1)',
                }}
              >
                <DockItem
                  icon={app.icon}
                  title={app.title}
                  color={app.color}
                  isOpen={isOpen}
                  isMinimized={isMinimized}
                  isHovered={hoveredIndex === index}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => handleItemClick(app, index)}
                />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
