"use client"

import { ChevronRight, Plus, Star, Percent } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const categories = [
  { id: "entrantes", name: "Entrantes" },
  { id: "principales", name: "Principales" },
  { id: "bebidas", name: "Bebidas" },
  { id: "postres", name: "Postres" },
]

const menuItems = {
  entrantes: [
    {
      id: 1,
      name: "Tostones rellenos",
      description: "Plátanos verdes fritos en forma de copita, rellenos con carne desmechada y salsa criolla.",
      price: 200,
      originalPrice: 250,
      discount: 20,
      rating: 4.5,
      reviews: 200,
      image: "/tostones-rellenos-cuban-food.jpg",
    },
    {
      id: 2,
      name: "Croquetas de jamón y queso",
      description: "Crujientes por fuera y cremosas por dentro, con un delicioso relleno de jamón serrano.",
      price: 200,
      originalPrice: 250,
      discount: 20,
      rating: 4.5,
      reviews: 200,
      image: "/ham-cheese-croquettes-spanish.jpg",
    },
    {
      id: 3,
      name: "Tamales cubanos",
      description: "Masa de maíz mezclada con carne de cerdo y especias, envuelta en hojas de maíz.",
      price: 200,
      rating: 4.5,
      reviews: 200,
      image: "/cuban-tamales-traditional.jpg",
    },
    {
      id: 4,
      name: "Frituras de malanga",
      description: "Buñuelos hechos con malanga rallada, crujientes con una salsa picante casera.",
      price: 200,
      rating: 4.5,
      reviews: 200,
      image: "/malanga-fritters-caribbean.jpg",
    },
    {
      id: 5,
      name: "Yuca con mojo",
      description: "Yuca cocida bañada en una salsa de ajo, cítricos y especias tradicionales.",
      price: 75,
      rating: 4.5,
      reviews: 200,
      image: "/yuca-con-mojo-cuban.jpg",
    },
  ],
  principales: [
    {
      id: 6,
      name: "Ropa vieja",
      description: "Carne de res deshebrada en salsa de tomate con pimientos, aceitunas y especias cubanas.",
      price: 250,
      rating: 4.5,
      reviews: 200,
      image: "/ropa-vieja-cuban-shredded-beef.jpg",
    },
    {
      id: 7,
      name: "Lechón asado",
      description: "Cerdo marinado y asado lentamente hasta quedar tierno y jugoso, con piel crujiente.",
      price: 280,
      rating: 4.8,
      reviews: 350,
      image: "/roasted-pork-lechon-cuban.jpg",
    },
  ],
  bebidas: [
    {
      id: 8,
      name: "Mojito clásico",
      description: "Ron, hierbabuena fresca, limón, azúcar y agua con gas. El cóctel cubano por excelencia.",
      price: 150,
      rating: 4.9,
      reviews: 500,
      image: "/mojito-cocktail-cuban.jpg",
    },
  ],
  postres: [
    {
      id: 9,
      name: "Flan de caramelo",
      description: "Postre cremoso de huevo con caramelo casero. Receta tradicional cubana.",
      price: 100,
      rating: 4.7,
      reviews: 180,
      image: "/placeholder.svg?height=100&width=100",
    },
  ],
}

interface MenuSectionProps {
  activeCategory: string
  onCategoryChange: (category: string) => void
  isDesktop?: boolean
}

export function MenuSection({ activeCategory, onCategoryChange, isDesktop = false }: MenuSectionProps) {
  const items = menuItems[activeCategory as keyof typeof menuItems] || []

  if (isDesktop) {
    return (
      <div className="bg-card rounded-2xl border border-border/50 shadow-sm p-6">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-semibold text-foreground capitalize">
              {categories.find((c) => c.id === activeCategory)?.name}
            </h2>
            <p className="text-xs text-muted-foreground">{items.length} artículos disponibles</p>
          </div>
          <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 font-medium text-sm">
            Ver todos
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        {/* Menu Items - Grid */}
        <div className="grid grid-cols-2 gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 p-4 bg-muted/30 rounded-xl border border-border/30 hover:border-border/60 hover:shadow-sm transition-all cursor-pointer group"
            >
              {/* Image */}
              <div className="relative shrink-0">
                <div className="w-28 h-28 rounded-xl overflow-hidden bg-secondary">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                {/* Add Button */}
                <Button
                  size="icon"
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 py-0.5">
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className="font-semibold text-foreground text-sm leading-tight">{item.name}</h3>
                  <div className="flex items-center gap-0.5 shrink-0">
                    <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                    <span className="text-xs font-medium text-foreground">{item.rating}</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-3">{item.description}</p>

                <div className="flex items-center gap-2">
                  {item.discount && (
                    <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0 text-xs font-medium px-2 py-0.5">
                      <Percent className="w-3 h-3 mr-1" />
                      {item.discount}%
                    </Badge>
                  )}
                  <div className="flex items-center gap-2">
                    {item.originalPrice && (
                      <span className="text-xs text-muted-foreground line-through">{item.originalPrice}</span>
                    )}
                    <span className="font-bold text-foreground">{item.price} CUP</span>
                  </div>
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
      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar -mx-5 px-5 mb-6 pb-1">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              activeCategory === category.id
                ? "bg-foreground text-background shadow-sm"
                : "bg-secondary text-muted-foreground hover:bg-accent"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground capitalize">
          {categories.find((c) => c.id === activeCategory)?.name}
        </h2>
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 font-medium text-sm px-0">
          Ver todos
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      {/* Menu Items */}
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 p-3 bg-card rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
          >
            {/* Image */}
            <div className="relative shrink-0">
              <div className="w-24 h-24 rounded-xl overflow-hidden bg-secondary">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              {/* Add Button */}
              <Button size="icon" className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full shadow-md">
                <Plus className="w-3.5 h-3.5" />
              </Button>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 py-0.5">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="font-semibold text-foreground text-sm leading-tight">{item.name}</h3>
                <div className="flex items-center gap-0.5 shrink-0">
                  <Star className="w-3 h-3 text-primary fill-primary" />
                  <span className="text-xs font-medium text-foreground">{item.rating}</span>
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-2">{item.description}</p>

              <div className="flex items-center gap-2">
                {item.discount && (
                  <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0 text-xs font-medium px-2 py-0.5">
                    <Percent className="w-3 h-3 mr-1" />
                    {item.discount}%
                  </Badge>
                )}
                <div className="flex items-center gap-2">
                  {item.originalPrice && (
                    <span className="text-xs text-muted-foreground line-through">{item.originalPrice}</span>
                  )}
                  <span className="font-bold text-foreground text-sm">{item.price} CUP</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
