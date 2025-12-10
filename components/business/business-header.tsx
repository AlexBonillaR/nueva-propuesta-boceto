"use client"

import { useState } from "react"
import { ChevronLeft, MoreHorizontal, Share2, Heart, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { QuickMenu } from "./quick-menu"

interface BusinessHeaderProps {
  isDesktop?: boolean
}

export function BusinessHeader({ isDesktop = false }: BusinessHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  if (isDesktop) {
    return (
      <div className="relative rounded-2xl overflow-hidden">
        {/* Cover Image - larger for desktop */}
        <div className="relative h-72 overflow-hidden rounded-2xl">
          <img
            src="/modern-sports-bar-interior-with-neon-lights-and-sc.jpg"
            alt="CONTA'S Sports Bar"
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />

          {/* Navigation */}
          <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-md hover:bg-card shadow-sm"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </Button>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-md hover:bg-card shadow-sm"
              >
                <Heart className="w-4 h-4 text-foreground" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-md hover:bg-card shadow-sm"
              >
                <Share2 className="w-4 h-4 text-foreground" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-md hover:bg-card shadow-sm"
                onClick={() => setIsMenuOpen(true)}
              >
                <MoreHorizontal className="w-5 h-5 text-foreground" />
              </Button>
            </div>
          </div>

          {/* Bottom info overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-end justify-between">
              <div>
                <div className="flex items-center gap-2 text-card/80 text-sm mb-1">
                  <MapPin className="w-4 h-4" />
                  <span>Taino #3 % Bitiri y Carretera de Matanzas, La Habana</span>
                </div>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-card/90 backdrop-blur-sm rounded-full text-xs font-medium text-foreground">
                  SportBar
                </span>
                <span className="px-3 py-1 bg-card/90 backdrop-blur-sm rounded-full text-xs font-medium text-foreground">
                  Restaurant
                </span>
              </div>
            </div>
          </div>
        </div>

        <QuickMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Cover Image - reduced height, removed logo from here */}
      <div className="relative h-44 overflow-hidden">
        <img
          src="/modern-sports-bar-interior-with-neon-lights-and-sc.jpg"
          alt="CONTA'S Sports Bar"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

        {/* Navigation */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="icon"
            className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-md hover:bg-card shadow-sm"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </Button>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-md hover:bg-card shadow-sm"
            >
              <Share2 className="w-4 h-4 text-foreground" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-md hover:bg-card shadow-sm"
              onClick={() => setIsMenuOpen(true)}
            >
              <MoreHorizontal className="w-5 h-5 text-foreground" />
            </Button>
          </div>
        </div>
      </div>

      <QuickMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  )
}
