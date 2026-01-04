"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { products } from "@/lib/products"
import { Filters } from "@/components/catalog/filters"

export default function CatalogoPage() {
  const [filters, setFilters] = useState({
    category: "all",
    shape: "all",
    material: "all",
    priceRange: "all",
  })

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (filters.category !== "all" && product.category !== filters.category) return false
      if (filters.shape !== "all" && product.shape !== filters.shape) return false
      if (filters.material !== "all" && product.material !== filters.material) return false
      if (filters.priceRange !== "all") {
        const [min, max] = filters.priceRange.split("-").map(Number)
        if (max && (product.price < min || product.price > max)) return false
        if (!max && product.price < min) return false
      }
      return true
    })
  }, [filters])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="border-b border-border bg-muted/30 py-12">
          <div className="container mx-auto px-4">
            <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Catálogo Completo
            </h1>
            <p className="text-pretty text-muted-foreground leading-relaxed">
              Explora nuestra colección completa de {products.length} modelos exclusivos
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col gap-8 lg:flex-row">
            {/* Filters */}
            <aside className="lg:w-64">
              <Filters filters={filters} setFilters={setFilters} />
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Mostrando {filteredProducts.length} de {products.length} productos
                </p>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 p-12 text-center">
                  <p className="mb-2 text-lg font-semibold text-foreground">No se encontraron productos</p>
                  <p className="text-sm text-muted-foreground">Intenta ajustar los filtros para ver más resultados</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
