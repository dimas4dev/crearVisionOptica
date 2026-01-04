import { ProductCard } from "@/components/product-card"
import { getBestSellers } from "@/lib/products"

export function BestSellersSection() {
  const bestSellers = getBestSellers()

  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Más Vendidos
          </h2>
          <p className="text-pretty text-muted-foreground leading-relaxed">
            Los favoritos de nuestros clientes con las mejores valoraciones
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
