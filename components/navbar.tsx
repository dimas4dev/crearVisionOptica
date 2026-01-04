"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Camera } from "lucide-react"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <span className="text-xl font-bold text-primary-foreground">V</span>
          </div>
          <span className="hidden text-lg font-semibold text-foreground sm:inline-block">Visión Premium</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <Link href="/catalogo" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Colecciones
          </Link>
          <Link href="/probador" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Probador Virtual
          </Link>
          <Link href="/contacto" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Contacto
          </Link>
        </div>

        {/* CTA Button */}
        <div className="hidden items-center gap-3 md:flex">
          <Button asChild size="default">
            <Link href="/probador">
              <Camera className="mr-2 h-4 w-4" />
              Probar Ahora
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
          {isMenuOpen ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container mx-auto flex flex-col gap-4 px-4 py-6">
            <Link
              href="/catalogo"
              className="text-base font-medium text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              Colecciones
            </Link>
            <Link
              href="/probador"
              className="text-base font-medium text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              Probador Virtual
            </Link>
            <Link
              href="/contacto"
              className="text-base font-medium text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              Contacto
            </Link>
            <Button asChild className="w-full" size="lg">
              <Link href="/probador" onClick={() => setIsMenuOpen(false)}>
                <Camera className="mr-2 h-4 w-4" />
                Probar Ahora
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
