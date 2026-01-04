"use client"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface FiltersProps {
  filters: {
    category: string
    shape: string
    material: string
    priceRange: string
  }
  setFilters: (filters: any) => void
}

export function Filters({ filters, setFilters }: FiltersProps) {
  const handleReset = () => {
    setFilters({
      category: "all",
      shape: "all",
      material: "all",
      priceRange: "all",
    })
  }

  const hasActiveFilters =
    filters.category !== "all" || filters.shape !== "all" || filters.material !== "all" || filters.priceRange !== "all"

  return (
    <Card className="sticky top-20 p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Filtros</h2>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <X className="mr-1 h-4 w-4" />
            Limpiar
          </Button>
        )}
      </div>

      <div className="space-y-6">
        {/* Category Filter */}
        <div>
          <Label className="mb-3 block text-sm font-semibold text-foreground">Tipo</Label>
          <RadioGroup value={filters.category} onValueChange={(value) => setFilters({ ...filters, category: value })}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="cat-all" />
              <Label htmlFor="cat-all" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Todos
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="sol" id="cat-sol" />
              <Label htmlFor="cat-sol" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Gafas de Sol
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="optica" id="cat-optica" />
              <Label htmlFor="cat-optica" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Gafas Ópticas
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Shape Filter */}
        <div>
          <Label className="mb-3 block text-sm font-semibold text-foreground">Forma</Label>
          <RadioGroup value={filters.shape} onValueChange={(value) => setFilters({ ...filters, shape: value })}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="shape-all" />
              <Label htmlFor="shape-all" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Todas
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="redonda" id="shape-round" />
              <Label htmlFor="shape-round" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Redonda
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="cuadrada" id="shape-square" />
              <Label htmlFor="shape-square" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Cuadrada
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="aviador" id="shape-aviator" />
              <Label htmlFor="shape-aviator" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Aviador
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="cat-eye" id="shape-cat" />
              <Label htmlFor="shape-cat" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Cat-Eye
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="rectangular" id="shape-rect" />
              <Label htmlFor="shape-rect" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Rectangular
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Material Filter */}
        <div>
          <Label className="mb-3 block text-sm font-semibold text-foreground">Material</Label>
          <RadioGroup value={filters.material} onValueChange={(value) => setFilters({ ...filters, material: value })}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="mat-all" />
              <Label htmlFor="mat-all" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Todos
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Acetato" id="mat-acetato" />
              <Label htmlFor="mat-acetato" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Acetato
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Metal" id="mat-metal" />
              <Label htmlFor="mat-metal" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Metal
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Titanio" id="mat-titanio" />
              <Label htmlFor="mat-titanio" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Titanio
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="TR90" id="mat-tr90" />
              <Label htmlFor="mat-tr90" className="cursor-pointer text-sm font-normal text-muted-foreground">
                TR90
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Price Range Filter */}
        <div>
          <Label className="mb-3 block text-sm font-semibold text-foreground">Rango de Precio</Label>
          <RadioGroup
            value={filters.priceRange}
            onValueChange={(value) => setFilters({ ...filters, priceRange: value })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="price-all" />
              <Label htmlFor="price-all" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Todos
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="0-150" id="price-1" />
              <Label htmlFor="price-1" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Menos de $150
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="150-180" id="price-2" />
              <Label htmlFor="price-2" className="cursor-pointer text-sm font-normal text-muted-foreground">
                $150 - $180
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="180-200" id="price-3" />
              <Label htmlFor="price-3" className="cursor-pointer text-sm font-normal text-muted-foreground">
                $180 - $200
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="200" id="price-4" />
              <Label htmlFor="price-4" className="cursor-pointer text-sm font-normal text-muted-foreground">
                Más de $200
              </Label>
            </div>
          </RadioGroup>
        </div>
      </div>
    </Card>
  )
}
