"use client"

import { useState, useEffect } from "react"

export function MacOSMenuBar() {
  const [currentTime, setCurrentTime] = useState("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(
        now.toLocaleString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      )
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute top-0 left-0 right-0 h-8 bg-black/20 backdrop-blur-2xl border-b border-white/10 z-50">
      <div className="flex items-center justify-between h-full px-4">
        {/* Left side - App menu */}
        <div className="flex items-center space-x-6 text-white/90 text-sm font-medium">
          <div className="flex items-center space-x-1">
            <div className="w-4 h-4 text-white/90">🍎</div>
          </div>
          <span className="text-white font-semibold cursor-pointer hover:bg-white/10 px-2 py-1 rounded transition-colors">
            Portfolio
          </span>
          <span className="cursor-pointer hover:bg-white/10 px-2 py-1 rounded transition-colors">File</span>
          <span className="cursor-pointer hover:bg-white/10 px-2 py-1 rounded transition-colors">Edit</span>
          <span className="cursor-pointer hover:bg-white/10 px-2 py-1 rounded transition-colors">View</span>
          <span className="cursor-pointer hover:bg-white/10 px-2 py-1 rounded transition-colors">Window</span>
          <span className="cursor-pointer hover:bg-white/10 px-2 py-1 rounded transition-colors">Help</span>
        </div>

        {/* Right side - System status */}
        <div className="flex items-center space-x-4 text-white/90 text-sm">
          {/* Control Center icons */}
          <div className="flex items-center space-x-2">
            <div className="cursor-pointer hover:bg-white/10 p-1 rounded transition-colors">
              <div className="w-4 h-4 flex items-center justify-center">🔋</div>
            </div>
            <div className="cursor-pointer hover:bg-white/10 p-1 rounded transition-colors">
              <div className="w-4 h-4 flex items-center justify-center">📶</div>
            </div>
            <div className="cursor-pointer hover:bg-white/10 p-1 rounded transition-colors">
              <div className="w-4 h-4 flex items-center justify-center">🔊</div>
            </div>
          </div>
          
          {/* Date and time */}
          <span className="font-mono cursor-pointer hover:bg-white/10 px-2 py-1 rounded transition-colors">
            {currentTime}
          </span>
          
          {/* Spotlight search */}
          <div className="cursor-pointer hover:bg-white/10 p-1 rounded transition-colors">
            <div className="w-4 h-4 flex items-center justify-center">🔍</div>
          </div>
        </div>
      </div>
    </div>
  )
}