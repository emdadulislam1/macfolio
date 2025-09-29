"use client"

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
    <div
      className="relative flex flex-col items-center cursor-pointer group"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
    >
      {/* Tooltip with enhanced glass effect */}
      {isHovered && (
        <div className="absolute bottom-full mb-4 px-3 py-2 bg-black/70 backdrop-blur-xl text-white text-xs rounded-lg whitespace-nowrap animate-fade-in border border-white/20 shadow-2xl">
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-px">
            <div className="w-2 h-2 bg-black/70 rotate-45 border-r border-b border-white/20"></div>
          </div>
          {title}
        </div>
      )}

      {/* Icon Container with Glass Effect */}
      <div className="relative">
        {/* Glow effect */}
        {isHovered && (
          <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${color} blur-lg opacity-60 scale-110 animate-pulse`} />
        )}
        
        <div
          className={`
          relative w-14 h-14 flex items-center justify-center text-2xl rounded-2xl
          bg-gradient-to-br ${color}
          backdrop-blur-xl border border-white/30
          shadow-2xl shadow-black/50
          transition-all duration-500 ease-out
          overflow-hidden
          ${isHovered ? "scale-150 -translate-y-4 shadow-3xl rotate-3" : "scale-100"}
          ${isOpen ? "ring-2 ring-white/40 ring-offset-2 ring-offset-transparent" : ""}
          active:scale-90
        `}
        >
          {/* Glass reflection */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent rounded-2xl" />
          <div className="absolute top-1 left-1 w-4 h-4 bg-white/30 rounded-full blur-sm" />
          
          {/* Icon */}
          <span className="relative z-10 drop-shadow-lg filter brightness-110 transition-transform duration-300">
            {icon}
          </span>
        </div>
      </div>

      {/* Running indicator with enhanced design */}
      {isOpen && (
        <div
          className={`
          w-2 h-2 rounded-full mt-2
          transition-all duration-300
          shadow-lg
          ${isMinimized 
            ? "bg-yellow-400 shadow-yellow-400/50" 
            : "bg-white/80 shadow-white/50"
          }
          ${isHovered ? "scale-125" : "scale-100"}
        `}
        />
      )}
    </div>
  )
}
