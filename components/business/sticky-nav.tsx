"use client"

import { useEffect, useState } from "react"
import { Clock, ChevronLeft, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const categories = [
  { id: "entrantes", label: "Entrantes" },
  { id: "principales", label: "Principales" },
  { id: "bebidas", label: "Bebidas" },
  { id: "postres", label: "Postres" },
  { id: "servicios", label: "Servicios" },
]

interface StickyNavProps {
  activeCategory: string
  onCategoryChange: (category: string) => void
}

export function StickyNav({ activeCategory, onCategoryChange }: StickyNavProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsVisible(scrollY > 280)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50 transition-all duration-300 max-w-md mx-auto",
        isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0",
      )}
    >
      {/* Top row: Back button, business name, hours, more */}
      <div className="flex items-center justify-between px-3 py-2">
        <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full">
          <ChevronLeft className="w-5 h-5" />
        </Button>

        <div className="flex items-center gap-2">
          <span className="font-bold text-foreground">CONTA'S</span>
          <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted/50 px-2 py-0.5 rounded-full">
            <Clock className="w-3 h-3" />
            <span>24h</span>
          </div>
        </div>

        <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full">
          <MoreHorizontal className="w-5 h-5" />
        </Button>
      </div>

      {/* Category tabs */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-1 px-3 pb-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-full whitespace-nowrap transition-all",
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted",
              )}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
