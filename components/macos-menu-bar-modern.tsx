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
      absolute top-0 left-0 right-0 h-8 backdrop-blur-2xl border-b z-50 transition-colors
      ${theme === 'dark' 
        ? 'bg-black/20 border-white/10 text-white/90' 
        : 'bg-white/20 border-black/10 text-black/90'
      }
    `}>
      <div className="flex items-center justify-between h-full px-4">
        {/* Left side - App menu */}
        <div className="flex items-center space-x-6 text-sm font-medium">
          <div className="flex items-center space-x-1">
            <div className="w-4 h-4">
                <User/>
            </div>
          </div>
          <span className={`
            font-semibold cursor-pointer px-2 py-1 rounded transition-colors
            ${theme === 'dark' 
              ? 'text-white hover:bg-white/10' 
              : 'text-black hover:bg-black/10'
            }
          `}>
            Portfolio
          </span>
          <span className={`
            cursor-pointer px-2 py-1 rounded transition-colors
            ${theme === 'dark' 
              ? 'hover:bg-white/10' 
              : 'hover:bg-black/10'
            }
          `}>File</span>
          <span className={`
            cursor-pointer px-2 py-1 rounded transition-colors
            ${theme === 'dark' 
              ? 'hover:bg-white/10' 
              : 'hover:bg-black/10'
            }
          `}>Edit</span>
          <span className={`
            cursor-pointer px-2 py-1 rounded transition-colors
            ${theme === 'dark' 
              ? 'hover:bg-white/10' 
              : 'hover:bg-black/10'
            }
          `}>View</span>
          <span className={`
            cursor-pointer px-2 py-1 rounded transition-colors
            ${theme === 'dark' 
              ? 'hover:bg-white/10' 
              : 'hover:bg-black/10'
            }
          `}>Window</span>
          <span className={`
            cursor-pointer px-2 py-1 rounded transition-colors
            ${theme === 'dark' 
              ? 'hover:bg-white/10' 
              : 'hover:bg-black/10'
            }
          `}>Help</span>
        </div>

        {/* Right side - System status */}
        <div className="flex items-center space-x-4 text-sm">
          {/* Control Center icons */}
          <div className="flex items-center space-x-2">
            <button 
              onClick={toggleTheme}
              className={`
                cursor-pointer p-1 rounded transition-colors
                ${theme === 'dark' 
                  ? 'hover:bg-white/10' 
                  : 'hover:bg-black/10'
                }
              `}
            >
              <div className="w-4 h-4 flex items-center justify-center">
                {theme === 'dark' ? <Sun/> : <Moon/>}
              </div>
            </button>
            <div className={`
              cursor-pointer p-1 rounded transition-colors
              ${theme === 'dark' 
                ? 'hover:bg-white/10' 
                : 'hover:bg-black/10'
              }
            `}>
              <div className="w-4 h-4 flex items-center justify-center"><Battery/></div>
            </div>
            <div className={`
              cursor-pointer p-1 rounded transition-colors
              ${theme === 'dark' 
                ? 'hover:bg-white/10' 
                : 'hover:bg-black/10'
              }
            `}>
              <div className="w-4 h-4 flex items-center justify-center"><Network/></div>
            </div>
            <div className={`
              cursor-pointer p-1 rounded transition-colors
              ${theme === 'dark' 
                ? 'hover:bg-white/10' 
                : 'hover:bg-black/10'
              }
            `}>
              <div className="w-4 h-4 flex items-center justify-center"><Music/></div>
            </div>
          </div>
          
          {/* Date and time */}
          <span className={`
            font-mono cursor-pointer px-2 py-1 rounded transition-colors
            ${theme === 'dark' 
              ? 'hover:bg-white/10' 
              : 'hover:bg-black/10'
            }
          `}>
            {currentTime}
          </span>
          
          {/* Spotlight search */}
          <button
            onClick={onSpotlightOpen}
            className={`
              cursor-pointer p-1 rounded transition-colors
              ${theme === 'dark' 
                ? 'hover:bg-white/10' 
                : 'hover:bg-black/10'
              }
            `}
            title="Spotlight Search (⌘Space)"
          >
            <div className="w-4 h-4 flex items-center justify-center"><Search/></div>
          </button>
        </div>
      </div>
    </div>
  )
}