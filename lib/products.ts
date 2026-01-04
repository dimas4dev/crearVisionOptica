export type Product = {
  id: string
  slug: string
  name: string
  category: "sol" | "optica"
  shape: "redonda" | "cuadrada" | "aviador" | "cat-eye" | "rectangular" | "oversized"
  colors: string[]
  price: number
  images: string[]
  description: string
  features: string[]
  isBestSeller: boolean
  material: string
  tryOnAsset: string
}

export const products: Product[] = [
  {
    id: "1",
    slug: "solaris-black",
    name: "Solaris Black",
    category: "sol",
    shape: "aviador",
    colors: ["Negro", "Dorado", "Plateado"],
    price: 189,
    images: ["/aviator-sunglasses-black-frame-gold-details.jpg", "/aviator-sunglasses-side-view.jpg", "/aviator-sunglasses-folded.jpg"],
    description: "Gafas aviador clásicas con protección UV400 y lentes polarizadas premium.",
    features: ["Protección UV400", "Lentes polarizadas", "Marco de metal premium", "Bisagras flexibles"],
    isBestSeller: true,
    material: "Metal",
    tryOnAsset: "/assets/try-on/solaris-black.png",
  },
  {
    id: "2",
    slug: "aurora-cat-eye",
    name: "Aurora Cat Eye",
    category: "sol",
    shape: "cat-eye",
    colors: ["Carey", "Negro", "Rosa"],
    price: 165,
    images: ["/cat-eye-sunglasses-tortoise-frame.jpg", "/cat-eye-sunglasses-side-angle.jpg", "/cat-eye-sunglasses-detail.jpg"],
    description: "Diseño cat-eye elegante perfecto para un look sofisticado.",
    features: ["Acetato italiano", "UV400", "Diseño femenino", "Lentes degradados"],
    isBestSeller: true,
    material: "Acetato",
    tryOnAsset: "/assets/try-on/aurora-cat-eye.png",
  },
  {
    id: "3",
    slug: "neo-round",
    name: "Neo Round",
    category: "optica",
    shape: "redonda",
    colors: ["Negro mate", "Carey", "Transparente"],
    price: 145,
    images: ["/round-optical-glasses-black-matte-frame.jpg", "/round-glasses-front-view.jpg", "/round-glasses-side-view.jpg"],
    description: "Monturas redondas minimalistas para un estilo intelectual moderno.",
    features: ["Ultra ligero", "Titanio flexible", "Anti-reflejo", "Ajuste universal"],
    isBestSeller: true,
    material: "Titanio",
    tryOnAsset: "/assets/try-on/neo-round.png",
  },
  {
    id: "4",
    slug: "vista-rectangular",
    name: "Vista Rectangular",
    category: "optica",
    shape: "rectangular",
    colors: ["Negro", "Azul", "Gris"],
    price: 135,
    images: ["/rectangular-optical-glasses-black-frame.jpg", "/rectangular-glasses-professional.jpg", "/rectangular-glasses-detail.jpg"],
    description: "Marco rectangular clásico ideal para uso diario y profesional.",
    features: ["Marco TR90", "Ligero y duradero", "Filtro luz azul", "Puente ajustable"],
    isBestSeller: false,
    material: "TR90",
    tryOnAsset: "/assets/try-on/vista-rectangular.png",
  },
  {
    id: "5",
    slug: "sunset-square",
    name: "Sunset Square",
    category: "sol",
    shape: "cuadrada",
    colors: ["Negro", "Carey claro", "Verde"],
    price: 175,
    images: ["/square-sunglasses-black-frame-modern.jpg", "/square-sunglasses-acetate.jpg", "/square-sunglasses-lifestyle.jpg"],
    description: "Gafas cuadradas modernas con lentes de alta calidad.",
    features: ["Acetato premium", "Lentes CR-39", "UV400", "Estuche incluido"],
    isBestSeller: true,
    material: "Acetato",
    tryOnAsset: "/assets/try-on/sunset-square.png",
  },
  {
    id: "6",
    slug: "elegance-oversized",
    name: "Elegance Oversized",
    category: "sol",
    shape: "oversized",
    colors: ["Negro", "Carey", "Burgundy"],
    price: 195,
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    description: "Gafas oversized para máxima cobertura y estilo glamoroso.",
    features: ["Extra cobertura UV", "Acetato italiano", "Bisagras premium", "Diseño exclusivo"],
    isBestSeller: false,
    material: "Acetato",
    tryOnAsset: "/assets/try-on/elegance-oversized.png",
  },
  {
    id: "7",
    slug: "sport-wrap",
    name: "Sport Wrap",
    category: "sol",
    shape: "rectangular",
    colors: ["Negro", "Azul", "Rojo"],
    price: 155,
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    description: "Gafas deportivas con ajuste envolvente para máxima protección.",
    features: ["Lentes polarizadas", "Anti-deslizante", "Resistente al impacto", "Ventilación lateral"],
    isBestSeller: false,
    material: "TR90",
    tryOnAsset: "/assets/try-on/sport-wrap.png",
  },
  {
    id: "8",
    slug: "classic-wayfarer",
    name: "Classic Wayfarer",
    category: "sol",
    shape: "cuadrada",
    colors: ["Negro", "Carey", "Azul cristal"],
    price: 169,
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    description: "El clásico atemporal que nunca pasa de moda.",
    features: ["Diseño icónico", "UV400", "Acetato duradero", "Unisex"],
    isBestSeller: true,
    material: "Acetato",
    tryOnAsset: "/assets/try-on/classic-wayfarer.png",
  },
  {
    id: "9",
    slug: "minimal-optic",
    name: "Minimal Optic",
    category: "optica",
    shape: "redonda",
    colors: ["Dorado", "Plateado", "Oro rosa"],
    price: 158,
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    description: "Monturas minimalistas con marco ultra delgado.",
    features: ["Marco fino", "Titanio puro", "Sin tornillos", "Peso pluma"],
    isBestSeller: false,
    material: "Titanio",
    tryOnAsset: "/assets/try-on/minimal-optic.png",
  },
  {
    id: "10",
    slug: "geo-hexagon",
    name: "Geo Hexagon",
    category: "sol",
    shape: "redonda",
    colors: ["Dorado", "Negro", "Plata"],
    price: 182,
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    description: "Diseño geométrico hexagonal para un look único y moderno.",
    features: ["Forma hexagonal", "Metal premium", "Lentes espejadas", "Estilo vanguardista"],
    isBestSeller: false,
    material: "Metal",
    tryOnAsset: "/assets/try-on/geo-hexagon.png",
  },
  {
    id: "11",
    slug: "executive-reader",
    name: "Executive Reader",
    category: "optica",
    shape: "rectangular",
    colors: ["Negro", "Tortuga", "Gris oscuro"],
    price: 142,
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    description: "Gafas ejecutivas con diseño profesional y elegante.",
    features: ["Diseño clásico", "Marco resistente", "Bisagras reforzadas", "Acabado premium"],
    isBestSeller: false,
    material: "Acetato",
    tryOnAsset: "/assets/try-on/executive-reader.png",
  },
  {
    id: "12",
    slug: "retro-pilot",
    name: "Retro Pilot",
    category: "sol",
    shape: "aviador",
    colors: ["Dorado verde", "Plateado azul", "Bronce"],
    price: 198,
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    description: "Gafas piloto retro con lentes de cristal mineral auténtico.",
    features: ["Cristal mineral", "Marco doble puente", "Estilo vintage", "Acabado antiguo"],
    isBestSeller: true,
    material: "Metal",
    tryOnAsset: "/assets/try-on/retro-pilot.png",
  },
]

export const categories = [
  {
    id: "sol",
    name: "Gafas de Sol",
    slug: "sol",
    description: "Protección y estilo para cada ocasión",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: "optica",
    name: "Gafas Ópticas",
    slug: "optica",
    description: "Claridad visual con diseño contemporáneo",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: "deportivas",
    name: "Deportivas",
    slug: "deportivas",
    description: "Rendimiento y protección para tus actividades",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: "premium",
    name: "Colección Premium",
    slug: "premium",
    description: "Diseños exclusivos de alta gama",
    image: "/placeholder.svg?height=400&width=400",
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.isBestSeller)
}

export function getRecommendedProducts(currentProductId: string, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== currentProductId)
    .sort(() => Math.random() - 0.5)
    .slice(0, limit)
}
