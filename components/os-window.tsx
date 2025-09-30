"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { WindowContent } from "./window-content"
import { useTheme } from "@/hooks/use-theme"

interface OSWindowProps {
  id: string
  title: string
  type: string
  position: { x: number; y: number }
  size: { width: number; height: number }
  isMinimized: boolean
  zIndex: number
  onClose: () => void
  onMinimize: () => void
  onFocus: () => void
  onUpdatePosition: (position: { x: number; y: number }) => void
  onUpdateSize: (size: { width: number; height: number }) => void
}

export function OSWindow({
  id,
  title,
  type,
  position,
  size,
  isMinimized,
  zIndex,
  onClose,
  onMinimize,
  onFocus,
  onUpdatePosition,
  onUpdateSize,
}: OSWindowProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isMinimizing, setIsMinimizing] = useState(false)
  const { theme } = useTheme()
  const windowRef = useRef<HTMLDivElement>(null)

  const handleMouseDown = (e: React.MouseEvent) => {
    // Allow dragging only from the header area, not from buttons
    const target = e.target as HTMLElement
    if (target.tagName === 'BUTTON' || target.closest('button')) {
      return
    }

    setIsDragging(true)
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    })
    onFocus()
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        onUpdatePosition({
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y,
        })
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging, dragOffset, onUpdatePosition])

  // Handle minimize animation
  const handleMinimize = () => {
    setIsMinimizing(true)
    // Wait for animation to complete before actually minimizing
    setTimeout(() => {
      onMinimize()
      setIsMinimizing(false)
    }, 400) // Match animation duration
  }

  if (isMinimized && !isMinimizing) return null

  return (
    <div
      ref={windowRef}
      className={`
        absolute rounded-xl overflow-hidden animate-scale-in
        shadow-[0_0_0_0.5px_rgba(0,0,0,0.15),0_25px_50px_-12px_rgba(0,0,0,0.5)]
        ${theme === 'dark'
          ? 'bg-gray-800/95 border border-gray-700/50'
          : 'bg-white/95 border border-gray-300/50'
        }
        backdrop-blur-2xl
      `}
      style={{
        left: position.x,
        top: position.y + 28, // Account for menu bar (reduced from 32)
        width: size.width,
        height: size.height,
        zIndex,
      }}
      onMouseDown={() => onFocus()}
    >
      {/* Window Header - authentic macOS style */}
      <div
        className={`
          window-header flex items-center justify-between px-4 py-2.5 cursor-move border-b transition-all duration-200
          ${theme === 'dark'
            ? 'bg-gray-800/90 border-gray-700/50'
            : 'bg-gray-50/90 border-gray-200/50'
          }
        `}
        onMouseDown={handleMouseDown}
      >
        {/* Traffic lights - authentic macOS design */}
        <div className="flex items-center gap-2">
          <button
            className="group w-3 h-3 rounded-full bg-[#FF5F57] hover:bg-[#FF5F57]/90 transition-all duration-150 flex items-center justify-center shadow-sm"
            onClick={onClose}
          >
            <span className="opacity-0 group-hover:opacity-100 text-[#8A0000] text-[9px] font-bold leading-none transition-opacity">×</span>
          </button>
          <button
            className="group w-3 h-3 rounded-full bg-[#FEBC2E] hover:bg-[#FEBC2E]/90 transition-all duration-150 flex items-center justify-center shadow-sm"
            onClick={onMinimize}
          >
            <span className="opacity-0 group-hover:opacity-100 text-[#995700] text-[9px] font-bold leading-none transition-opacity pb-0.5">−</span>
          </button>
          <button className="group w-3 h-3 rounded-full bg-[#28C840] hover:bg-[#28C840]/90 transition-all duration-150 flex items-center justify-center shadow-sm">
            <span className="opacity-0 group-hover:opacity-100 text-[#006500] text-[9px] font-bold leading-none transition-opacity">⤢</span>
          </button>
        </div>

        {/* Window title */}
        <div className="flex-1 text-center absolute left-0 right-0 pointer-events-none">
          <span className={`
            text-[13px] font-medium
            ${theme === 'dark' ? 'text-white/90' : 'text-gray-900/90'}
          `}>
            {title}
          </span>
        </div>

        {/* Window controls spacer */}
        <div className="w-16" />
      </div>

      {/* Window Content */}
      <div className={`
        flex-1 overflow-auto transition-colors h-[calc(100%-40px)]
        ${theme === 'dark' ? 'bg-gray-800/95' : 'bg-white/95'}
      `}>
        <WindowContent type={type} />
      </div>
    </div>
  )
}
