import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "¿Cómo funciona el probador virtual?",
    answer:
      "Nuestro probador virtual utiliza tecnología de reconocimiento facial para superponer las gafas en tiempo real. Solo necesitas permitir el acceso a tu cámara y seleccionar el modelo que deseas probar. Es rápido, fácil y muy preciso.",
  },
  {
    question: "¿Todas las gafas tienen protección UV?",
    answer:
      "Sí, todas nuestras gafas de sol cuentan con protección UV400, que bloquea el 100% de los rayos UVA y UVB. La protección de tus ojos es nuestra prioridad.",
  },
  {
    question: "¿Cuál es el tiempo de entrega?",
    answer:
      "El tiempo de entrega estándar es de 3-5 días hábiles para envíos nacionales. Ofrecemos envío gratuito en compras superiores a $100.",
  },
  {
    question: "¿Puedo devolver o cambiar mis gafas?",
    answer:
      "Sí, aceptamos devoluciones y cambios dentro de los primeros 30 días de la compra, siempre que el producto esté en perfectas condiciones y con su empaque original.",
  },
  {
    question: "¿Las gafas ópticas vienen con graduación?",
    answer:
      "Las monturas ópticas se venden sin graduación. Puedes llevarlas a tu óptica de confianza para instalar lentes con tu prescripción específica.",
  },
  {
    question: "¿Ofrecen garantía?",
    answer:
      "Sí, todos nuestros productos cuentan con 2 años de garantía contra defectos de fabricación. Esto cubre defectos en materiales y mano de obra, pero no incluye daños por uso indebido.",
  },
]

export function FAQSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Preguntas Frecuentes
          </h2>
          <p className="text-pretty text-muted-foreground leading-relaxed">
            Todo lo que necesitas saber sobre nuestros productos y servicios
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-foreground">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
