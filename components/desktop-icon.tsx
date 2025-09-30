"use client"

import { AppIcon } from "./app-icon"

interface DesktopIconProps {
  title: string
  icon: React.ReactNode
  onClick: () => void
  delay?: number
  gradient?: string
}

export function DesktopIcon({ title, icon, onClick, delay = 0, gradient = "from-white/20 to-white/10" }: DesktopIconProps) {
  return (
    <AppIcon
      title={title}
      icon={icon}
      color={gradient}
      onClick={onClick}
      variant="desktop"
      size="md"
      delay={delay}
    />
  )
}
