"use client"

import { WindowContent } from "./window-content"

interface IOSAppViewProps {
  appType: string
  onClose: () => void
}

export function IOSAppView({ appType, onClose }: IOSAppViewProps) {
  const getAppTitle = (type: string) => {
    const titles: Record<string, string> = {
      about: "About Me",
      services: "Services",
      portfolio: "Portfolio",
      contact: "Contact",
      resume: "Resume",
      blog: "Blog",
      photos: "Photos",
      music: "Music",
    }
    return titles[type] || "App"
  }

  return (
    <div className="absolute inset-0 bg-white z-50 ios-app-view">
      {/* iOS-style header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200 safe-area-top">
        <button className="text-blue-500 font-medium text-lg ios-back-button" onClick={onClose}>
          ← Back
        </button>
        <h1 className="text-lg font-semibold text-gray-900">{getAppTitle(appType)}</h1>
        <div className="w-16"></div> {/* Spacer for centering */}
      </div>

      {/* App content */}
      <div className="flex-1 overflow-y-auto ios-app-content">
        <WindowContent type={appType} />
      </div>
    </div>
  )
}
