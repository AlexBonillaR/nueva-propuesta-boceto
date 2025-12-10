"use client"

import { Home, Search, ShoppingBag, Heart, User } from "lucide-react"
import { useState } from "react"

const navItems = [
  { id: "home", icon: Home, label: "Inicio" },
  { id: "search", icon: Search, label: "Buscar" },
  { id: "cart", icon: ShoppingBag, label: "Pedidos" },
  { id: "favorites", icon: Heart, label: "Favoritos" },
  { id: "profile", icon: User, label: "Perfil" },
]

export function BottomNav() {
  const [active, setActive] = useState("home")

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-xl border-t border-border/50">
      <div className="max-w-md mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = active === item.id

            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all duration-200 ${
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <div className={`relative ${isActive ? "scale-110" : ""} transition-transform duration-200`}>
                  <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5px]" : ""}`} />
                  {item.id === "cart" && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                      2
                    </span>
                  )}
                </div>
                <span className={`text-[10px] font-medium ${isActive ? "font-semibold" : ""}`}>{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
      {/* Safe area for iOS */}
      <div className="h-safe-area-inset-bottom bg-card/80" />
    </div>
  )
}
