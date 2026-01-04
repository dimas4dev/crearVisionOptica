"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { Product } from "@/lib/products"

interface ProductSelectorProps {
  products: Product[]
  selectedProduct: string | null
  onSelectProduct: (productId: string) => void
}

export function ProductSelector({ products, selectedProduct, onSelectProduct }: ProductSelectorProps) {
  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold text-foreground">Seleccionar Modelo</h3>
      <ScrollArea className="h-[400px] pr-4">
        <div className="space-y-2">
          {products.map((product) => (
            <button
              key={product.id}
              onClick={() => onSelectProduct(product.id)}
              className={`flex w-full items-center gap-3 rounded-lg border-2 p-3 text-left transition-all ${
                selectedProduct === product.id
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-border hover:border-primary/50 hover:bg-muted/50"
              }`}
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
                <Image src={product.images[0] || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">{product.name}</p>
                <p className="text-xs text-muted-foreground capitalize">{product.shape}</p>
                <p className="text-sm font-bold text-primary">${product.price}</p>
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>
    </Card>
  )
}
