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

  const dockApps = [
    { id: "finder", title: "Finder", icon: <Apple/>, type: "finder", color: "from-blue-500 to-cyan-500" },
    { id: "about", title: "About", icon: <User/>, type: "about", color: "from-purple-500 to-indigo-500" },
    { id: "services", title: "Services", icon: <Flashlight/>, type: "services", color: "from-yellow-500 to-orange-500" },
    { id: "portfolio", title: "Portfolio", icon: <PanelsTopLeft/>, type: "portfolio", color: "from-pink-500 to-red-500" },
    { id: "contact", title: "Contact", icon: <PhoneCallIcon/>, type: "contact", color: "from-green-500 to-emerald-500" },
    { id: "settings", title: "Settings", icon: <Settings/>, type: "settings", color: "from-gray-500 to-slate-500" },
    { id: "trash", title: "Trash", icon: <Trash2Icon/>, type: "trash", color: "from-red-500 to-pink-500" },
  ]

  const handleItemClick = (app: (typeof dockApps)[0]) => {
    const openWindow = openWindows.find((w) => w.type === app.type)
    if (openWindow) {
      if (openWindow.isMinimized) {
        // Restore the minimized window by triggering the openWindow function
        onOpenWindow(app.type, app.title)
      } else {
        // Focus the existing window
        onFocusWindow(openWindow.id)
      }
    } else {
      // Open new window
      onOpenWindow(app.type, app.title)
    }
  }

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 hidden md:block">
      {/* Dock Container with enhanced glass effect */}
      <div className="relative">
        {/* Background glow */}
        <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl rounded-3xl blur-sm scale-105" />
        
        {/* Main dock */}
        <div className="relative flex items-end gap-2 px-4 py-3 bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl">
          {/* Glass reflection */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-white/20 rounded-3xl" />
          <div className="absolute top-1 left-1/4 right-1/4 h-px bg-white/30 rounded-full" />
          
          {dockApps.map((app, index) => {
            const isOpen = openWindows.some((w) => w.type === app.type)
            const isMinimized = openWindows.some((w) => w.type === app.type && w.isMinimized)

            return (
              <DockItem
                key={app.id}
                icon={app.icon}
                title={app.title}
                color={app.color}
                isOpen={isOpen}
                isMinimized={isMinimized}
                isHovered={hoveredIndex === index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => handleItemClick(app)}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
