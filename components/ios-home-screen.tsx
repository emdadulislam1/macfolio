"use client"

import { Briefcase, Image, Mail, Music, Pencil, Text, User, Workflow } from "lucide-react"
import { IOSIcon } from "./ios-icon"

interface IOSHomeScreenProps {
  onOpenApp: (type: string, title: string) => void
}

export function IOSHomeScreen({ onOpenApp }: IOSHomeScreenProps) {
  const apps = [
    { id: "about", title: "About", icon: <User/>, type: "about", color: "from-blue-500 to-blue-600" },
    { id: "services", title: "Services", icon: <Workflow/>, type: "services", color: "from-gray-600 to-gray-700" },
    { id: "portfolio", title: "Portfolio", icon: <Briefcase/>, type: "portfolio", color: "from-orange-500 to-orange-600" },
    { id: "contact", title: "Contact", icon: <Mail/>, type: "contact", color: "from-green-500 to-green-600" },
    { id: "resume", title: "Resume", icon: <Text/>, type: "resume", color: "from-red-500 to-red-600" },
    { id: "blog", title: "Blog", icon: <Pencil/>, type: "blog", color: "from-purple-500 to-purple-600" },
    { id: "photos", title: "Photos", icon: <Image/>, type: "photos", color: "from-pink-500 to-pink-600" },
    { id: "music", title: "Music", icon: <Music/>, type: "music", color: "from-indigo-500 to-indigo-600" },
  ]

  return (
    <div className="flex flex-col h-full relative">
      {/* iOS Status bar - authentic design */}
      <div className="flex justify-between items-center px-6 pt-3 pb-2 text-white text-[15px] font-semibold safe-area-top">
        <div className="flex items-center gap-1.5">
          {/* Signal dots */}
          <div className="flex gap-0.5">
            <div className="w-1 h-1 bg-white rounded-full"></div>
            <div className="w-1 h-1 bg-white rounded-full"></div>
            <div className="w-1 h-1 bg-white rounded-full"></div>
            <div className="w-1 h-1 bg-white rounded-full"></div>
          </div>
          <span className="ml-1 text-[15px] tracking-tight">Carrier</span>
        </div>
        
        {/* Time - centered */}
        <div className="absolute left-1/2 transform -translate-x-1/2 font-semibold text-[15px]">
          {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </div>
        
        {/* Battery & icons */}
        <div className="flex items-center gap-1.5">
          <span className="text-[15px]">100%</span>
          <div className="relative">
            <div className="w-[22px] h-[11px] border-2 border-white rounded-[3px] flex items-center justify-center">
              <div className="w-full h-full bg-white rounded-[1px]"></div>
            </div>
            <div className="absolute -right-[3px] top-1/2 -translate-y-1/2 w-[1.5px] h-[6px] bg-white rounded-r-sm"></div>
          </div>
        </div>
      </div>

      {/* App grid with authentic iOS spacing */}
      <div className="flex-1 px-5 pt-6 pb-4">
        <div className="grid grid-cols-4 gap-x-4 gap-y-6 ios-app-grid">
          {apps.map((app, index) => (
            <div 
              key={app.id} 
              className="ios-app-item flex flex-col items-center" 
              style={{ 
                animationDelay: `${index * 0.05}s`,
                opacity: 0
              }}
            >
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

      {/* Home indicator - authentic iOS design */}
      <div className="flex justify-center pb-2 safe-area-bottom">
        <div className="w-36 h-[5px] bg-white/40 rounded-full shadow-sm"></div>
      </div>
    </div>
  )
}
