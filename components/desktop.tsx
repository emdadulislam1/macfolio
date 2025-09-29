"use client"
import { Computer, Flashlight, Pencil, Phone, Text, User } from "lucide-react"
import { DesktopIcon } from "./desktop-icon"
import { useTheme } from "@/hooks/use-theme"

interface DesktopProps {
  onOpenWindow: (type: string, title: string) => void
}

export function Desktop({ onOpenWindow }: DesktopProps) {
  const { theme } = useTheme()
  const desktopItems = [
    { 
      id: "about", 
      title: "About Me", 
      icon: <Computer/>, 
      type: "about",
      gradient: "from-blue-500 to-cyan-500"
    },
    { 
      id: "services", 
      title: "Services", 
      icon: <Flashlight/>, 
      type: "services",
      gradient: "from-purple-500 to-pink-500"
    },
    { 
      id: "portfolio", 
      title: "Portfolio", 
      icon: <User/>, 
      type: "portfolio",
      gradient: "from-orange-500 to-red-500"
    },
    { 
      id: "contact", 
      title: "Contact", 
      icon: <Phone/>, 
      type: "contact",
      gradient: "from-green-500 to-emerald-500"
    },
    { 
      id: "resume", 
      title: "Resume", 
      icon: <Text/>, 
      type: "resume",
      gradient: "from-indigo-500 to-blue-500"
    },
    { 
      id: "blog", 
      title: "Blog", 
      icon: <Pencil/>, 
      type: "blog",
      gradient: "from-yellow-500 to-orange-500"
    },
  ]

  return (
    <div className="absolute inset-0 pt-16 p-6 hidden md:block">
      {/* Desktop icons arranged in a grid on the right side */}
      <div className="absolute top-20 right-6 grid grid-cols-1 gap-4 w-fit">
        {desktopItems.map((item, index) => (
          <DesktopIcon
            key={item.id}
            title={item.title}
            icon={item.icon}
            gradient={item.gradient}
            onClick={() => onOpenWindow(item.type, item.title)}
            delay={index * 0.1}
          />
        ))}
      </div>
    </div>
  )
}
