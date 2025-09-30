"use client"

import { AppIcon } from "./app-icon"

interface IOSIconProps {
  title: string
  icon: React.ReactNode
  color: string
  onClick: () => void
}

export function IOSIcon({ title, icon, color, onClick }: IOSIconProps) {
  return (
    <AppIcon
      title={title}
      icon={icon}
      color={color}
      onClick={onClick}
      variant="ios"
      size="md"
    />
  )
}
