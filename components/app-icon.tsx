"use client"

import { useState } from "react"

interface AppIconProps {
  title: string
  icon: React.ReactNode
  color: string
  onClick: () => void
  variant?: "desktop" | "dock" | "ios"
  size?: "sm" | "md" | "lg"
  delay?: number
  isOpen?: boolean
  isMinimized?: boolean
  isHovered?: boolean
  onMouseEnter?: () => void
  onMouseLeave?: () => void
}

export function AppIcon({
  title,
  icon,
  color,
  onClick,
  variant = "desktop",
  size = "md",
  delay = 0,
  isOpen = false,
  isMinimized = false,
  isHovered = false,
  onMouseEnter,
  onMouseLeave,
}: AppIconProps) {
  const [isSelected, setIsSelected] = useState(false)
  const [internalHovered, setInternalHovered] = useState(false)

  const isHovering = isHovered || internalHovered

  // Size configurations
  const sizeConfig = {
    ios: {
      sm: { width: 48, height: 48, iconSize: 20, textSize: 10, radius: 12 },
      md: { width: 60, height: 60, iconSize: 26, textSize: 11, radius: 14 },
      lg: { width: 72, height: 72, iconSize: 32, textSize: 12, radius: 16 },
    },
    desktop: {
      sm: { width: 48, height: 48, iconSize: 20, textSize: 10, radius: 14 },
      md: { width: 64, height: 64, iconSize: 28, textSize: 11, radius: 18 },
      lg: { width: 80, height: 80, iconSize: 36, textSize: 12, radius: 22 },
    },
    dock: {
      sm: { width: 40, height: 40, iconSize: 16, textSize: 10, radius: 16 },
      md: { width: 52, height: 52, iconSize: 20, textSize: 11, radius: 20 },
      lg: { width: 64, height: 64, iconSize: 24, textSize: 12, radius: 24 },
    },
  }

  const config = sizeConfig[variant][size]

  // Common icon container styles
  const getIconContainerClass = () => {
    const baseClass = `
      relative flex items-center justify-center
      bg-gradient-to-br ${color}
      backdrop-blur-xl
      shadow-lg
      transition-all duration-200 ease-out
      overflow-hidden
    `

    const variantClass = {
      ios: `
        border border-white/40
        shadow-[0_2px_10px_rgba(0,0,0,0.3),0_1px_3px_rgba(0,0,0,0.2)]
        active:scale-90
      `,
      desktop: `
        border border-white/40 dark:border-white/30
        shadow-[0_4px_16px_rgba(0,0,0,0.3)]
        ${isHovering ? "scale-105" : ""}
        ${isSelected ? "scale-95" : ""}
      `,
      dock: `
        border border-white/40 dark:border-white/30
        shadow-lg
        ${isOpen ? "ring-[1.5px] ring-white/50 dark:ring-white/40" : ""}
        active:scale-95
      `,
    }

    return `${baseClass} ${variantClass[variant]}`
  }

  // Glass reflection effect (common across all variants)
  const GlassReflection = () => (
    <>
      <div className={`absolute inset-0 bg-gradient-to-br from-white/50 via-white/20 to-transparent rounded-[${config.radius}px]`} />
      <div className={`absolute top-1 left-1 right-1 bg-gradient-to-b from-white/40 to-transparent rounded-t-[${config.radius - 2}px]`} style={{ height: config.height / 3 }} />
    </>
  )

  // Variant-specific wrapper
  const renderVariant = () => {
    if (variant === "ios") {
      return (
        <div className="flex flex-col items-center gap-1.5 cursor-pointer w-full" onClick={onClick}>
          <div
            className={getIconContainerClass()}
            style={{
              width: config.width,
              height: config.height,
              borderRadius: config.radius,
              fontSize: config.iconSize,
            }}
          >
            <GlassReflection />
            <span className="relative z-10 text-white filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
              {icon}
            </span>
          </div>
          <span className="text-white font-normal text-center leading-tight w-full px-1 line-clamp-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]" style={{ fontSize: config.textSize }}>
            {title}
          </span>
        </div>
      )
    }

    if (variant === "dock") {
      return (
        <div
          className="relative flex flex-col items-center cursor-pointer group"
          onMouseEnter={onMouseEnter || (() => setInternalHovered(true))}
          onMouseLeave={onMouseLeave || (() => setInternalHovered(false))}
          onClick={onClick}
        >
          {/* Tooltip */}
          {isHovering && (
            <div className="absolute bottom-full mb-3 px-2.5 py-1.5 bg-gray-800/95 dark:bg-gray-900/95 backdrop-blur-xl text-white text-[11px] font-medium rounded-md whitespace-nowrap animate-fade-in shadow-xl z-50">
              {title}
            </div>
          )}

          <div className="relative">
            {isHovering && (
              <div className={`absolute inset-0 bg-gradient-to-br ${color} blur-xl opacity-40`} style={{ borderRadius: config.radius }} />
            )}
            
            <div
              className={getIconContainerClass()}
              style={{
                width: config.width,
                height: config.height,
                borderRadius: config.radius,
                fontSize: config.iconSize,
              }}
            >
              <GlassReflection />
              <span className="relative z-10 text-white drop-shadow-md filter brightness-110">
                {icon}
              </span>
            </div>
          </div>

          {/* Running indicator */}
          {isOpen && (
            <div
              className={`
              w-1 h-1 rounded-full mt-1.5
              transition-all duration-200
              ${isMinimized 
                ? "bg-orange-400 dark:bg-orange-500 shadow-[0_0_8px_rgba(251,146,60,0.8)]" 
                : "bg-gray-700 dark:bg-gray-300 shadow-[0_0_4px_rgba(0,0,0,0.3)]"
              }
            `}
            />
          )}
        </div>
      )
    }

    // Desktop variant
    return (
      <div
        className="flex flex-col items-center cursor-pointer group"
        style={{ width: config.width + 8, animationDelay: `${delay}s` }}
        onClick={onClick}
        onMouseDown={() => setIsSelected(true)}
        onMouseUp={() => setIsSelected(false)}
        onMouseLeave={() => {
          setIsSelected(false)
          setInternalHovered(false)
        }}
        onMouseEnter={() => setInternalHovered(true)}
      >
        <div className="relative">
          {isHovering && (
            <div className={`absolute inset-0 bg-gradient-to-br ${color} blur-xl opacity-50`} style={{ borderRadius: config.radius }} />
          )}
          
          <div
            className={`${getIconContainerClass()} animate-fade-in-up`}
            style={{
              width: config.width,
              height: config.height,
              borderRadius: config.radius,
              fontSize: config.iconSize,
            }}
          >
            <GlassReflection />
            <span className="relative z-10 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] filter brightness-110">
              {icon}
            </span>
          </div>
        </div>

        <span
          className={`
          mt-1.5 font-medium text-center leading-tight
          px-2 py-0.5 rounded-md truncate
          transition-all duration-150
          ${isSelected 
            ? "bg-blue-500/90 dark:bg-blue-600/90 text-white shadow-md" 
            : "text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]"
          }
        `}
          style={{ fontSize: config.textSize, maxWidth: config.width + 8 }}
        >
          {title}
        </span>
      </div>
    )
  }

  return renderVariant()
}
