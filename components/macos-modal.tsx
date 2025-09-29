"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { X, Minus, Square } from "lucide-react"

interface MacOSModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
}

export function MacOSModal({ isOpen, onClose, title }: MacOSModalProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
      setIsAnimating(true)
    } else {
      document.body.style.overflow = "unset"
      setIsAnimating(false)
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  if (!isOpen) return null

  const getContent = () => {
    switch (title) {
      case "Home":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-balance">Welcome Home</h2>
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                This is the home section with your main content and navigation. Explore our platform's powerful features
                and capabilities.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-4 glass rounded-lg">
                  <h3 className="font-semibold mb-2">Quick Start</h3>
                  <p className="text-sm text-muted-foreground">Get up and running in minutes</p>
                </div>
                <div className="p-4 glass rounded-lg">
                  <h3 className="font-semibold mb-2">Documentation</h3>
                  <p className="text-sm text-muted-foreground">Comprehensive guides and tutorials</p>
                </div>
              </div>
            </div>
          </div>
        )
      case "About":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-balance">About Our Platform</h2>
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Learn more about our company, mission, and the team behind our innovative platform. We're dedicated to
                building the future of web development.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Founded in 2024</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Trusted by thousands of developers</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Global team of experts</span>
                </div>
              </div>
            </div>
          </div>
        )
      case "Services":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-balance">Our Services</h2>
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Discover the comprehensive suite of services we offer to help you build and scale your applications with
                confidence.
              </p>
              <div className="grid gap-4">
                <div className="p-4 glass rounded-lg border border-border">
                  <h3 className="font-semibold mb-2">Web Development</h3>
                  <p className="text-sm text-muted-foreground">Full-stack solutions for modern web applications</p>
                </div>
                <div className="p-4 glass rounded-lg border border-border">
                  <h3 className="font-semibold mb-2">Cloud Infrastructure</h3>
                  <p className="text-sm text-muted-foreground">Scalable and secure cloud deployment solutions</p>
                </div>
                <div className="p-4 glass rounded-lg border border-border">
                  <h3 className="font-semibold mb-2">Developer Tools</h3>
                  <p className="text-sm text-muted-foreground">Advanced tooling for enhanced productivity</p>
                </div>
              </div>
            </div>
          </div>
        )
      case "Contact":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-balance">Get In Touch</h2>
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Get in touch with our team for support, partnerships, or any questions you might have. We're here to
                help you succeed.
              </p>
              <div className="space-y-4">
                <div className="p-4 glass rounded-lg">
                  <h3 className="font-semibold mb-2">Email Support</h3>
                  <p className="text-sm text-muted-foreground">support@platform.com</p>
                </div>
                <div className="p-4 glass rounded-lg">
                  <h3 className="font-semibold mb-2">Sales Inquiries</h3>
                  <p className="text-sm text-muted-foreground">sales@platform.com</p>
                </div>
                <div className="p-4 glass rounded-lg">
                  <h3 className="font-semibold mb-2">Partnership</h3>
                  <p className="text-sm text-muted-foreground">partners@platform.com</p>
                </div>
              </div>
            </div>
          </div>
        )
      default:
        return <div>Content not found</div>
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-md transition-all duration-300 ${
          isAnimating ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <div
        className={`relative w-full max-w-3xl glass rounded-2xl shadow-2xl border border-border/50 transition-all duration-300 ease-out ${
          isAnimating ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-4"
        }`}
        style={{
          background: "rgba(18, 18, 18, 0.8)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div className="flex items-center justify-between p-5 border-b border-border/50">
          <div className="flex items-center space-x-4">
            <div className="flex space-x-2">
              <Button
                size="sm"
                variant="ghost"
                className="w-3 h-3 p-0 rounded-full bg-red-500 hover:bg-red-600 transition-colors duration-150"
                onClick={onClose}
              >
                <X size={8} className="text-red-900" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="w-3 h-3 p-0 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors duration-150"
              >
                <Minus size={8} className="text-yellow-900" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="w-3 h-3 p-0 rounded-full bg-green-500 hover:bg-green-600 transition-colors duration-150"
              >
                <Square size={6} className="text-green-900" />
              </Button>
            </div>
            <h3 className="font-semibold text-foreground text-lg">{title}</h3>
          </div>
        </div>

        <div className="p-8 max-h-96 overflow-y-auto">{getContent()}</div>
      </div>
    </div>
  )
}
