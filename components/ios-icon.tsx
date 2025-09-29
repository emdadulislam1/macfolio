"use client"

interface IOSIconProps {
  title: string
  icon: string
  color: string
  onClick: () => void
}

export function IOSIcon({ title, icon, color, onClick }: IOSIconProps) {
  return (
    <div className="flex flex-col items-center gap-2 cursor-pointer ios-icon" onClick={onClick}>
      <div
        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} shadow-lg flex items-center justify-center text-2xl relative overflow-hidden ios-icon-button`}
      >
        {/* iOS-style shine effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent"></div>
        <span className="relative z-10 filter drop-shadow-sm">{icon}</span>
      </div>
      <span className="text-white text-xs font-medium text-center leading-tight max-w-16 truncate">{title}</span>
    </div>
  )
}
