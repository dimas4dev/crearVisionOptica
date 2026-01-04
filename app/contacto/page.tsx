"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"
import { products } from "@/lib/products"

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    productInterest: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Contact form submitted:", formData)
    alert("Gracias por contactarnos. Responderemos a la brevedad.")
    setFormData({
      name: "",
      email: "",
      phone: "",
      city: "",
      productInterest: "",
      message: "",
    })
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="border-b border-border bg-muted/30 py-12">
          <div className="container mx-auto px-4">
            <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Contacto
            </h1>
            <p className="text-pretty text-muted-foreground leading-relaxed">
              Estamos aquí para ayudarte. Escríbenos y te responderemos pronto.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="p-8">
                <h2 className="mb-6 text-2xl font-bold text-foreground">Envíanos un Mensaje</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <Label htmlFor="name">Nombre completo *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Tu nombre"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Correo electrónico *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="tu@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <Label htmlFor="phone">Teléfono *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 234 567 890"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="city">Ciudad</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="Tu ciudad"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="productInterest">Modelo de Interés</Label>
                    <Select
                      value={formData.productInterest}
                      onValueChange={(value) => setFormData({ ...formData, productInterest: value })}
                    >
                      <SelectTrigger id="productInterest">
                        <SelectValue placeholder="Selecciona un modelo (opcional)" />
                      </SelectTrigger>
                      <SelectContent>
                        {products.map((product) => (
                          <SelectItem key={product.id} value={product.slug}>
                            {product.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message">Mensaje *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Cuéntanos cómo podemos ayudarte..."
                      rows={6}
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    <Send className="mr-2 h-4 w-4" />
                    Enviar Mensaje
                  </Button>
                </form>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="mb-6 text-xl font-bold text-foreground">Información de Contacto</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Dirección</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Av. Principal 123
                        <br />
                        Piso 2, Local 45
                        <br />
                        Ciudad, País
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Teléfono</p>
                      <p className="text-sm text-muted-foreground">+1 234 567 890</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Email</p>
                      <p className="text-sm text-muted-foreground">info@visionpremium.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Horario</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Lunes a Viernes: 9:00 - 18:00
                        <br />
                        Sábados: 10:00 - 14:00
                        <br />
                        Domingos: Cerrado
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="bg-primary/5 p-6">
                <h3 className="mb-3 text-lg font-bold text-foreground">¿Prefieres WhatsApp?</h3>
                <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                  Chatea con nosotros directamente y obtén respuestas rápidas a tus preguntas.
                </p>
                <WhatsAppButton
                  message="Hola, me gustaría obtener más información sobre sus productos"
                  className="w-full"
                />
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
