"use client"

import { AppIcon } from "./app-icon"

interface DockItemProps {
  icon: React.ReactNode
  title: string
  isOpen: boolean
  isMinimized: boolean
  isHovered: boolean
  onMouseEnter: () => void
  onMouseLeave: () => void
  onClick: () => void
  color?: string
}

export function DockItem({
  icon,
  title,
  isOpen,
  isMinimized,
  isHovered,
  onMouseEnter,
  onMouseLeave,
  onClick,
  color = "from-white/20 to-white/10"
}: DockItemProps) {
  return (
    <AppIcon
      title={title}
      icon={icon}
      color={color}
      onClick={onClick}
      variant="dock"
      size="md"
      isOpen={isOpen}
      isMinimized={isMinimized}
      isHovered={isHovered}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    />
  )
}
