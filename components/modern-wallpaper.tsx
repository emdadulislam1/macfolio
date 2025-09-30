"use client"

import { useTheme } from "@/hooks/use-theme"

export default function ModernWallpaper() {
  const { theme } = useTheme()

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient - macOS Sequoia/Sonoma inspired */}
      <div className={`absolute inset-0 transition-all duration-700 ${
        theme === 'dark' 
          ? 'bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950' 
          : 'bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100'
      }`} />
      
      {/* Layered color gradients for depth */}
      <div className={`absolute inset-0 bg-gradient-to-tr transition-opacity duration-700 ${
        theme === 'dark'
          ? 'from-transparent via-blue-600/20 to-purple-600/30'
          : 'from-transparent via-blue-400/15 to-purple-400/20'
      }`} />
      <div className={`absolute inset-0 bg-gradient-to-bl transition-opacity duration-700 ${
        theme === 'dark'
          ? 'from-purple-600/10 via-transparent to-pink-600/20'
          : 'from-purple-400/10 via-transparent to-pink-400/15'
      }`} />
      
      {/* Dynamic floating orbs with glassmorphism */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/10 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/10 blur-3xl animate-float" style={{ animationDelay: '1s', animationDuration: '6s' }} />
      <div className="absolute top-1/2 right-1/3 w-[350px] h-[350px] rounded-full bg-gradient-to-br from-indigo-500/15 to-blue-500/10 blur-3xl animate-float" style={{ animationDelay: '2s', animationDuration: '7s' }} />
      <div className="absolute bottom-1/3 left-1/3 w-[450px] h-[450px] rounded-full bg-gradient-to-br from-violet-500/15 to-purple-500/10 blur-3xl animate-float" style={{ animationDelay: '3s', animationDuration: '8s' }} />
      
      {/* Mesh gradient overlay for modern Apple look */}
      <div className={`absolute inset-0 opacity-30 ${
        theme === 'dark' 
          ? 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent'
          : 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-300/30 via-transparent to-transparent'
      }`} />
      
      {/* Floating particles - stars effect */}
      <div className="absolute inset-0">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-breath ${
              theme === 'dark' ? 'bg-white/30' : 'bg-white/60'
            }`}
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
      
      {/* Light rays effect */}
      <div className={`absolute inset-0 opacity-10 ${
        theme === 'dark' ? 'mix-blend-screen' : 'mix-blend-overlay'
      }`}>
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }} />
      </div>
      
      {/* Noise texture for authenticity */}
      <div className="absolute inset-0 opacity-[0.015] mix-blend-soft-light">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIvPjwvc3ZnPg==')] bg-repeat" />
      </div>
    </div>
  )
}