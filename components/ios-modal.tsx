"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface IOSModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
}

export function IOSModal({ isOpen, onClose, title }: IOSModalProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
      // Delay animation to ensure smooth transition
      setTimeout(() => setIsAnimating(true), 10)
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
            <h2 className="text-2xl font-bold text-balance">Welcome Home</h2>
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                This is the home section with your main content and navigation. Explore our platform's powerful features
                and capabilities.
              </p>
              <div className="space-y-3">
                <div className="p-4 glass rounded-xl border border-border/50">
                  <h3 className="font-semibold mb-2">Quick Start</h3>
                  <p className="text-sm text-muted-foreground">Get up and running in minutes with our guided setup</p>
                </div>
                <div className="p-4 glass rounded-xl border border-border/50">
                  <h3 className="font-semibold mb-2">Documentation</h3>
                  <p className="text-sm text-muted-foreground">Comprehensive guides and tutorials for developers</p>
                </div>
              </div>
            </div>
          </div>
        )
      case "About":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-balance">About Our Platform</h2>
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Learn more about our company, mission, and the team behind our innovative platform. We're dedicated to
                building the future of web development.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 glass rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Founded in 2024</span>
                </div>
                <div className="flex items-center gap-3 p-3 glass rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Trusted by thousands of developers</span>
                </div>
                <div className="flex items-center gap-3 p-3 glass rounded-lg">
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
            <h2 className="text-2xl font-bold text-balance">Our Services</h2>
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Discover the comprehensive suite of services we offer to help you build and scale your applications with
                confidence.
              </p>
              <div className="space-y-3">
                <div className="p-4 glass rounded-xl border border-border/50">
                  <h3 className="font-semibold mb-2">Web Development</h3>
                  <p className="text-sm text-muted-foreground">Full-stack solutions for modern web applications</p>
                </div>
                <div className="p-4 glass rounded-xl border border-border/50">
                  <h3 className="font-semibold mb-2">Cloud Infrastructure</h3>
                  <p className="text-sm text-muted-foreground">Scalable and secure cloud deployment solutions</p>
                </div>
                <div className="p-4 glass rounded-xl border border-border/50">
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
            <h2 className="text-2xl font-bold text-balance">Get In Touch</h2>
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Get in touch with our team for support, partnerships, or any questions you might have. We're here to
                help you succeed.
              </p>
              <div className="space-y-3">
                <div className="p-4 glass rounded-xl border border-border/50">
                  <h3 className="font-semibold mb-2">Email Support</h3>
                  <p className="text-sm text-muted-foreground">support@platform.com</p>
                </div>
                <div className="p-4 glass rounded-xl border border-border/50">
                  <h3 className="font-semibold mb-2">Sales Inquiries</h3>
                  <p className="text-sm text-muted-foreground">sales@platform.com</p>
                </div>
                <div className="p-4 glass rounded-xl border border-border/50">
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
    <div className="fixed inset-0 z-50">
      {/* Backdrop with iOS-style blur */}
      <div
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-all duration-300 ease-out ${
          isAnimating ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Modal with iOS-style slide up animation */}
      <div
        className={`absolute inset-x-0 bottom-0 glass rounded-t-3xl transition-all duration-500 ease-out ${
          isAnimating ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
        }`}
        style={{
          background: "rgba(18, 18, 18, 0.95)",
          backdropFilter: "blur(20px)",
          maxHeight: "85vh",
        }}
      >
        {/* iOS-style handle */}
        <div className="flex justify-center pt-4 pb-2">
          <div
            className={`w-10 h-1 bg-muted-foreground/40 rounded-full transition-all duration-300 ${
              isAnimating ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          />
        </div>

        {/* Header with iOS-style styling */}
        <div className="flex items-center justify-between p-4 border-b border-border/30">
          <div className="w-8"></div> {/* Spacer for centering */}
          <h3 className="text-lg font-semibold text-foreground text-center">{title}</h3>
          <Button
            size="sm"
            variant="ghost"
            className="rounded-full w-8 h-8 p-0 hover:bg-accent/30 transition-all duration-200"
            onClick={onClose}
          >
            <X size={18} />
          </Button>
        </div>

        {/* Content with scroll */}
        <div className="p-6 pb-8 overflow-y-auto" style={{ maxHeight: "calc(85vh - 120px)" }}>
          {getContent()}
        </div>

        {/* iOS-style safe area */}
        <div className="h-6 bg-transparent" />
      </div>
    </div>
  )
}
