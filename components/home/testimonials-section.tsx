import { Star } from "lucide-react"
import { Card } from "@/components/ui/card"

const testimonials = [
  {
    name: "María González",
    role: "Cliente Verificada",
    content:
      "Las mejores gafas que he comprado. El probador virtual me ayudó a elegir el modelo perfecto. La calidad es excepcional.",
    rating: 5,
  },
  {
    name: "Carlos Ramírez",
    role: "Cliente Verificado",
    content:
      "Excelente servicio y productos de primera calidad. Las gafas son muy cómodas y el diseño es increíble. Totalmente recomendado.",
    rating: 5,
  },
  {
    name: "Ana Martínez",
    role: "Cliente Verificada",
    content:
      "Me encanta poder probar las gafas virtualmente antes de decidir. La entrega fue rápida y el producto superó mis expectativas.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <p className="text-pretty text-muted-foreground leading-relaxed">
            Testimonios reales de clientes satisfechos
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="p-6">
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="mb-4 text-sm text-muted-foreground leading-relaxed">{testimonial.content}</p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-xs text-muted-foreground">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
