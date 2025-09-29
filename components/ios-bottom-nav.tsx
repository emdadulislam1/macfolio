"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Home, User, Settings, Mail } from "lucide-react"

interface IOSBottomNavProps {
  onTabClick: (item: string) => void
}

export function IOSBottomNav({ onTabClick }: IOSBottomNavProps) {
  const [activeTab, setActiveTab] = useState("Home")

  const tabs = [
    { name: "Home", icon: Home },
    { name: "About", icon: User },
    { name: "Services", icon: Settings },
    { name: "Contact", icon: Mail },
  ]

  const handleTabClick = (tabName: string) => {
    setActiveTab(tabName)
    onTabClick(tabName)
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      {/* iOS-style safe area background */}
      <div className="glass border-t border-border/50" style={{ background: "rgba(18, 18, 18, 0.9)" }}>
        <div className="flex items-center justify-around px-2 py-2">
          {tabs.map(({ name, icon: Icon }) => (
            <Button
              key={name}
              variant="ghost"
              className={`flex flex-col items-center space-y-1 p-3 rounded-xl transition-all duration-200 ${
                activeTab === name
                  ? "bg-accent/30 text-primary scale-105"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/20"
              }`}
              onClick={() => handleTabClick(name)}
            >
              <Icon size={22} className={`transition-all duration-200 ${activeTab === name ? "scale-110" : ""}`} />
              <span
                className={`text-xs font-medium transition-all duration-200 ${activeTab === name ? "font-semibold" : ""}`}
              >
                {name}
              </span>
            </Button>
          ))}
        </div>
        {/* iOS-style safe area padding */}
        <div className="h-6 bg-transparent" />
      </div>
    </div>
  )
}
