"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { WindowContent } from "./window-content"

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
  const windowRef = useRef<HTMLDivElement>(null)

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains("window-header")) {
      setIsDragging(true)
      setDragOffset({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      })
      onFocus()
    }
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

  if (isMinimized) return null

  return (
    <div
      ref={windowRef}
      className="absolute glass-strong rounded-2xl shadow-3xl border border-white/30 overflow-hidden animate-scale-in backdrop-blur-2xl"
      style={{
        left: position.x,
        top: position.y + 32, // Account for menu bar
        width: size.width,
        height: size.height,
        zIndex,
        background: 'rgba(255, 255, 255, 0.08)',
      }}
      onMouseDown={() => onFocus()}
    >
      {/* Window Header with modern glass effect */}
      <div
        className="window-header flex items-center justify-between px-5 py-4 bg-gradient-to-r from-white/10 via-white/5 to-white/10 cursor-move border-b border-white/10"
        onMouseDown={handleMouseDown}
      >
        {/* Traffic lights with improved design */}
        <div className="flex items-center gap-2">
          <button 
            className="group w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center" 
            onClick={onClose}
          >
            <span className="opacity-0 group-hover:opacity-100 text-red-900 text-xs font-bold transition-opacity">×</span>
          </button>
          <button
            className="group w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center"
            onClick={onMinimize}
          >
            <span className="opacity-0 group-hover:opacity-100 text-yellow-900 text-xs font-bold transition-opacity">−</span>
          </button>
          <button className="group w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 text-green-900 text-xs font-bold transition-opacity">+</span>
          </button>
        </div>
        
        {/* Window title with glass effect */}
        <div className="flex-1 text-center">
          <span className="text-sm font-semibold text-white/90 drop-shadow-sm">{title}</span>
        </div>
        
        {/* Window controls spacer */}
        <div className="w-16" />
      </div>

      {/* Window Content with glass background */}
      <div className="flex-1 overflow-auto bg-white/5 backdrop-blur-sm">
        <WindowContent type={type} />
      </div>
    </div>
  )
}
