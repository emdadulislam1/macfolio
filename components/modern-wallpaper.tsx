export default function ModernWallpaper() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient similar to macOS Sequoia */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900" />
      
      {/* Layered color gradients */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-600/20 to-purple-600/30" />
      <div className="absolute inset-0 bg-gradient-to-bl from-purple-600/10 via-transparent to-pink-600/20" />
      
      {/* Abstract shapes */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-purple-500/10 blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      
      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-breath"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
      
      {/* Subtle noise texture overlay */}
      <div className="absolute inset-0 opacity-20 mix-blend-soft-light bg-[url('/abstract-dark-gradient-wallpaper.jpg')] bg-cover bg-center" />
    </div>
  )
}