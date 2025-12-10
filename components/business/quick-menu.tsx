"use client"

import { useState } from "react"
import {
  X,
  ShoppingBag,
  Info,
  Calendar,
  Star,
  ChevronLeft,
  Clock,
  MapPin,
  Users,
  Phone,
  Globe,
  CreditCard,
  Wifi,
  Car,
  Music,
  ThumbsUp,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface QuickMenuProps {
  isOpen: boolean
  onClose: () => void
}

type ActiveView = "menu" | "events" | "info" | "reviews"

const menuItems = [
  { id: "catalog", label: "Catálogo", icon: ShoppingBag, section: "#catalog" },
  { id: "info", label: "Información", icon: Info, section: "#info" },
  { id: "events", label: "Eventos", icon: Calendar, section: "#events" },
  { id: "reviews", label: "Reseñas", icon: Star, section: "#reviews" },
]

const events = [
  {
    id: 1,
    title: "La Pool Party del Verano",
    date: "Sábado, 15 de Julio",
    time: "9:00 PM - 3:00 AM",
    location: "Área de Piscina",
    capacity: "150 personas",
    price: "500 CUP",
    image: "/pool-party-summer-event-neon-lights.jpg",
    description: "¡Prepárate para la fiesta más refrescante y vibrante del verano!",
  },
  {
    id: 2,
    title: "Noche de Karaoke",
    date: "Viernes, 21 de Julio",
    time: "8:00 PM - 1:00 AM",
    location: "Salón Principal",
    capacity: "80 personas",
    price: "Gratis",
    image: "/karaoke-night-party-microphone-stage.jpg",
    description: "Demuestra tu talento en nuestra noche de karaoke con premios.",
  },
  {
    id: 3,
    title: "Torneo de Billar",
    date: "Domingo, 23 de Julio",
    time: "4:00 PM - 10:00 PM",
    location: "Zona de Billar",
    capacity: "32 participantes",
    price: "200 CUP",
    image: "/billiard-tournament-competition-pool-table.jpg",
    description: "Compite en nuestro torneo mensual con premios en efectivo.",
  },
]

const businessInfo = {
  phone: "+53 5555 1234",
  website: "www.contasbar.cu",
  address: "Taino #3 % Bitiri y Carretera de Siboney, Santiago de Cuba",
  hours: [
    { day: "Lunes - Jueves", time: "12:00 PM - 12:00 AM" },
    { day: "Viernes - Sábado", time: "12:00 PM - 3:00 AM" },
    { day: "Domingo", time: "2:00 PM - 12:00 AM" },
  ],
  currencies: ["CUP", "USD", "MLC"],
  amenities: [
    { icon: Wifi, label: "WiFi Gratis" },
    { icon: Car, label: "Parqueo" },
    { icon: Music, label: "Música en Vivo" },
    { icon: CreditCard, label: "Pagos Electrónicos" },
  ],
  description:
    "Conta's SportBar es el lugar perfecto para disfrutar de buena comida, bebidas y deportes en vivo. Con un ambiente vibrante y acogedor, ofrecemos una experiencia única para todos nuestros visitantes.",
}

const reviews = [
  {
    id: 1,
    author: "María González",
    avatar: "/woman-profile.png",
    rating: 5,
    date: "Hace 2 días",
    comment:
      "Excelente lugar! La comida estaba deliciosa y el servicio fue muy rápido. El ambiente es perfecto para ver los partidos.",
    helpful: 12,
  },
  {
    id: 2,
    author: "Carlos Pérez",
    avatar: "/man-profile.png",
    rating: 4,
    date: "Hace 1 semana",
    comment:
      "Muy buen ambiente y las croquetas de jamón son las mejores que he probado. Solo le doy 4 estrellas porque a veces hay que esperar mucho.",
    helpful: 8,
  },
  {
    id: 3,
    author: "Laura Martínez",
    avatar: "/young-woman-profile.png",
    rating: 5,
    date: "Hace 2 semanas",
    comment: "La pool party fue increíble! Definitivamente volveré. El personal muy amable y atento.",
    helpful: 24,
  },
  {
    id: 4,
    author: "Roberto Silva",
    avatar: "/middle-aged-man-profile.png",
    rating: 4,
    date: "Hace 3 semanas",
    comment: "Buena variedad de platos y precios accesibles. El billar está en muy buen estado.",
    helpful: 5,
  },
]

const ratingStats = {
  average: 4.5,
  total: 200,
  breakdown: [
    { stars: 5, percentage: 65 },
    { stars: 4, percentage: 22 },
    { stars: 3, percentage: 8 },
    { stars: 2, percentage: 3 },
    { stars: 1, percentage: 2 },
  ],
}

export function QuickMenu({ isOpen, onClose }: QuickMenuProps) {
  const [activeView, setActiveView] = useState<ActiveView>("menu")

  const handleMenuClick = (itemId: string, section: string) => {
    if (itemId === "events") {
      setActiveView("events")
    } else if (itemId === "info") {
      setActiveView("info")
    } else if (itemId === "reviews") {
      setActiveView("reviews")
    } else {
      const element = document.querySelector(section)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
      onClose()
    }
  }

  const handleClose = () => {
    setActiveView("menu")
    onClose()
  }

  const handleBack = () => {
    setActiveView("menu")
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={cn("w-3.5 h-3.5", i < rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted")}
      />
    ))
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-foreground/60 backdrop-blur-sm z-40 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
        onClick={handleClose}
      />

      {/* Menu Panel */}
      <div
        className={cn(
          "fixed bottom-0 left-0 right-0 z-50 bg-card rounded-t-3xl shadow-2xl transition-transform duration-300 ease-out",
          "max-h-[70vh] overflow-hidden",
          isOpen ? "translate-y-0" : "translate-y-full",
        )}
      >
        {/* Handle bar */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-10 h-1 bg-muted-foreground/30 rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 pb-4 border-b border-border">
          {activeView !== "menu" ? (
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Volver</span>
            </button>
          ) : (
            <h3 className="text-lg font-semibold text-foreground">Menú Rápido</h3>
          )}
          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full hover:bg-muted" onClick={handleClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(70vh-80px)]">
          {activeView === "menu" && (
            /* Main Menu */
            <div className="p-5 grid grid-cols-2 gap-3">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleMenuClick(item.id, item.section)}
                  className="flex flex-col items-center gap-3 p-5 bg-muted/50 hover:bg-muted rounded-2xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{item.label}</span>
                </button>
              ))}
            </div>
          )}

          {activeView === "events" && (
            /* Events View */
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-primary" />
                <h4 className="text-base font-semibold text-foreground">Próximos Eventos</h4>
              </div>

              {events.map((event) => (
                <div key={event.id} className="bg-muted/50 rounded-2xl overflow-hidden border border-border/50">
                  {/* Event Image */}
                  <div className="relative h-28 overflow-hidden">
                    <img
                      src={event.image || "/placeholder.svg"}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                    <div className="absolute bottom-2 left-3 right-3">
                      <h5 className="text-white font-semibold text-sm line-clamp-1">{event.title}</h5>
                    </div>
                    {event.price !== "Gratis" && (
                      <div className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded-full">
                        {event.price}
                      </div>
                    )}
                    {event.price === "Gratis" && (
                      <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                        Gratis
                      </div>
                    )}
                  </div>

                  {/* Event Details */}
                  <div className="p-3 space-y-3">
                    <p className="text-xs text-muted-foreground line-clamp-2">{event.description}</p>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{event.capacity}</span>
                      </div>
                    </div>

                    <Button className="w-full h-9 text-sm font-medium rounded-xl" size="sm">
                      Reservar Entrada
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeView === "info" && (
            <div className="p-5 space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <Info className="w-5 h-5 text-primary" />
                <h4 className="text-base font-semibold text-foreground">Información del Negocio</h4>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed">{businessInfo.description}</p>

              {/* Contact Info */}
              <div className="space-y-3">
                <h5 className="text-sm font-semibold text-foreground">Contacto</h5>
                <div className="space-y-2">
                  <a
                    href={`tel:${businessInfo.phone}`}
                    className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl hover:bg-muted transition-colors"
                  >
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                      <Phone className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">{businessInfo.phone}</span>
                  </a>
                  <a
                    href={`https://${businessInfo.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl hover:bg-muted transition-colors"
                  >
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                      <Globe className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">{businessInfo.website}</span>
                  </a>
                  <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-xl">
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">{businessInfo.address}</span>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="space-y-3">
                <h5 className="text-sm font-semibold text-foreground">Horario de Atención</h5>
                <div className="bg-muted/50 rounded-xl p-3 space-y-2">
                  {businessInfo.hours.map((schedule, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{schedule.day}</span>
                      <span className="text-foreground font-medium">{schedule.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Currencies */}
              <div className="space-y-3">
                <h5 className="text-sm font-semibold text-foreground">Monedas Aceptadas</h5>
                <div className="flex gap-2">
                  {businessInfo.currencies.map((currency) => (
                    <span
                      key={currency}
                      className="px-3 py-1.5 bg-primary/10 text-primary text-xs font-semibold rounded-full"
                    >
                      {currency}
                    </span>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div className="space-y-3">
                <h5 className="text-sm font-semibold text-foreground">Servicios</h5>
                <div className="grid grid-cols-2 gap-2">
                  {businessInfo.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-2 p-3 bg-muted/50 rounded-xl">
                      <amenity.icon className="w-4 h-4 text-primary" />
                      <span className="text-xs text-foreground">{amenity.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeView === "reviews" && (
            <div className="p-5 space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5 text-primary" />
                <h4 className="text-base font-semibold text-foreground">Reseñas</h4>
              </div>

              {/* Rating Summary */}
              <div className="bg-muted/50 rounded-2xl p-4">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-foreground">{ratingStats.average}</div>
                    <div className="flex items-center justify-center gap-0.5 mt-1">
                      {renderStars(Math.round(ratingStats.average))}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">{ratingStats.total} reseñas</div>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {ratingStats.breakdown.map((item) => (
                      <div key={item.stars} className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground w-3">{item.stars}</span>
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-amber-400 rounded-full" style={{ width: `${item.percentage}%` }} />
                        </div>
                        <span className="text-xs text-muted-foreground w-8">{item.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Write Review Button */}
              <Button className="w-full h-10 rounded-xl font-medium">Escribir una Reseña</Button>

              {/* Reviews List */}
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-muted/50 rounded-2xl p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <img
                        src={review.avatar || "/placeholder.svg"}
                        alt={review.author}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h6 className="text-sm font-semibold text-foreground truncate">{review.author}</h6>
                          <span className="text-xs text-muted-foreground">{review.date}</span>
                        </div>
                        <div className="flex items-center gap-0.5 mt-0.5">{renderStars(review.rating)}</div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{review.comment}</p>
                    <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>Útil ({review.helpful})</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Safe area padding for mobile */}
        <div className="h-6 bg-card" />
      </div>
    </>
  )
}
