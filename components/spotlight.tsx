"use client"

import { useState, useEffect, useRef } from 'react'
import { 
  Apple, Calculator, Flashlight, Layout, Pencil, Phone, Settings, Text, User,
  Search, Command, ArrowRight, Clock, Star, Globe, Mail, Briefcase, FileText
} from 'lucide-react'

interface SpotlightProps {
  isOpen: boolean
  onClose: () => void
  onOpenWindow: (type: string, title: string) => void
}

interface SearchItem {
  id: string
  title: string
  type: string
  icon: React.ReactNode
  category: 'Applications' | 'Portfolio' | 'Documents' | 'Web'
  description?: string
  keywords?: string[]
  action?: string
}

const searchItems: SearchItem[] = [
  { id: 'about', title: 'About Me', type: 'about', icon: <User className="w-5 h-5"/>, category: 'Portfolio', description: 'Personal information and bio', keywords: ['me', 'info', 'profile'] },
  { id: 'services', title: 'Services', type: 'services', icon: <Flashlight className="w-5 h-5"/>, category: 'Portfolio', description: 'What I offer', keywords: ['work', 'offer'] },
  { id: 'portfolio', title: 'Portfolio', type: 'portfolio', icon: <Layout className="w-5 h-5"/>, category: 'Portfolio', description: 'My projects and work', keywords: ['projects', 'work', 'case studies'] },
  { id: 'contact', title: 'Contact', type: 'contact', icon: <Phone className="w-5 h-5"/>, category: 'Portfolio', description: 'Get in touch', keywords: ['email', 'message', 'reach'] },
  { id: 'resume', title: 'Resume', type: 'resume', icon: <Text className="w-5 h-5"/>, category: 'Documents', description: 'Professional CV', keywords: ['cv', 'experience', 'career'] },
  { id: 'blog', title: 'Blog', type: 'blog', icon: <Pencil className="w-5 h-5"/>, category: 'Portfolio', description: 'Articles and insights', keywords: ['articles', 'posts', 'writing'] },
  { id: 'finder', title: 'Finder', type: 'finder', icon: <Apple className="w-5 h-5"/>, category: 'Applications', description: 'Browse files', action: 'Open' },
  { id: 'calculator', title: 'Calculator', type: 'calculator', icon: <Calculator className="w-5 h-5"/>, category: 'Applications', description: 'Perform calculations', action: 'Open' },
  { id: 'settings', title: 'System Preferences', type: 'settings', icon: <Settings className="w-5 h-5"/>, category: 'Applications', description: 'System settings', action: 'Open' },
]

const quickActions = [
  { id: 'email', title: 'Send Email', icon: <Mail className="w-4 h-4"/>, shortcut: '⌘E' },
  { id: 'website', title: 'Visit Website', icon: <Globe className="w-4 h-4"/>, shortcut: '⌘W' },
  { id: 'portfolio', title: 'View Portfolio', icon: <Briefcase className="w-4 h-4"/>, shortcut: '⌘P' },
]

export function Spotlight({ isOpen, onClose, onOpenWindow }: SpotlightProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [recentSearches, setRecentSearches] = useState<string[]>(['Portfolio', 'Contact', 'Resume'])
  const inputRef = useRef<HTMLInputElement>(null)

  // Advanced filtering with keyword matching
  const filteredItems = searchItems.filter(item => {
    const searchQuery = query.toLowerCase()
    return (
      item.title.toLowerCase().includes(searchQuery) ||
      item.category.toLowerCase().includes(searchQuery) ||
      item.description?.toLowerCase().includes(searchQuery) ||
      item.keywords?.some(keyword => keyword.toLowerCase().includes(searchQuery))
    )
  })

  // Group items by category
  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = []
    }
    acc[item.category].push(item)
    return acc
  }, {} as Record<string, SearchItem[]>)

  // Get top hit (most relevant)
  const topHit = filteredItems[0]
  const hasResults = filteredItems.length > 0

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
        handleItemClick(item)
      }
    }
  }

  const handleItemClick = (item: SearchItem) => {
    // Add to recent searches
    setRecentSearches(prev => {
      const filtered = prev.filter(s => s !== item.title)
      return [item.title, ...filtered].slice(0, 5)
    })
    onOpenWindow(item.type, item.title)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-24 px-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-md transition-all duration-200" 
        onClick={onClose}
      />
      
      {/* Spotlight window */}
      <div className="relative w-[700px] max-w-full bg-white/95 dark:bg-gray-900/95 border-gray-200/50 dark:border-gray-700/50 backdrop-blur-3xl rounded-2xl border shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] animate-scale-in overflow-hidden">
        {/* Search Header */}
        <div className="relative">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-200/10">
            <Search className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Spotlight Search"
              className="flex-1 text-xl bg-transparent outline-none font-normal text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="text-xs px-2 py-1 rounded-md transition-colors bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="max-h-[500px] overflow-y-auto">
          {!query && recentSearches.length > 0 && (
            <div className="px-5 py-3">
              <div className="text-xs font-semibold mb-2 flex items-center gap-2 text-gray-400 dark:text-gray-500">
                <Clock className="w-3 h-3" />
                RECENT
              </div>
              {recentSearches.map((search, idx) => (
                <div
                  key={idx}
                  onClick={() => setQuery(search)}
                  className="px-3 py-2 rounded-lg cursor-pointer transition-colors hover:bg-gray-100/50 dark:hover:bg-gray-800/50"
                >
                  <span className="text-gray-700 dark:text-gray-300">{search}</span>
                </div>
              ))}
            </div>
          )}

          {query && hasResults && topHit && (
            <div className="px-5 py-3 border-b border-gray-200/10">
              <div className="text-xs font-semibold mb-2 flex items-center gap-2 text-gray-400 dark:text-gray-500">
                <Star className="w-3 h-3" />
                TOP HIT
              </div>
              <div
                onClick={() => handleItemClick(topHit)}
                className="flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all bg-blue-50 dark:bg-blue-600/20 hover:bg-blue-100 dark:hover:bg-blue-600/30 border border-blue-200/50 dark:border-blue-500/30"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center shadow-lg bg-gradient-to-br ${
                  topHit.category === 'Applications' ? 'from-blue-500 to-blue-600' :
                  topHit.category === 'Portfolio' ? 'from-purple-500 to-pink-600' :
                  'from-orange-500 to-red-600'
                } text-white`}>
                  {topHit.icon}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-base text-gray-900 dark:text-white">
                    {topHit.title}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {topHit.description || topHit.category}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="px-2 py-1 rounded text-xs font-mono bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                    ⏎
                  </kbd>
                </div>
              </div>
            </div>
          )}

          {query && hasResults && Object.entries(groupedItems).map(([category, items]) => (
            <div key={category} className="px-5 py-3">
              <div className="text-xs font-semibold mb-2 uppercase text-gray-400 dark:text-gray-500">
                {category}
              </div>
              {items.slice(category === topHit?.category ? 1 : 0).map((item, index) => {
                const globalIndex = filteredItems.indexOf(item)
                const isSelected = globalIndex === selectedIndex
                
                return (
                  <div
                    key={item.id}
                    onClick={() => handleItemClick(item)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all ${
                      isSelected ? 'bg-gray-100 dark:bg-gray-800' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-md bg-gradient-to-br ${
                      item.category === 'Applications' ? 'from-blue-500 to-blue-600' :
                      item.category === 'Portfolio' ? 'from-purple-500 to-pink-600' :
                      'from-orange-500 to-red-600'
                    } text-white`}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm text-gray-900 dark:text-white">
                        {item.title}
                      </div>
                      {item.description && (
                        <div className="text-xs text-gray-500">
                          {item.description}
                        </div>
                      )}
                    </div>
                    {item.action && (
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-gray-400 dark:text-gray-500">
                          {item.action}
                        </span>
                        <ArrowRight className="w-3 h-3 text-gray-400" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ))}

          {query && !hasResults && (
            <div className="px-6 py-12 text-center">
              <Search className="w-12 h-12 mx-auto mb-3 text-gray-400 dark:text-gray-600" />
              <div className="text-base font-medium mb-1 text-gray-600 dark:text-gray-400">
                No results found
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-600">
                Try searching for something else
              </div>
            </div>
          )}

          {!query && (
            <div className="px-5 py-3 border-t border-gray-200/10">
              <div className="text-xs font-semibold mb-3 uppercase text-gray-400 dark:text-gray-500">
                QUICK ACTIONS
              </div>
              <div className="grid grid-cols-3 gap-2">
                {quickActions.map((action) => (
                  <div
                    key={action.id}
                    className="flex flex-col items-center gap-2 p-3 rounded-lg cursor-pointer transition-all bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    <div className="p-2 rounded-lg bg-white dark:bg-gray-700">
                      {action.icon}
                    </div>
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                      {action.title}
                    </span>
                    <kbd className="text-[10px] px-1.5 py-0.5 rounded font-mono bg-gray-200 dark:bg-gray-900 text-gray-500">
                      {action.shortcut}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-2.5 border-t border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded font-mono bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-500">↑↓</kbd>
              <span className="text-gray-500 dark:text-gray-600">Navigate</span>
            </div>
            <div className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded font-mono bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-500">⏎</kbd>
              <span className="text-gray-500 dark:text-gray-600">Open</span>
            </div>
            <div className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded font-mono bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-500">esc</kbd>
              <span className="text-gray-500 dark:text-gray-600">Close</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <Command className="w-3 h-3 text-gray-500" />
            <span className="text-gray-500 dark:text-gray-600">Spotlight</span>
          </div>
        </div>
      </div>
    </div>
  )
}