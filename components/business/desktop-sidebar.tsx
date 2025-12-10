"use client"

import { Utensils, Wine, Cake, Gamepad2, CalendarDays, Star, Info, ChevronRight, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

const menuCategories = [
  { id: "entrantes", label: "Entrantes", icon: Utensils, count: 5 },
  { id: "principales", label: "Platos Principales", icon: Utensils, count: 2 },
  { id: "bebidas", label: "Bebidas", icon: Wine, count: 1 },
  { id: "postres", label: "Postres", icon: Cake, count: 1 },
]

const quickLinks = [
  { id: "destacados", label: "Destacados", icon: Sparkles },
  { id: "eventos", label: "Eventos", icon: CalendarDays },
  { id: "servicios", label: "Servicios", icon: Gamepad2 },
  { id: "resenas", label: "Reseñas", icon: Star },
  { id: "info", label: "Información", icon: Info },
]

interface DesktopSidebarProps {
  activeCategory: string
  onCategoryChange: (category: string) => void
  onQuickLinkClick: (linkId: string) => void
  activeQuickLink?: string
}

export function DesktopSidebar({
  activeCategory,
  onCategoryChange,
  onQuickLinkClick,
  activeQuickLink,
}: DesktopSidebarProps) {
  return (
    <aside className="fixed left-0 top-16 w-72 h-[calc(100vh-4rem)] bg-background border-r border-border/50 overflow-y-auto">
      <div className="p-6">
        {/* Business Quick Info */}
        <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border/50">
          <div className="w-12 h-12 rounded-xl bg-card shadow-sm border border-border overflow-hidden">
            <img src="/contas-logo-modern-typography.jpg" alt="CONTA'S Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="font-bold text-foreground">CONTA'S</h2>
            <p className="text-xs text-muted-foreground">SportBar & Restaurant</p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Acceso Rápido</h3>
          <nav className="space-y-1">
            {quickLinks.map((link) => {
              const Icon = link.icon
              const isActive = activeQuickLink === link.id
              return (
                <button
                  key={link.id}
                  onClick={() => onQuickLinkClick(link.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors group",
                    isActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="flex-1 text-left">{link.label}</span>
                  <ChevronRight
                    className={cn(
                      "w-4 h-4 transition-opacity",
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                    )}
                  />
                </button>
              )
            })}
          </nav>
        </div>

        {/* Menu Categories */}
        <div>
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Catálogo</h3>
          <nav className="space-y-1">
            {menuCategories.map((category) => {
              const Icon = category.icon
              const isActive = activeCategory === category.id
              return (
                <button
                  key={category.id}
                  onClick={() => onCategoryChange(category.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all",
                    isActive
                      ? "bg-primary text-primary-foreground font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="flex-1 text-left">{category.label}</span>
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full",
                      isActive ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {category.count}
                  </span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Promo Card */}
        <div className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <span className="text-xs font-semibold text-primary">Oferta Especial</span>
          </div>
          <p className="text-sm text-foreground font-medium mb-1">20% de descuento</p>
          <p className="text-xs text-muted-foreground mb-3">En entrantes seleccionados este fin de semana</p>
          <button className="w-full py-2 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:bg-primary/90 transition-colors">
            Ver ofertas
          </button>
        </div>
      </div>
    </aside>
  )
}
