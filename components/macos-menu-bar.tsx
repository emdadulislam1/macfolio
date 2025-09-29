"use client"

import { Button } from "@/components/ui/button"

interface MacOSMenuBarProps {
  onMenuClick: (item: string) => void
}

export function MacOSMenuBar({ onMenuClick }: MacOSMenuBarProps) {
  const menuItems = ["Home", "About", "Services", "Contact"]

  return (
    <div className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center space-x-1">
          {/* macOS window controls */}
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
        </div>
        <nav className="flex items-center space-x-8">
          {menuItems.map((item) => (
            <Button
              key={item}
              variant="ghost"
              className="text-foreground hover:bg-accent/50 transition-all duration-200 font-medium"
              onClick={() => onMenuClick(item)}
            >
              {item}
            </Button>
          ))}
        </nav>
        <div className="w-16"></div> {/* Spacer for balance */}
      </div>
    </div>
  )
}
