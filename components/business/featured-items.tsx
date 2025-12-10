"use client"

import { useState } from "react"
import { Sparkles, Plus, Star, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductDetail } from "./product-detail"

const featuredItems = [
  {
    id: 1,
    name: "Pizza Napolitana",
    price: 500,
    originalPrice: 600,
    rating: 4.5,
    reviews: 200,
    image: "/neapolitan-pizza-italian-food.jpg",
  },
  {
    id: 2,
    name: "Hamburguesa Clásica",
    price: 500,
    originalPrice: 600,
    rating: 4.5,
    reviews: 200,
    image: "/classic-hamburger-american-food.jpg",
  },
  {
    id: 3,
    name: "Pasta Carbonara",
    price: 450,
    originalPrice: 550,
    rating: 4.7,
    reviews: 150,
    image: "/pasta-carbonara-italian-cuisine.jpg",
  },
  {
    id: 4,
    name: "Mojito Clásico",
    price: 150,
    originalPrice: null,
    rating: 4.9,
    reviews: 500,
    image: "/mojito-cocktail-cuban.jpg",
  },
]

interface FeaturedItemsProps {
  isDesktop?: boolean
}

export function FeaturedItems({ isDesktop = false }: FeaturedItemsProps) {
  const [selectedProduct, setSelectedProduct] = useState<(typeof featuredItems)[0] | null>(null)

  if (isDesktop) {
    return (
      <>
        <div className="bg-card rounded-2xl border border-border/50 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Artículos Destacados</h2>
                <p className="text-xs text-muted-foreground">Los favoritos de nuestros clientes</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 font-medium text-sm">
              Ver todos
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {featuredItems.map((item) => (
              <div key={item.id} className="group cursor-pointer" onClick={() => setSelectedProduct(item)}>
                {/* Image Container */}
                <div className="relative mb-3">
                  <div className="aspect-square rounded-xl overflow-hidden bg-secondary">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  {/* Add Button */}
                  <Button
                    size="icon"
                    className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedProduct(item)
                    }}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                {/* Info */}
                <h3 className="font-semibold text-foreground text-sm mb-1 truncate">{item.name}</h3>
                <div className="flex items-center gap-1 mb-1">
                  <Star className="w-3 h-3 text-primary fill-primary" />
                  <span className="text-xs font-medium text-foreground">{item.rating}</span>
                  <span className="text-xs text-muted-foreground">({item.reviews})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-foreground text-sm">{item.price} CUP</span>
                  {item.originalPrice && (
                    <span className="text-xs text-muted-foreground line-through">{item.originalPrice}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Product Detail Modal */}
        <ProductDetail
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          product={selectedProduct || undefined}
          isDesktop={true}
        />
      </>
    )
  }

  return (
    <>
      <div className="px-5 pb-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Destacados</h2>
        </div>

        <div className="flex gap-3 overflow-x-auto hide-scrollbar -mx-5 px-5 pb-2">
          {featuredItems.slice(0, 3).map((item) => (
            <div key={item.id} className="shrink-0 w-32 group cursor-pointer" onClick={() => setSelectedProduct(item)}>
              {/* Image Container */}
              <div className="relative mb-3">
                <div className="w-32 h-32 rounded-2xl overflow-hidden bg-secondary">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                {/* Add Button */}
                <Button
                  size="icon"
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full shadow-lg"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedProduct(item)
                  }}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              {/* Info */}
              <h3 className="font-semibold text-foreground text-sm mb-1 truncate">{item.name}</h3>
              <div className="flex items-center gap-1 mb-1">
                <Star className="w-3 h-3 text-primary fill-primary" />
                <span className="text-xs font-medium text-foreground">{item.rating}</span>
                <span className="text-xs text-muted-foreground">({item.reviews})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-foreground text-sm">{item.price} CUP</span>
                {item.originalPrice && (
                  <span className="text-xs text-muted-foreground line-through">{item.originalPrice}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      <ProductDetail
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct || undefined}
        isDesktop={false}
      />
    </>
  )
}
