"use client"

import { useState } from "react"
import { ChevronLeft, Heart, Share2, Star, Minus, Plus, ShoppingCart, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface ProductDetailProps {
  isOpen: boolean
  onClose: () => void
  product?: {
    id: number
    name: string
    price: number
    originalPrice?: number | null
    rating: number
    reviews: number
    image: string
    description?: string
  }
  isDesktop?: boolean
}

const addOns = [
  { id: 1, name: "Queso blanco", price: 250 },
  { id: 2, name: "Queso gouda", price: 300 },
  { id: 3, name: "Jamón extra", price: 650 },
  { id: 4, name: "Piña", price: 300 },
  { id: 5, name: "Pepperoni", price: 400 },
]

const productReviews = [
  {
    id: 1,
    user: "María G.",
    rating: 5,
    comment: "Increíble sabor, la mejor pizza que he probado en la ciudad!",
    date: "Hace 2 días",
  },
  {
    id: 2,
    user: "Carlos R.",
    rating: 4,
    comment: "Muy buena relación calidad-precio. El queso estaba perfecto.",
    date: "Hace 1 semana",
  },
  {
    id: 3,
    user: "Ana L.",
    rating: 5,
    comment: "Excelente, siempre fresca y deliciosa.",
    date: "Hace 2 semanas",
  },
]

const similarProducts = [
  { id: 1, name: "Pizza Napolitana", price: 500, image: "/neapolitan-pizza-italian-food.jpg" },
  { id: 2, name: "Pizza Margherita", price: 450, image: "/margherita-pizza-fresh-basil.jpg" },
  { id: 3, name: "Pizza Pepperoni", price: 550, image: "/pepperoni-pizza-cheese.jpg" },
]

export function ProductDetail({ isOpen, onClose, product, isDesktop = false }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)
  const [discountCode, setDiscountCode] = useState("")
  const [selectedAddOns, setSelectedAddOns] = useState<Set<number>>(new Set())
  const [isWritingReview, setIsWritingReview] = useState(false)
  const [newReviewRating, setNewReviewRating] = useState(0)
  const [newReviewText, setNewReviewText] = useState("")
  const [hoverRating, setHoverRating] = useState(0)

  if (!isOpen || !product) return null

  const toggleAddOn = (id: number) => {
    const newSelected = new Set(selectedAddOns)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedAddOns(newSelected)
  }

  const addOnsTotal = addOns.reduce((sum, addon) => {
    return sum + (selectedAddOns.has(addon.id) ? addon.price : 0)
  }, 0)

  const total = product.price * quantity + addOnsTotal

  // Desktop Layout
  if (isDesktop) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

        <div className="relative bg-background w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl flex">
          {/* Left - Image */}
          <div className="w-1/2 relative bg-secondary">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute top-4 left-4 w-10 h-10 rounded-full bg-background/90"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Right - Content */}
          <div className="w-1/2 flex flex-col">
            <div className="flex-1 overflow-y-auto p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-1">
                <h1 className="text-2xl font-bold">{product.name}</h1>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className="p-2 hover:bg-secondary rounded-full transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 ${isFavorite ? "fill-primary text-primary" : "text-muted-foreground"}`}
                    />
                  </button>
                  <button className="p-2 hover:bg-secondary rounded-full transition-colors">
                    <Share2 className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
              </div>

              {/* Rating inline */}
              <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="font-medium text-foreground">{product.rating}</span>
                <span>({product.reviews} reseñas)</span>
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Deliciosa pizza artesanal preparada con los mejores ingredientes. Masa fresca hecha diariamente, salsa
                de tomate casera y queso mozzarella de primera calidad.
              </p>

              {/* Add-ons as checkboxes */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Agregados</h3>
                  <span className="text-xs text-muted-foreground">Opcional</span>
                </div>
                <div className="space-y-2">
                  {addOns.map((addon) => (
                    <button
                      key={addon.id}
                      onClick={() => toggleAddOn(addon.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                        selectedAddOns.has(addon.id)
                          ? "bg-primary/10 border-2 border-primary"
                          : "bg-secondary/50 border-2 border-transparent hover:bg-secondary"
                      }`}
                    >
                      <span className="text-sm font-medium">{addon.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground">+{addon.price} CUP</span>
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center ${
                            selectedAddOns.has(addon.id) ? "bg-primary" : "border-2 border-muted-foreground/30"
                          }`}
                        >
                          {selectedAddOns.has(addon.id) && <Check className="w-3 h-3 text-primary-foreground" />}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Reviews inline */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Reseñas recientes</h3>
                  <button className="text-sm text-primary font-medium">Ver todas</button>
                </div>
                <button
                  onClick={() => setIsWritingReview(!isWritingReview)}
                  className="w-full mb-4 p-3 bg-secondary/50 hover:bg-secondary rounded-xl text-sm text-muted-foreground text-left transition-colors"
                >
                  {isWritingReview ? "Cancelar reseña" : "Escribe tu reseña..."}
                </button>

                {isWritingReview && (
                  <div className="mb-4 space-y-3">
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
                      placeholder="Comparte tu experiencia con este producto..."
                      className="w-full h-20 p-3 bg-secondary/50 rounded-xl text-sm resize-none border-0 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <Button
                      className="w-full h-9 rounded-xl text-sm"
                      disabled={newReviewRating === 0 || !newReviewText.trim()}
                    >
                      Publicar Reseña
                    </Button>
                  </div>
                )}

                <div className="space-y-3">
                  {productReviews.slice(0, 2).map((review) => (
                    <div key={review.id} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
                        <span className="text-xs font-semibold">{review.user.charAt(0)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-sm font-medium">{review.user}</span>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${i < review.rating ? "fill-primary text-primary" : "text-muted-foreground/30"}`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">{review.comment}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Similar Products */}
              <div>
                <h3 className="font-semibold mb-3">Productos similares</h3>
                <div className="flex gap-3">
                  {similarProducts.map((item) => (
                    <div key={item.id} className="flex-1 cursor-pointer group">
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

            {/* Bottom Bar */}
            <div className="p-4 border-t border-border bg-background">
              {/* Quantity and Discount */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center bg-secondary rounded-full">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-secondary-foreground/10 rounded-full transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-secondary-foreground/10 rounded-full transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 flex gap-2">
                  <Input
                    placeholder="Código descuento"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    className="h-10 rounded-full bg-secondary border-0 text-sm"
                  />
                  <Button variant="outline" size="sm" className="h-10 rounded-full px-4 bg-transparent">
                    Aplicar
                  </Button>
                </div>
              </div>

              {/* Add to Cart */}
              <Button className="w-full h-12 rounded-full font-semibold gap-2">
                <ShoppingCart className="w-5 h-5" />
                Agregar · {total.toLocaleString()} CUP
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
          <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />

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
          {/* Name and Price on same line */}
          <div className="flex items-start justify-between mb-2">
            <h1 className="text-xl font-bold flex-1 pr-4">{product.name}</h1>
            <div className="text-right">
              <div className="text-xl font-bold">{product.price} CUP</div>
              {product.originalPrice && (
                <div className="text-sm text-muted-foreground line-through">{product.originalPrice} CUP</div>
              )}
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span className="font-medium text-foreground">{product.rating}</span>
            <span>· {product.reviews} reseñas</span>
          </div>

          {/* Description */}
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            Deliciosa pizza artesanal preparada con los mejores ingredientes. Masa fresca hecha diariamente, salsa de
            tomate casera y queso mozzarella de primera calidad.
          </p>

          {/* Divider */}
          <div className="h-px bg-border mb-6" />

          {/* Quantity */}
          <div className="flex items-center justify-between mb-6">
            <span className="font-medium">Cantidad</span>
            <div className="flex items-center bg-secondary rounded-full">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-secondary-foreground/10 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-secondary-foreground/10 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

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

          {/* Add-ons as simple list with checkmarks */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Agregados</h3>
              <span className="text-xs text-muted-foreground">Selecciona los que desees</span>
            </div>
            <div className="space-y-1">
              {addOns.map((addon) => (
                <button
                  key={addon.id}
                  onClick={() => toggleAddOn(addon.id)}
                  className="w-full flex items-center justify-between py-3 hover:bg-secondary/50 rounded-lg px-2 -mx-2 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        selectedAddOns.has(addon.id) ? "bg-primary" : "border-2 border-muted-foreground/40"
                      }`}
                    >
                      {selectedAddOns.has(addon.id) && <Check className="w-3 h-3 text-primary-foreground" />}
                    </div>
                    <span className="text-sm">{addon.name}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">+{addon.price} CUP</span>
                </button>
              ))}
            </div>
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
                <div className="flex items-center justify-center gap-2 py-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setNewReviewRating(star)}
                      className="p-1"
                    >
                      <Star
                        className={`w-8 h-8 transition-colors ${
                          star <= (hoverRating || newReviewRating)
                            ? "fill-primary text-primary"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                {newReviewRating > 0 && (
                  <p className="text-center text-sm text-muted-foreground">
                    {newReviewRating === 1 && "Malo"}
                    {newReviewRating === 2 && "Regular"}
                    {newReviewRating === 3 && "Bueno"}
                    {newReviewRating === 4 && "Muy Bueno"}
                    {newReviewRating === 5 && "Excelente"}
                  </p>
                )}

                {/* Review Text */}
                <textarea
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  placeholder="Comparte tu experiencia con este producto..."
                  className="w-full h-24 p-4 bg-secondary/50 rounded-xl text-sm resize-none border-0 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />

                {/* Submit Button */}
                <Button
                  className="w-full h-11 rounded-xl font-medium"
                  disabled={newReviewRating === 0 || !newReviewText.trim()}
                >
                  Publicar Reseña
                </Button>
              </div>
            )}

            <div className="space-y-4">
              {productReviews.map((review) => (
                <div key={review.id} className="flex gap-3">
                  <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <span className="text-sm font-semibold">{review.user.charAt(0)}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">{review.user}</span>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                    <div className="flex mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${i < review.rating ? "fill-primary text-primary" : "text-muted-foreground/30"}`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">{review.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-border mb-6" />

          {/* Similar Products */}
          <div>
            <h3 className="font-semibold mb-4">Productos similares</h3>
            <div className="flex gap-3 overflow-x-auto -mx-5 px-5 pb-2 hide-scrollbar">
              {similarProducts.map((item) => (
                <div key={item.id} className="shrink-0 w-28 cursor-pointer group">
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
        <Button className="w-full h-12 rounded-full font-semibold gap-2">
          <ShoppingCart className="w-5 h-5" />
          Agregar al carrito · {total.toLocaleString()} CUP
        </Button>
      </div>
    </div>
  )
}
