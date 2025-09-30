"use client"

import { useState, useEffect } from "react"
import { useTheme } from "@/hooks/use-theme"
import { Battery, Moon, Music, Network, Search, Sun, User } from "lucide-react"

interface MacOSMenuBarProps {
  onSpotlightOpen: () => void
}

export function MacOSMenuBar({ onSpotlightOpen }: MacOSMenuBarProps) {
  const [currentTime, setCurrentTime] = useState("")
  const { theme, toggleTheme } = useTheme()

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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === ' ') {
        e.preventDefault()
        onSpotlightOpen()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onSpotlightOpen])

  return (
    <div className={`
      absolute top-0 left-0 right-0 h-7 backdrop-blur-3xl border-b z-50 transition-all duration-300
      ${theme === 'dark' 
        ? 'bg-gray-900/40 border-white/[0.08] text-white/95' 
        : 'bg-white/60 border-black/[0.08] text-black/90'
      }
    `}>
      <div className="flex items-center justify-between h-full px-4">
        {/* Left side - App menu */}
        <div className="flex items-center space-x-5 text-[13px] font-medium">
          <div className="flex items-center space-x-1.5">
            <div className="w-[15px] h-[15px] text-blue-500">
              <User className="w-full h-full"/>
            </div>
          </div>
          <span className={`
            font-semibold cursor-pointer px-2 py-0.5 rounded-md transition-all duration-150
            ${theme === 'dark' 
              ? 'text-white hover:bg-white/[0.12]' 
              : 'text-black hover:bg-black/[0.08]'
            }
          `}>
            Portfolio
          </span>
          <span className={`
            cursor-pointer px-2 py-0.5 rounded-md transition-all duration-150
            ${theme === 'dark' 
              ? 'hover:bg-white/[0.12]' 
              : 'hover:bg-black/[0.08]'
            }
          `}>File</span>
          <span className={`
            cursor-pointer px-2 py-0.5 rounded-md transition-all duration-150
            ${theme === 'dark' 
              ? 'hover:bg-white/[0.12]' 
              : 'hover:bg-black/[0.08]'
            }
          `}>Edit</span>
          <span className={`
            cursor-pointer px-2 py-0.5 rounded-md transition-all duration-150
            ${theme === 'dark' 
              ? 'hover:bg-white/[0.12]' 
              : 'hover:bg-black/[0.08]'
            }
          `}>View</span>
          <span className={`
            cursor-pointer px-2 py-0.5 rounded-md transition-all duration-150
            ${theme === 'dark' 
              ? 'hover:bg-white/[0.12]' 
              : 'hover:bg-black/[0.08]'
            }
          `}>Window</span>
          <span className={`
            cursor-pointer px-2 py-0.5 rounded-md transition-all duration-150
            ${theme === 'dark' 
              ? 'hover:bg-white/[0.12]' 
              : 'hover:bg-black/[0.08]'
            }
          `}>Help</span>
        </div>

        {/* Right side - System status */}
        <div className="flex items-center space-x-3 text-[13px]">
          {/* Control Center icons */}
          <div className="flex items-center space-x-1.5">
            <button 
              onClick={toggleTheme}
              className={`
                cursor-pointer p-1 rounded-md transition-all duration-150
                ${theme === 'dark' 
                  ? 'hover:bg-white/[0.12]' 
                  : 'hover:bg-black/[0.08]'
                }
              `}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <div className="w-[15px] h-[15px] flex items-center justify-center">
                {theme === 'dark' ? <Sun className="w-full h-full"/> : <Moon className="w-full h-full"/>}
              </div>
            </button>
            <div className={`
              cursor-pointer p-1 rounded-md transition-all duration-150
              ${theme === 'dark' 
                ? 'hover:bg-white/[0.12]' 
                : 'hover:bg-black/[0.08]'
              }
            `} title="Battery">
              <div className="w-[15px] h-[15px] flex items-center justify-center"><Battery className="w-full h-full"/></div>
            </div>
            <div className={`
              cursor-pointer p-1 rounded-md transition-all duration-150
              ${theme === 'dark' 
                ? 'hover:bg-white/[0.12]' 
                : 'hover:bg-black/[0.08]'
              }
            `} title="Network">
              <div className="w-[15px] h-[15px] flex items-center justify-center"><Network className="w-full h-full"/></div>
            </div>
            <div className={`
              cursor-pointer p-1 rounded-md transition-all duration-150
              ${theme === 'dark' 
                ? 'hover:bg-white/[0.12]' 
                : 'hover:bg-black/[0.08]'
              }
            `} title="Sound">
              <div className="w-[15px] h-[15px] flex items-center justify-center"><Music className="w-full h-full"/></div>
            </div>
          </div>
          
          {/* Date and time */}
          <span className={`
            font-normal cursor-pointer px-2 py-0.5 rounded-md transition-all duration-150
            ${theme === 'dark' 
              ? 'hover:bg-white/[0.12]' 
              : 'hover:bg-black/[0.08]'
            }
          `}>
            {currentTime}
          </span>
          
          {/* Spotlight search */}
          <button
            onClick={onSpotlightOpen}
            className={`
              cursor-pointer p-1 rounded-md transition-all duration-150
              ${theme === 'dark' 
                ? 'hover:bg-white/[0.12]' 
                : 'hover:bg-black/[0.08]'
              }
            `}
            title="Spotlight Search (⌘Space)"
          >
            <div className="w-[15px] h-[15px] flex items-center justify-center"><Search className="w-full h-full"/></div>
          </button>
        </div>
      </div>
    </div>
  )
}