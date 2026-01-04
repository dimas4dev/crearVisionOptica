"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Camera, Check } from "lucide-react"
import type { Product } from "@/lib/products"

interface ProductInfoProps {
  product: Product
}

export function ProductInfo({ product }: ProductInfoProps) {
  return (
    <div className="space-y-6">
      {/* Badge */}
      {product.isBestSeller && <Badge className="bg-primary text-primary-foreground">Más Vendido</Badge>}

      {/* Title & Price */}
      <div>
        <h1 className="mb-2 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          {product.name}
        </h1>
        <p className="text-3xl font-bold text-primary">${product.price}</p>
      </div>

      {/* Description */}
      <p className="text-pretty text-muted-foreground leading-relaxed">{product.description}</p>

      {/* Details */}
      <div className="grid grid-cols-2 gap-4 rounded-lg border border-border bg-muted/30 p-4">
        <div>
          <p className="text-sm text-muted-foreground">Categoría</p>
          <p className="font-semibold text-foreground">
            {product.category === "sol" ? "Gafas de Sol" : "Gafas Ópticas"}
          </p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Forma</p>
          <p className="font-semibold capitalize text-foreground">{product.shape}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Material</p>
          <p className="font-semibold text-foreground">{product.material}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Colores</p>
          <p className="font-semibold text-foreground">{product.colors.length} disponibles</p>
        </div>
      </div>

      {/* Colors */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Colores Disponibles</h3>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((color) => (
            <Badge key={color} variant="outline">
              {color}
            </Badge>
          ))}
        </div>
      </div>

      {/* Features */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Características</h3>
        <ul className="space-y-2">
          {product.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className="space-y-3 pt-4">
        <Button asChild size="lg" className="w-full">
          <Link href={`/probador?product=${product.slug}`}>
            <Camera className="mr-2 h-5 w-5" />
            Probar Este Modelo
          </Link>
        </Button>
        <WhatsAppButton message={`Hola, me interesa el modelo ${product.name} (${product.slug})`} className="w-full" />
      </div>

      {/* Info */}
      <div className="rounded-lg border border-border bg-muted/20 p-4 text-sm text-muted-foreground">
        <p>
          ✓ Envío gratuito en compras superiores a $100
          <br />✓ 2 años de garantía
          <br />✓ Devoluciones dentro de 30 días
        </p>
      </div>
    </div>
  )
}
