import { ProductCard } from "@/components/product-card"
import { getRecommendedProducts } from "@/lib/products"

interface RecommendedProductsProps {
  currentProductId: string
}

export function RecommendedProducts({ currentProductId }: RecommendedProductsProps) {
  const recommended = getRecommendedProducts(currentProductId, 4)

  return (
    <section className="border-t border-border bg-muted/30 py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          También Te Puede Interesar
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recommended.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
