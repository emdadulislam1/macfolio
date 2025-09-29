"use client"

import { OSWindow } from "./os-window"

interface WindowManagerProps {
  windows: Array<{
    id: string
    title: string
    type: string
    position: { x: number; y: number }
    size: { width: number; height: number }
    isMinimized: boolean
    zIndex: number
  }>
  onClose: (id: string) => void
  onMinimize: (id: string) => void
  onFocus: (id: string) => void
  onUpdatePosition: (id: string, position: { x: number; y: number }) => void
  onUpdateSize: (id: string, size: { width: number; height: number }) => void
}

export function WindowManager({
  windows,
  onClose,
  onMinimize,
  onFocus,
  onUpdatePosition,
  onUpdateSize,
}: WindowManagerProps) {
  return (
    <div className="hidden md:block">
      {windows.map((window) => (
        <OSWindow
          key={window.id}
          id={window.id}
          title={window.title}
          type={window.type}
          position={window.position}
          size={window.size}
          isMinimized={window.isMinimized}
          zIndex={window.zIndex}
          onClose={() => onClose(window.id)}
          onMinimize={() => onMinimize(window.id)}
          onFocus={() => onFocus(window.id)}
          onUpdatePosition={(pos) => onUpdatePosition(window.id, pos)}
          onUpdateSize={(size) => onUpdateSize(window.id, size)}
        />
      ))}
    </div>
  )
}
