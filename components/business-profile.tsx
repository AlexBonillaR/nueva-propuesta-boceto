"use client"

import { useState, useCallback } from "react"
import { BusinessHeader } from "./business/business-header"
import { BusinessInfo } from "./business/business-info"
import { EventsSection } from "./business/events-section"
import { FeaturedItems } from "./business/featured-items"
import { MenuSection } from "./business/menu-section"
import { ServicesSection } from "./business/services-section"
import { StickyNav } from "./business/sticky-nav"
import { BottomNav } from "./business/bottom-nav"
import { DesktopSidebar } from "./business/desktop-sidebar"

export function BusinessProfile() {
  const [activeCategory, setActiveCategory] = useState("entrantes")
  const [activeQuickLink, setActiveQuickLink] = useState<string | undefined>()

  const handleQuickLinkClick = useCallback((linkId: string) => {
    setActiveQuickLink(linkId)

    // Map link IDs to section IDs
    const sectionMap: Record<string, string> = {
      destacados: "featured-section",
      eventos: "events-section",
      servicios: "services-section",
      resenas: "reviews-section",
      info: "info-section",
    }

    const sectionId = sectionMap[linkId]
    if (sectionId) {
      // For info and reviews, scroll to right sidebar
      if (linkId === "info" || linkId === "resenas") {
        const rightSidebar = document.querySelector("aside.fixed.right-0")
        if (rightSidebar) {
          rightSidebar.scrollTo({ top: 0, behavior: "smooth" })
        }
      } else {
        const element = document.getElementById(sectionId)
        if (element) {
          const offset = 80 // Account for fixed header
          const elementPosition = element.getBoundingClientRect().top + window.scrollY
          window.scrollTo({ top: elementPosition - offset, behavior: "smooth" })
        }
      }
    }
  }, [])

  return (
    <>
      {/* Mobile version */}
      <div className="relative lg:hidden max-w-md mx-auto bg-background min-h-screen pb-24">
        <StickyNav activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        <BusinessHeader />
        <BusinessInfo />
        <EventsSection />
        <FeaturedItems />
        <ServicesSection />
        <MenuSection activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        <BottomNav />
      </div>

      <div className="hidden lg:block min-h-screen bg-muted/30">
        {/* Desktop Top Navigation */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <h1 className="text-xl font-bold text-primary">TenloListo</h1>
              <nav className="flex items-center gap-4">
                <a
                  href="#"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Explorar
                </a>
                <a
                  href="#"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Categorías
                </a>
                <a
                  href="#"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Eventos
                </a>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <input
                  type="search"
                  placeholder="Buscar negocios, productos..."
                  className="w-80 h-10 pl-10 pr-4 rounded-xl bg-muted/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <button className="relative p-2 rounded-full hover:bg-muted transition-colors">
                <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                  2
                </span>
              </button>
              <button className="p-2 rounded-full hover:bg-muted transition-colors">
                <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-sm font-semibold text-primary">JD</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="pt-16 flex">
          {/* Left Sidebar */}
          <DesktopSidebar
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onQuickLinkClick={handleQuickLinkClick}
            activeQuickLink={activeQuickLink}
          />

          {/* Center Content */}
          <main className="flex-1 ml-72 mr-96 p-6">
            <BusinessHeader isDesktop />
            <div className="mt-6 space-y-6">
              <div id="events-section">
                <EventsSection isDesktop />
              </div>
              <div id="featured-section">
                <FeaturedItems isDesktop />
              </div>
              <MenuSection activeCategory={activeCategory} onCategoryChange={setActiveCategory} isDesktop />
            </div>
          </main>

          {/* Right Sidebar - Business Info & Services */}
          <aside className="fixed right-0 top-16 w-96 h-[calc(100vh-4rem)] bg-background border-l border-border/50 overflow-y-auto">
            <div className="p-6">
              <div id="info-section">
                <BusinessInfo isDesktop />
              </div>
              <div id="services-section" className="mt-6">
                <ServicesSection isDesktop />
              </div>
              <div id="reviews-section" className="mt-6">
                <div className="bg-card rounded-2xl border border-border/50 p-5">
                  <h3 className="font-semibold text-foreground mb-4">Reseñas</h3>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl font-bold text-foreground">4.5</span>
                    <div>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg
                            key={star}
                            className={`w-4 h-4 ${star <= 4 ? "text-amber-400" : "text-muted"}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">200 reseñas</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {[
                      { name: "María G.", rating: 5, text: "Excelente ambiente y buena comida. Muy recomendado." },
                      { name: "Carlos R.", rating: 4, text: "Buen servicio, precios accesibles." },
                    ].map((review, i) => (
                      <div key={i} className="p-3 bg-muted/50 rounded-xl">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">{review.name}</span>
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <svg
                                key={star}
                                className={`w-3 h-3 ${star <= review.rating ? "text-amber-400" : "text-muted"}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">{review.text}</p>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-4 py-2.5 text-sm font-medium text-primary hover:bg-primary/5 rounded-xl transition-colors">
                    Ver todas las reseñas
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
