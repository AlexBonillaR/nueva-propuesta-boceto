"use client"

import { Calendar, ChevronRight, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const events = [
  {
    id: 1,
    title: "La Pool Party",
    subtitle: "Fiesta más refrescante del verano",
    date: "15 Dic",
    time: "4:00 PM",
    image: "/pool-party-summer-event-colorful.jpg",
  },
  {
    id: 2,
    title: "Noche de Jazz",
    subtitle: "Los mejores artistas locales",
    date: "20 Dic",
    time: "9:00 PM",
    image: "/jazz-night-music-event-elegant.jpg",
  },
  {
    id: 3,
    title: "Torneo de Billar",
    subtitle: "Compite por grandes premios",
    date: "22 Dic",
    time: "6:00 PM",
    image: "/billiard-tournament-competition-pool-table.jpg",
  },
]

interface EventsSectionProps {
  isDesktop?: boolean
}

export function EventsSection({ isDesktop = false }: EventsSectionProps) {
  if (isDesktop) {
    return (
      <div className="bg-card rounded-2xl border border-border/50 shadow-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Próximos Eventos</h2>
              <p className="text-xs text-muted-foreground">No te pierdas ninguno</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 font-medium text-sm">
            Ver todos
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {events.map((event) => (
            <div key={event.id} className="relative rounded-xl overflow-hidden group cursor-pointer">
              <img
                src={event.image || "/placeholder.svg"}
                alt={event.title}
                className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />

              {/* Date Badge */}
              <Badge className="absolute top-3 left-3 bg-card/90 text-foreground hover:bg-card border-0 font-semibold text-xs backdrop-blur-sm">
                {event.date}
              </Badge>

              {/* Event Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-bold text-card text-base mb-0.5">{event.title}</h3>
                <p className="text-card/80 text-xs mb-2">{event.subtitle}</p>
                <div className="flex items-center gap-2 text-card/70 text-xs">
                  <Clock className="w-3 h-3" />
                  <span>{event.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="px-5 pb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Eventos</h2>
        </div>
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 font-medium text-sm px-0">
          Ver todos
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      <div className="flex gap-3 overflow-x-auto hide-scrollbar -mx-5 px-5 pb-2">
        {events.map((event) => (
          <div key={event.id} className="relative shrink-0 w-64 rounded-2xl overflow-hidden group cursor-pointer">
            <img
              src={event.image || "/placeholder.svg"}
              alt={event.title}
              className="w-full h-36 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />

            {/* Date Badge */}
            <Badge className="absolute top-3 left-3 bg-card/90 text-foreground hover:bg-card border-0 font-semibold text-xs backdrop-blur-sm">
              {event.date}
            </Badge>

            {/* Event Info */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="font-bold text-card text-base mb-0.5">{event.title}</h3>
              <p className="text-card/80 text-xs">{event.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
