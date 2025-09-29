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

  if (isMinimized) return null

  return (
    <div
      ref={windowRef}
      className={`
        absolute rounded-2xl shadow-3xl border overflow-hidden animate-scale-in backdrop-blur-2xl
        ${theme === 'dark' 
          ? 'bg-gray-800/90 border-gray-600/50' 
          : 'bg-white/90 border-gray-300/50'
        }
      `}
      style={{
        left: position.x,
        top: position.y + 32, // Account for menu bar
        width: size.width,
        height: size.height,
        zIndex,
      }}
      onMouseDown={() => onFocus()}
    >
      {/* Window Header with modern glass effect */}
      <div
        className={`
          window-header flex items-center justify-between px-5 py-4 cursor-move border-b transition-colors
          ${theme === 'dark' 
            ? 'bg-gray-700/80 border-gray-600/50' 
            : 'bg-gray-100/80 border-gray-300/50'
          }
        `}
        onMouseDown={handleMouseDown}
      >
        {/* Traffic lights with improved design */}
        <div className="flex items-center gap-2">
          <button 
            className="group w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center" 
            onClick={onClose}
          >
            <span className="opacity-0 group-hover:opacity-100 text-red-900 text-[10px] font-bold transition-opacity">×</span>
          </button>
          <button
            className="group w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center"
            onClick={onMinimize}
          >
            <span className="opacity-0 group-hover:opacity-100 text-yellow-900 text-[10px] font-bold transition-opacity">−</span>
          </button>
          <button className="group w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 text-green-900 text-[10px] font-bold transition-opacity">+</span>
          </button>
        </div>
        
        {/* Window title */}
        <div className="flex-1 text-center">
          <span className={`
            text-sm font-semibold drop-shadow-sm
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
        flex-1 overflow-auto transition-colors
        ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}
      `}>
        <WindowContent type={type} />
      </div>
    </div>
  )
}
