"use client"

import { useState } from "react"
import { ChevronLeft, Heart, Share2, Star, Calendar, Clock, Users, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface ServiceDetailProps {
  isOpen: boolean
  onClose: () => void
  service?: {
    id: number
    name: string
    price: number
    rating: number
    reviews: number
    image: string
    description?: string
    duration?: string
    capacity?: string
    category?: "personal" | "business" // personal: beauty/consulting, business: reservations
  }
  isDesktop?: boolean
}

const staffMembers = [
  {
    id: 1,
    name: "Elena González Reyna",
    role: "Estilista",
    image: "/images/woman-profile-xmjni.png",
  },
  {
    id: 2,
    name: "Melissa Sánchez Batista",
    role: "Maquillista",
    image: "/images/young-woman-profile-d6bbc.png",
  },
  {
    id: 3,
    name: "Carlos Martínez López",
    role: "Especialista",
    image: "/images/man-profile-4x0v4.png",
  },
]

const serviceReviews = [
  {
    id: 1,
    user: "María G.",
    rating: 5,
    comment: "Excelente servicio, muy profesional y atento a los detalles!",
    date: "Hace 2 días",
  },
  {
    id: 2,
    user: "Carlos R.",
    rating: 4,
    comment: "Muy buena experiencia, el personal es muy amable.",
    date: "Hace 1 semana",
  },
  {
    id: 3,
    user: "Ana L.",
    rating: 5,
    comment: "Totalmente recomendado, volveré sin duda.",
    date: "Hace 2 semanas",
  },
]

const similarServices = [
  { id: 1, name: "Manicure y Pedicure", price: 800, image: "/manicure.png" },
  { id: 2, name: "Corte de Cabello", price: 500, image: "/haircut.png" },
  { id: 3, name: "Maquillaje Profesional", price: 1500, image: "/makeup-products.png" },
]

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"]

export function ServiceDetail({ isOpen, onClose, service, isDesktop = false }: ServiceDetailProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [discountCode, setDiscountCode] = useState("")
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedStaff, setSelectedStaff] = useState<number | null>(null)
  const [isWritingReview, setIsWritingReview] = useState(false)
  const [newReviewRating, setNewReviewRating] = useState(0)
  const [newReviewText, setNewReviewText] = useState("")
  const [hoverRating, setHoverRating] = useState(0)
  const [showBookNow, setShowBookNow] = useState(false)

  if (!isOpen || !service) return null

  const isPersonalService = service.category === "personal"
  const canBook = selectedDate && selectedTime && (!isPersonalService || selectedStaff !== null)

  const submitReview = () => {
    console.log("[v0] Review submitted:", { rating: newReviewRating, text: newReviewText })
    setIsWritingReview(false)
    setNewReviewRating(0)
    setNewReviewText("")
  }

  const handleBookNow = () => {
    console.log("[v0] Quick book now clicked")
    setShowBookNow(true)
  }

  const handleConfirmBooking = () => {
    console.log("[v0] Booking confirmed:", { service, date: selectedDate, time: selectedTime, staff: selectedStaff })
  }

  const getRatingLabel = (rating: number) => {
    const labels = ["", "Malo", "Regular", "Bueno", "Muy bueno", "Excelente"]
    return labels[rating] || ""
  }

  // Desktop Layout
  if (isDesktop) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

        <div className="relative bg-background w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl flex">
          {/* Left - Image */}
          <div className="w-2/5 relative bg-secondary flex flex-col">
            <div className="flex-1">
              <img
                src={service.image || "/placeholder.svg"}
                alt={service.name}
                className="w-full h-full object-cover"
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute top-4 left-4 w-10 h-10 rounded-full bg-background/90"
            >
              <X className="w-5 h-5" />
            </Button>

            {/* Similar Services - Desktop */}
            <div className="p-5 bg-background/95 backdrop-blur-sm border-t border-border">
              <h3 className="text-sm font-semibold mb-3">Servicios Similares</h3>
              <div className="grid grid-cols-3 gap-2">
                {similarServices.map((item) => (
                  <div key={item.id} className="cursor-pointer group">
                    <div className="aspect-square rounded-lg overflow-hidden bg-secondary mb-1.5">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <p className="text-xs font-medium truncate">{item.name}</p>
                    <p className="text-xs text-primary font-semibold">{item.price} CUP</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="w-3/5 flex flex-col">
            <div className="flex-1 overflow-y-auto p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-1">
                <h1 className="text-2xl font-bold flex-1 pr-4">{service.name}</h1>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className="p-2 hover:bg-secondary rounded-full transition-colors"
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? "fill-primary text-primary" : ""}`} />
                  </button>
                  <button className="p-2 hover:bg-secondary rounded-full transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Rating and Info */}
              <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span className="font-medium text-foreground">{service.rating}</span>
                  <span>({service.reviews})</span>
                </div>
                {service.duration && (
                  <>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{service.duration}</span>
                    </div>
                  </>
                )}
                {service.capacity && (
                  <>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{service.capacity}</span>
                    </div>
                  </>
                )}
              </div>

              {/* Price */}
              <div className="text-2xl font-bold text-primary mb-4">{service.price.toLocaleString()} CUP</div>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {service.description ||
                  "Servicio profesional de alta calidad con personal capacitado y productos premium."}
              </p>

              <div className="h-px bg-border mb-6" />

              {/* Date Selection */}
              <div className="mb-5">
                <label className="text-sm font-medium mb-2 block">Fecha</label>
                <div className="relative">
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full h-11 px-4 pr-10 bg-secondary rounded-xl border-0 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              {/* Time Selection */}
              <div className="mb-5">
                <label className="text-sm font-medium mb-2 block">Hora</label>
                <div className="relative">
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full h-11 px-4 pr-10 bg-secondary rounded-xl border-0 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">Selecciona el horario que deseas</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                  <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              {/* Staff Selection - Only for personal services */}
              {isPersonalService && (
                <div className="mb-5">
                  <label className="text-sm font-medium mb-3 block">Seleccionar personal</label>
                  <div className="grid grid-cols-3 gap-3">
                    {staffMembers.map((staff) => (
                      <button
                        key={staff.id}
                        onClick={() => setSelectedStaff(staff.id)}
                        className={`flex flex-col items-center p-3 rounded-xl transition-all ${
                          selectedStaff === staff.id
                            ? "bg-primary/10 border-2 border-primary"
                            : "bg-secondary/50 border-2 border-transparent hover:bg-secondary"
                        }`}
                      >
                        <div className="w-16 h-16 rounded-full overflow-hidden bg-secondary mb-2">
                          <img
                            src={staff.image || "/placeholder.svg"}
                            alt={staff.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="text-xs font-medium text-center leading-tight mb-0.5">{staff.name}</p>
                        <p className="text-[10px] text-muted-foreground">{staff.role}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Discount Code */}
              <div className="flex gap-2 mb-6">
                <Input
                  placeholder="Código de descuento"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  className="flex-1 h-11 rounded-xl bg-secondary border-0 text-sm"
                />
                <Button variant="outline" className="h-11 rounded-xl px-5 bg-transparent">
                  Aplicar
                </Button>
              </div>

              <div className="h-px bg-border mb-6" />

              {/* Reviews */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Reseñas</h3>
                  <button className="text-sm text-primary font-medium">Ver todas</button>
                </div>
                <button
                  onClick={() => setIsWritingReview(!isWritingReview)}
                  className="w-full mb-4 py-3 px-4 bg-secondary/50 hover:bg-secondary rounded-xl text-sm text-muted-foreground text-left transition-colors"
                >
                  {isWritingReview ? "Cancelar reseña" : "Escribe tu reseña..."}
                </button>

                {isWritingReview && (
                  <div className="mb-5 space-y-3">
                    <div className="flex items-center gap-1">
                      <span className="text-sm text-muted-foreground mr-2">Tu calificación:</span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setNewReviewRating(star)}
                          className="p-0.5"
                        >
                          <Star
                            className={`w-5 h-5 transition-colors ${
                              star <= (hoverRating || newReviewRating)
                                ? "fill-primary text-primary"
                                : "text-muted-foreground/30"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <textarea
                      value={newReviewText}
                      onChange={(e) => setNewReviewText(e.target.value)}
                      placeholder="Comparte tu experiencia con este servicio..."
                      className="w-full h-20 p-3 bg-secondary/50 rounded-xl text-sm resize-none border-0 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <Button
                      className="w-full h-9 rounded-xl text-sm"
                      disabled={newReviewRating === 0 || !newReviewText.trim()}
                      onClick={submitReview}
                    >
                      Publicar Reseña
                    </Button>
                  </div>
                )}

                <div className="space-y-3">
                  {serviceReviews.map((review) => (
                    <div key={review.id} className="py-3 border-b border-border last:border-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm">{review.user}</span>
                        <span className="text-xs text-muted-foreground">{review.date}</span>
                      </div>
                      <div className="flex items-center gap-0.5 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${i < review.rating ? "fill-primary text-primary" : "text-muted-foreground/30"}`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Fixed Bottom Bar */}
            <div className="p-6 border-t border-border bg-background flex gap-3">
              <Button
                variant="outline"
                className="flex-1 h-12 rounded-xl font-semibold bg-transparent"
                disabled={!canBook}
                onClick={handleBookNow}
              >
                Reservar Ahora
              </Button>
              <Button
                className="flex-1 h-12 rounded-xl font-semibold"
                disabled={!canBook}
                onClick={handleConfirmBooking}
              >
                Confirmar · {service.price.toLocaleString()} CUP
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Mobile Layout - Clean, no containers
  return (
    <div className="fixed inset-0 z-50 bg-background">
      <div className="h-full overflow-y-auto pb-28">
        {/* Hero Image */}
        <div className="relative aspect-square">
          <img src={service.image || "/placeholder.svg"} alt={service.name} className="w-full h-full object-cover" />

          {/* Top Navigation */}
          <div className="absolute top-0 left-0 right-0 p-4 flex justify-between">
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center"
              >
                <Heart className={`w-5 h-5 ${isFavorite ? "fill-primary text-primary" : ""}`} />
              </button>
              <button className="w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Content - No containers */}
        <div className="px-5 py-4">
          {/* Name */}
          <h1 className="text-xl font-bold mb-2">{service.name}</h1>

          {/* Rating and Info */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span className="font-medium text-foreground">{service.rating}</span>
              <span>({service.reviews})</span>
            </div>
            {service.duration && (
              <>
                <span>•</span>
                <span>{service.duration}</span>
              </>
            )}
            {service.capacity && (
              <>
                <span>•</span>
                <span>{service.capacity}</span>
              </>
            )}
          </div>

          {/* Price */}
          <div className="text-2xl font-bold text-primary mb-4">{service.price.toLocaleString()} CUP</div>

          {/* Description */}
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            {service.description ||
              "Servicio profesional de alta calidad. Realizado por personal capacitado con amplia experiencia y utilizando productos premium de primera calidad."}
          </p>

          {/* Divider */}
          <div className="h-px bg-border mb-6" />

          {/* Date Selection */}
          <div className="mb-5">
            <label className="text-sm font-medium mb-2 block">Fecha</label>
            <div className="relative">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full h-12 px-4 pr-12 bg-secondary rounded-xl border-0 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="Selecciona la fecha que deseas"
              />
              <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            </div>
          </div>

          {/* Time Selection */}
          <div className="mb-6">
            <label className="text-sm font-medium mb-2 block">Hora</label>
            <div className="relative">
              <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full h-12 px-4 pr-12 bg-secondary rounded-xl border-0 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="">Selecciona el horario que deseas</option>
                {timeSlots.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
              <Clock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            </div>
          </div>

          {/* Staff Selection - Only for personal services */}
          {isPersonalService && (
            <>
              <div className="mb-6">
                <label className="text-sm font-medium mb-3 block">Seleccionar personal</label>
                <div className="grid grid-cols-2 gap-3">
                  {staffMembers.slice(0, 2).map((staff) => (
                    <button
                      key={staff.id}
                      onClick={() => setSelectedStaff(staff.id)}
                      className={`flex flex-col items-center p-4 rounded-xl transition-all ${
                        selectedStaff === staff.id
                          ? "bg-primary/10 border-2 border-primary"
                          : "bg-secondary/50 border-2 border-transparent active:bg-secondary"
                      }`}
                    >
                      <div className="w-20 h-20 rounded-full overflow-hidden bg-secondary mb-2">
                        <img
                          src={staff.image || "/placeholder.svg"}
                          alt={staff.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-sm font-medium text-center leading-tight mb-1">{staff.name}</p>
                      <p className="text-xs text-muted-foreground">{staff.role}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-border mb-6" />
            </>
          )}

          {/* Discount Code */}
          <div className="flex gap-2 mb-6">
            <Input
              placeholder="Código de descuento"
              value={discountCode}
              onChange={(e) => setDiscountCode(e.target.value)}
              className="flex-1 h-11 rounded-full bg-secondary border-0 text-sm"
            />
            <Button variant="outline" className="h-11 rounded-full px-5 bg-transparent">
              Aplicar
            </Button>
          </div>

          {/* Divider */}
          <div className="h-px bg-border mb-6" />

          {/* Reviews - Simple list */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Reseñas</h3>
              <button className="text-sm text-primary font-medium">Ver todas</button>
            </div>
            <button
              onClick={() => setIsWritingReview(!isWritingReview)}
              className="w-full mb-4 py-3 px-4 bg-secondary/50 hover:bg-secondary rounded-xl text-sm text-muted-foreground text-left transition-colors"
            >
              {isWritingReview ? "Cancelar reseña" : "Escribe tu reseña..."}
            </button>

            {isWritingReview && (
              <div className="mb-5 space-y-4">
                {/* Star Rating Selection */}
                <div className="flex flex-col items-center gap-3 py-2">
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} onClick={() => setNewReviewRating(star)} className="p-1">
                        <Star
                          className={`w-8 h-8 transition-colors ${
                            star <= newReviewRating ? "fill-primary text-primary" : "text-muted-foreground/30"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  {newReviewRating > 0 && (
                    <p className="text-sm font-medium text-primary">{getRatingLabel(newReviewRating)}</p>
                  )}
                </div>
                <textarea
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  placeholder="Comparte tu experiencia con este servicio..."
                  className="w-full h-24 p-4 bg-secondary/50 rounded-xl text-sm resize-none border-0 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <Button
                  className="w-full h-11 rounded-xl text-sm"
                  disabled={newReviewRating === 0 || !newReviewText.trim()}
                  onClick={submitReview}
                >
                  Publicar
                </Button>
              </div>
            )}

            <div className="space-y-4">
              {serviceReviews.map((review) => (
                <div key={review.id} className="border-b border-border pb-4 last:border-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">{review.user}</span>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                  <div className="flex items-center gap-0.5 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < review.rating ? "fill-primary text-primary" : "text-muted-foreground/30"}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-border mb-6" />

          {/* Similar Services */}
          <div className="mb-6">
            <h3 className="font-semibold mb-4">Servicios Similares</h3>
            <div className="flex gap-3 overflow-x-auto hide-scrollbar -mx-5 px-5">
              {similarServices.map((item) => (
                <div key={item.id} className="shrink-0 w-32 cursor-pointer group">
                  <div className="aspect-square rounded-xl overflow-hidden bg-secondary mb-2">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <p className="text-xs font-medium truncate">{item.name}</p>
                  <p className="text-xs text-primary font-semibold">{item.price} CUP</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="flex-1 h-12 rounded-full font-semibold bg-transparent"
            disabled={!canBook}
            onClick={handleBookNow}
          >
            Reservar Ahora
          </Button>
          <Button className="flex-1 h-12 rounded-full font-semibold" disabled={!canBook} onClick={handleConfirmBooking}>
            Total: {service.price.toLocaleString()} CUP
          </Button>
        </div>
      </div>
    </div>
  )
}
