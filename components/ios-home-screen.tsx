"use client"

import { IOSIcon } from "./ios-icon"

interface IOSHomeScreenProps {
  onOpenApp: (type: string, title: string) => void
}

export function IOSHomeScreen({ onOpenApp }: IOSHomeScreenProps) {
  const apps = [
    { id: "about", title: "About", icon: "👤", type: "about", color: "from-blue-500 to-blue-600" },
    { id: "services", title: "Services", icon: "⚙️", type: "services", color: "from-gray-500 to-gray-600" },
    { id: "portfolio", title: "Portfolio", icon: "💼", type: "portfolio", color: "from-orange-500 to-orange-600" },
    { id: "contact", title: "Contact", icon: "📧", type: "contact", color: "from-green-500 to-green-600" },
    { id: "resume", title: "Resume", icon: "📄", type: "resume", color: "from-red-500 to-red-600" },
    { id: "blog", title: "Blog", icon: "📝", type: "blog", color: "from-purple-500 to-purple-600" },
    { id: "photos", title: "Photos", icon: "📸", type: "photos", color: "from-pink-500 to-pink-600" },
    { id: "music", title: "Music", icon: "🎵", type: "music", color: "from-indigo-500 to-indigo-600" },
  ]

  return (
    <div className="flex flex-col h-full">
      {/* Status bar */}
      <div className="flex justify-between items-center px-6 pt-12 pb-4 text-white text-sm font-medium">
        <div className="flex items-center gap-1">
          <div className="w-1 h-1 bg-white rounded-full"></div>
          <div className="w-1 h-1 bg-white rounded-full"></div>
          <div className="w-1 h-1 bg-white rounded-full"></div>
          <span className="ml-2">Carrier</span>
        </div>
        <div className="text-center font-semibold">
          {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </div>
        <div className="flex items-center gap-1">
          <span>100%</span>
          <div className="w-6 h-3 border border-white rounded-sm">
            <div className="w-full h-full bg-green-500 rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* App grid */}
      <div className="flex-1 px-6 py-8">
        <div className="grid grid-cols-4 gap-6 ios-app-grid">
          {apps.map((app, index) => (
            <div key={app.id} className="ios-app-item" style={{ animationDelay: `${index * 0.1}s` }}>
              <IOSIcon
                title={app.title}
                icon={app.icon}
                color={app.color}
                onClick={() => onOpenApp(app.type, app.title)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Home indicator */}
      <div className="flex justify-center pb-8">
        <div className="w-32 h-1 bg-white/30 rounded-full"></div>
      </div>
    </div>
  )
}
