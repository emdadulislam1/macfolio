"use client"

import { useState, useEffect, useRef } from 'react'
import { useTheme } from '@/hooks/use-theme'
import { Apple, Calculator, Flashlight, Layout, Pencil, Phone, Settings, Text, User } from 'lucide-react'

interface SpotlightProps {
  isOpen: boolean
  onClose: () => void
  onOpenWindow: (type: string, title: string) => void
}

const searchItems = [
  { id: 'about', title: 'About Me', type: 'about', icon: <User/>, category: 'Portfolio' },
  { id: 'services', title: 'Services', type: 'services', icon: <Flashlight/>, category: 'Portfolio' },
  { id: 'portfolio', title: 'Portfolio', type: 'portfolio', icon: <Layout/>, category: 'Portfolio' },
  { id: 'contact', title: 'Contact', type: 'contact', icon: <Phone/>, category: 'Portfolio' },
  { id: 'resume', title: 'Resume', type: 'resume', icon: <Text/>, category: 'Portfolio' },
  { id: 'blog', title: 'Blog', type: 'blog', icon: <Pencil/>, category: 'Portfolio' },
  { id: 'finder', title: 'Finder', type: 'finder', icon: <Apple/>, category: 'Applications' },
  { id: 'calculator', title: 'Calculator', type: 'calculator', icon: <Calculator/>, category: 'Applications' },
  { id: 'system-preferences', title: 'System Preferences', type: 'settings', icon: <Settings/>, category: 'Applications' },
]

export function Spotlight({ isOpen, onClose, onOpenWindow }: SpotlightProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const { theme } = useTheme()
  const inputRef = useRef<HTMLInputElement>(null)

  const filteredItems = searchItems.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
      setQuery('')
      setSelectedIndex(0)
    }
  }, [isOpen])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(prev => Math.min(prev + 1, filteredItems.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(prev => Math.max(prev - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (filteredItems[selectedIndex]) {
        const item = filteredItems[selectedIndex]
        onOpenWindow(item.type, item.title)
        onClose()
      }
    }
  }

  const handleItemClick = (item: typeof searchItems[0]) => {
    onOpenWindow(item.type, item.title)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-32">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
        onClick={onClose}
      />
      
      {/* Spotlight window */}
      <div className={`
        relative w-[600px] max-w-[90vw] 
        ${theme === 'dark' 
          ? 'bg-gray-800/95 border-gray-600/50' 
          : 'bg-white/95 border-gray-300/50'
        }
        backdrop-blur-2xl rounded-2xl border shadow-2xl
        animate-scale-in overflow-hidden
      `}>
        {/* Search input */}
        <div className="p-6 border-b border-gray-300/20">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Spotlight Search"
            className={`
              w-full text-2xl bg-transparent outline-none
              ${theme === 'dark' ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'}
            `}
          />
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <div
                key={item.id}
                className={`
                  flex items-center gap-4 px-6 py-4 cursor-pointer transition-colors
                  ${index === selectedIndex 
                    ? (theme === 'dark' ? 'bg-blue-600/30' : 'bg-blue-100') 
                    : 'hover:bg-gray-100/10'
                  }
                `}
                onClick={() => handleItemClick(item)}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl shadow-lg">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {item.title}
                  </div>
                  <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item.category}
                  </div>
                </div>
                <div className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
                  ⏎
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-8 text-center">
              <div className={`text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                No results found
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}