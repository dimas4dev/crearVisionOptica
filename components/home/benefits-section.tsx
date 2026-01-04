import { Shield, Award, Truck, Sun } from "lucide-react"

const benefits = [
  {
    icon: Sun,
    title: "Protección UV400",
    description: "Bloqueo total de rayos UVA y UVB para máxima protección ocular",
  },
  {
    icon: Award,
    title: "Garantía Premium",
    description: "2 años de garantía en todos nuestros productos",
  },
  {
    icon: Truck,
    title: "Envío Gratuito",
    description: "Envío sin costo en compras superiores a $100",
  },
  {
    icon: Shield,
    title: "Calidad Certificada",
    description: "Materiales de primera calidad y acabados profesionales",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            ¿Por Qué Elegirnos?
          </h2>
          <p className="text-pretty text-muted-foreground leading-relaxed">
            Compromiso con la excelencia en cada detalle
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
                <benefit.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
