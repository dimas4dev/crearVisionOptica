import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Camera, Eye } from "lucide-react"
import type { Product } from "@/lib/products"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-lg">
      {/* Badge */}
      {product.isBestSeller && (
        <Badge className="absolute left-3 top-3 z-10 bg-primary text-primary-foreground">Más Vendido</Badge>
      )}

      {/* Image */}
      <Link href={`/producto/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.images[0] || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link href={`/producto/${product.slug}`}>
          <h3 className="mb-1 text-lg font-semibold text-card-foreground transition-colors group-hover:text-primary">
            {product.name}
          </h3>
        </Link>

        <div className="mb-3 flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {product.category === "sol" ? "Sol" : "Óptica"}
          </Badge>
          <Badge variant="outline" className="text-xs capitalize">
            {product.shape}
          </Badge>
        </div>

        <p className="mb-4 text-xl font-bold text-primary">${product.price}</p>

        {/* Actions */}
        <div className="flex gap-2">
          <Button asChild size="sm" className="flex-1">
            <Link href={`/probador?product=${product.slug}`}>
              <Camera className="mr-1.5 h-4 w-4" />
              Probar
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline" className="flex-1 bg-transparent">
            <Link href={`/producto/${product.slug}`}>
              <Eye className="mr-1.5 h-4 w-4" />
              Ver
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
