"use client"

import { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { VirtualTryOn } from "@/components/tryon/virtual-tryon"

function TryOnContent() {
  return <VirtualTryOn />
}

export default function ProbadorPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30">
        <div className="border-b border-border bg-background py-8">
          <div className="container mx-auto px-4">
            <h1 className="mb-2 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Probador Virtual
            </h1>
            <p className="text-pretty text-muted-foreground leading-relaxed">
              Prueba diferentes modelos en tiempo real con tu cámara
            </p>
          </div>
        </div>
        <Suspense fallback={<div className="container mx-auto px-4 py-12">Cargando...</div>}>
          <TryOnContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
