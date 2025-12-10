"use client"

import { useState } from "react"
import { Calendar, Clock, Users, Gamepad2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ServiceDetail } from "./service-detail"

const services = [
  {
    id: 1,
    name: "Reserva de Billar",
    description: "Mesa de billar profesional con iluminación premium",
    price: 500,
    duration: "1 hora",
    capacity: "2-4 personas",
    image: "/billiard-pool-table.jpg",
    available: true,
    rating: 4.5,
    reviews: 120,
    category: "business" as const,
  },
  {
    id: 2,
    name: "Karaoke Privado",
    description: "Sala privada con sistema de sonido profesional",
    price: 1500,
    duration: "2 horas min.",
    capacity: "6-12 personas",
    image: "/karaoke-room-microphone.jpg",
    available: true,
    rating: 4.8,
    reviews: 89,
    category: "business" as const,
  },
  {
    id: 3,
    name: "Reserva de Mesa VIP",
    description: "Zona exclusiva con servicio personalizado",
    price: 2000,
    duration: "Toda la noche",
    capacity: "4-8 personas",
    image: "/vip-lounge-table.jpg",
    available: false,
    rating: 4.9,
    reviews: 203,
    category: "business" as const,
  },
]

interface ServicesSectionProps {
  isDesktop?: boolean
}

export function ServicesSection({ isDesktop = false }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<(typeof services)[0] | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  const handleServiceClick = (service: (typeof services)[0]) => {
    setSelectedService(service)
    setIsDetailOpen(true)
  }

  if (isDesktop) {
    return (
      <>
        <section className="bg-card rounded-2xl border border-border/50 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Gamepad2 className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h2 className="text-base font-bold text-foreground">Servicios</h2>
              <p className="text-xs text-muted-foreground">Reserva tu experiencia</p>
            </div>
          </div>

          <div className="space-y-3">
            {services.map((service) => (
              <div
                key={service.id}
                onClick={() => handleServiceClick(service)}
                className="flex gap-3 p-3 bg-muted/30 rounded-xl border border-border/30 cursor-pointer hover:bg-muted/50 transition-colors"
              >
                {/* Service image */}
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-muted">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Service info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-sm text-foreground truncate">{service.name}</h3>
                    {!service.available && (
                      <Badge variant="secondary" className="text-[10px] px-1.5 py-0 shrink-0">
                        No disponible
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground mb-2">
                    <div className="flex items-center gap-0.5">
                      <Clock className="w-3 h-3" />
                      <span>{service.duration}</span>
                    </div>
                    <span className="text-muted-foreground/40">•</span>
                    <div className="flex items-center gap-0.5">
                      <Users className="w-3 h-3" />
                      <span>{service.capacity}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-primary">{service.price} CUP</span>
                    <Button
                      size="sm"
                      disabled={!service.available}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleServiceClick(service)
                      }}
                      className="h-7 px-3 text-xs rounded-lg font-medium gap-1"
                    >
                      <Calendar className="w-3 h-3" />
                      Reservar
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <ServiceDetail
          isOpen={isDetailOpen}
          onClose={() => setIsDetailOpen(false)}
          service={selectedService}
          isDesktop={true}
        />
      </>
    )
  }

  return (
    <>
      <section className="px-3 py-4" id="servicios">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-foreground">Servicios y Reservas</h2>
          <button className="text-xs text-primary font-medium">Ver todos</button>
        </div>

        <div className="space-y-2.5">
          {services.map((service) => (
            <div
              key={service.id}
              onClick={() => handleServiceClick(service)}
              className="flex gap-3 p-3 bg-card rounded-xl border border-border/50 shadow-sm cursor-pointer active:scale-[0.98] transition-transform"
            >
              {/* Service image */}
              <div className="shrink-0">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Service info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-semibold text-sm text-foreground truncate">{service.name}</h3>
                  {!service.available && (
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0 shrink-0">
                      No disponible
                    </Badge>
                  )}
                </div>

                <p className="text-xs text-muted-foreground line-clamp-1 mb-1.5">{service.description}</p>

                <div className="flex items-center gap-2 text-[10px] text-muted-foreground mb-2">
                  <div className="flex items-center gap-0.5">
                    <Clock className="w-3 h-3" />
                    <span>{service.duration}</span>
                  </div>
                  <span className="text-muted-foreground/40">•</span>
                  <div className="flex items-center gap-0.5">
                    <Users className="w-3 h-3" />
                    <span>{service.capacity}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-primary">{service.price} CUP</span>
                  <Button
                    size="sm"
                    disabled={!service.available}
                    onClick={(e) => {
                      e.stopPropagation()
                      handleServiceClick(service)
                    }}
                    className="h-7 px-3 text-xs rounded-lg font-medium gap-1"
                  >
                    <Calendar className="w-3 h-3" />
                    Reservar
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ServiceDetail
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        service={selectedService}
        isDesktop={false}
      />
    </>
  )
}
