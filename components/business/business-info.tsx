"use client"

import { Clock, MapPin, Star, BadgeCheck, Wallet, Phone, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface BusinessInfoProps {
  isDesktop?: boolean
}

export function BusinessInfo({ isDesktop = false }: BusinessInfoProps) {
  if (isDesktop) {
    return (
      <div className="bg-card rounded-2xl border border-border/50 shadow-sm p-5">
        {/* Header with logo and name */}
        <div className="flex items-start gap-4 mb-4 pb-4 border-b border-border/50">
          <div className="w-16 h-16 rounded-xl bg-card shadow-md border border-border overflow-hidden shrink-0">
            <img src="/contas-logo-modern-typography.jpg" alt="CONTA'S Logo" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-foreground">CONTA'S</h1>
              <BadgeCheck className="w-5 h-5 text-primary fill-primary/20" />
            </div>
            <p className="text-muted-foreground text-sm mb-2">SportBar & Restaurant</p>
            <div className="flex items-center gap-3">
              <Badge className="bg-success/10 text-success hover:bg-success/20 border-0 font-medium text-xs px-2">
                <span className="w-1.5 h-1.5 bg-success rounded-full mr-1.5 animate-pulse" />
                Abierto ahora
              </Badge>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-primary fill-primary" />
                <span className="font-semibold text-foreground">4.5</span>
                <span className="text-muted-foreground text-sm">(1,200 reseñas)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Info */}
        <div className="space-y-3 mb-5">
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center">
              <Clock className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Servicio 24 horas</p>
              <p className="text-xs text-muted-foreground">Abierto todos los días</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Taino #3</p>
              <p className="text-xs text-muted-foreground">% Bitiri y Carretera de Matanzas, La Habana</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center">
              <Wallet className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Métodos de pago</p>
              <p className="text-xs text-muted-foreground">CUP · USD · MLC</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center">
              <Phone className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">+53 5 123 4567</p>
              <p className="text-xs text-muted-foreground">Llamar ahora</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <Button className="w-full h-11 rounded-xl font-semibold shadow-sm">Reservar Mesa</Button>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 h-10 rounded-xl font-medium border-2 bg-transparent">
              Suscribirse
            </Button>
            <Button variant="outline" size="icon" className="h-10 w-10 rounded-xl border-2 bg-transparent">
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="px-3 py-4">
      <div className="flex gap-3 mb-3">
        {/* Logo - moved to left side */}
        <div className="shrink-0">
          <div className="w-16 h-16 rounded-xl bg-card shadow-md border border-border overflow-hidden">
            <img src="/contas-logo-modern-typography.jpg" alt="CONTA'S Logo" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Business info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h1 className="text-lg font-bold text-foreground tracking-tight truncate">CONTA'S</h1>
            <BadgeCheck className="w-4 h-4 text-primary fill-primary/20 shrink-0" />
            <Badge className="bg-success/10 text-success hover:bg-success/20 border-0 font-medium text-[10px] px-1.5 py-0 ml-auto">
              <span className="w-1.5 h-1.5 bg-success rounded-full mr-1 animate-pulse" />
              Abierto
            </Badge>
          </div>

          <p className="text-muted-foreground text-xs mb-1.5">SportBar & Restaurant</p>

          <div className="flex items-center gap-1.5 flex-wrap text-xs">
            <div className="flex items-center gap-0.5">
              <Star className="w-3 h-3 text-primary fill-primary" />
              <span className="font-semibold text-foreground">4.5</span>
              <span className="text-muted-foreground">(1.2k)</span>
            </div>
            <span className="text-muted-foreground/40">•</span>
            <div className="flex items-center gap-0.5 text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span>24h</span>
            </div>
            <span className="text-muted-foreground/40">•</span>
            <div className="flex items-center gap-0.5 text-muted-foreground">
              <Wallet className="w-3 h-3" />
              <span>CUP · USD · MLC</span>
            </div>
          </div>
        </div>
      </div>

      {/* Address - more compact */}
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3 bg-muted/30 px-2.5 py-1.5 rounded-lg">
        <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
        <p className="truncate">Taino #3 % Bitiri y Carretera de Matanzas, La Habana</p>
      </div>

      {/* Buttons - smaller */}
      <div className="flex gap-2">
        <Button className="flex-1 h-9 rounded-xl font-semibold text-sm shadow-sm">Suscribirse</Button>
        <Button variant="outline" className="flex-1 h-9 rounded-xl font-semibold text-sm border-2 bg-transparent">
          Reservar
        </Button>
      </div>
    </div>
  )
}
