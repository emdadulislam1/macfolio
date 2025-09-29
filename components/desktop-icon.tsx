"use client"

import { useState } from "react"

interface DesktopIconProps {
  title: string
  icon: string
  onClick: () => void
  delay?: number
  gradient?: string
}

export function DesktopIcon({ title, icon, onClick, delay = 0, gradient = "from-white/20 to-white/10" }: DesktopIconProps) {
  const [isSelected, setIsSelected] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="flex flex-col items-center cursor-pointer group w-20"
      onClick={onClick}
      onMouseDown={() => setIsSelected(true)}
      onMouseUp={() => setIsSelected(false)}
      onMouseLeave={() => {
        setIsSelected(false)
        setIsHovered(false)
      }}
      onMouseEnter={() => setIsHovered(true)}
      style={{ animationDelay: `${delay}s` }}
    >
      {/* Icon Container with Glass Effect */}
      <div className="relative">
        <div
          className={`
          w-16 h-16 rounded-2xl flex items-center justify-center text-2xl
          bg-gradient-to-br ${gradient}
          backdrop-blur-xl border border-white/30
          shadow-2xl shadow-black/50
          transition-all duration-300 ease-out
          relative overflow-hidden
          ${isHovered ? "scale-110 shadow-3xl" : ""}
          ${isSelected ? "scale-95" : ""}
          animate-fade-in-up
        `}
        >
          {/* Glass reflection effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent rounded-2xl" />
          <div className="absolute top-1 left-1 w-6 h-6 bg-white/30 rounded-full blur-sm" />
          
          {/* Icon */}
          <span className="relative z-10 drop-shadow-lg filter brightness-110">{icon}</span>
        </div>
        
        {/* Glow effect on hover */}
        {isHovered && (
          <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${gradient} blur-md opacity-50 animate-pulse`} />
        )}
      </div>

      {/* Label with Glass Effect */}
      <span
        className={`
        mt-3 text-xs font-medium text-center leading-tight
        px-3 py-1 rounded-lg max-w-20
        transition-all duration-300
        ${isSelected 
          ? "bg-blue-500/80 text-white backdrop-blur-xl border border-blue-400/50 shadow-lg" 
          : isHovered 
            ? "bg-black/40 text-white/95 backdrop-blur-xl border border-white/20" 
            : "text-white/90"
        }
        drop-shadow-lg
      `}
      >
        {title}
      </span>
    </div>
  )
}
