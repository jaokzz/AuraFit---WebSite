import type { Product } from "@/types/product"

const UNSPLASH = (query: string, w = 800, h = 1000) =>
  `https://images.unsplash.com/photo-${query}?w=${w}&h=${h}&fit=crop&q=80`

// Verified editorial IDs (feminine aesthetic, neutral/beige tones)
const F1 = "1637315041242-b7684c2b1bcf" // woman white crop top, studio
const F2 = "1653317355533-e3fef872a59c" // woman leaning against wall, neutral
const F3 = "1647628632602-99542ede0930" // woman on wooden floor, editorial studio
const F4 = "1666024148453-f348bd1a95ea" // woman posing in athletic wear
const F5 = "1646909876562-9a00dab98e65" // woman sports bra minimal background
const F6 = "1727314076961-8290150b90cc" // woman sports bra, professional studio lighting
const F7 = "1591343396439-33c6b5dcbce9" // woman in white tank raising hands (yoga)
const F8 = "1767605785194-dfc2c64635cb" // woman meditating in yoga pose
const F9 = "1614181861684-f91fed70c192" // woman white tank top, minimal
const F10 = "1590042143662-7cba10c44773" // woman white tank minimal background
const F11 = "1628271540314-fac00554e2e7" // woman white sports bra, floor

// Masculine / kept for product pages only
const M1 = "1526506118085-60ce8714f8c5" // man workout
const M2 = "1517836357463-d25dfeac3438" // man athletic

export const products: Product[] = [
  {
    id: "1",
    slug: "top-vanilla-ice",
    name: "Top Vanilla Ice",
    shortDescription: "Sutiã esportivo de alto impacto com alças cruzadas e tecido sculpt.",
    description:
      "O Top Vanilla Ice foi desenvolvido para quem busca performance sem abrir mão da elegância. Tecido Sculpt de segunda geração com compressão inteligente, alças cruzadas reguláveis e bojo removível. Perfeito para treinos de alto impacto ou sessões de yoga.",
    price: 189.9,
    originalPrice: 229.9,
    category: "tops",
    gender: "feminino",
    sizes: ["PP", "P", "M", "G", "GG"],
    colors: [
      { name: "Off-white", hex: "#E8E2D5", images: [UNSPLASH(F1), UNSPLASH(F9)] },
      { name: "Sage", hex: "#8FAF9A", images: [UNSPLASH(F2), UNSPLASH(F10)] },
    ],
    images: [UNSPLASH(F1), UNSPLASH(F9), UNSPLASH(F2)],
    tags: ["bestseller", "alto-impacto", "bojo"],
    featured: true,
    isNew: true,
    composition: "78% Poliamida, 22% Elastano",
    care: ["Lavar à mão ou máquina delicado", "Não usar alvejante", "Secar à sombra", "Não torcer"],
  },
  {
    id: "2",
    slug: "legging-refugio",
    name: "Legging Refúgio",
    shortDescription: "Legging sculpt de cintura alta com efeito compressão e bolso lateral.",
    description:
      "A Legging Refúgio é peça-chave da coleção inverno. Tecido termoflex com 4-way stretch, cintura alta modeladora, bolso lateral funcional e costura flat para conforto máximo. Do aquecimento à rua.",
    price: 259.9,
    category: "leggings",
    gender: "feminino",
    sizes: ["PP", "P", "M", "G", "GG"],
    colors: [
      { name: "Preto", hex: "#0A0A0A", images: [UNSPLASH(F3), UNSPLASH(F11)] },
      { name: "Off-white", hex: "#E8E2D5", images: [UNSPLASH(F1), UNSPLASH(F9)] },
      { name: "Floresta", hex: "#1F4035", images: [UNSPLASH(F5), UNSPLASH(F6)] },
    ],
    images: [UNSPLASH(F3), UNSPLASH(F11), UNSPLASH(F5)],
    tags: ["bestseller", "termoflex", "inverno"],
    featured: true,
    isNew: false,
    composition: "82% Poliamida, 18% Elastano",
    care: ["Lavar à mão", "Água fria", "Não centrifugar", "Secar à sombra"],
  },
  {
    id: "3",
    slug: "cropped-energy",
    name: "Cropped Energy",
    shortDescription: "Top cropped manga longa com tecido dry-fit e recortes anatômicos.",
    description:
      "Cropped manga longa com tecnologia dry-fit de absorção rápida. Recortes laterais ventilados, ajuste body-fit e proteção UV50+. Ideal para corrida e funcional.",
    price: 169.9,
    category: "tops",
    gender: "feminino",
    sizes: ["P", "M", "G", "GG"],
    colors: [
      { name: "Verde Aura", hex: "#1F4035", images: [UNSPLASH(F6), UNSPLASH(F5)] },
      { name: "Preto", hex: "#0A0A0A", images: [UNSPLASH(F4), UNSPLASH(F3)] },
      { name: "Branco", hex: "#FAFAF7", images: [UNSPLASH(F10), UNSPLASH(F9)] },
    ],
    images: [UNSPLASH(F6), UNSPLASH(F4), UNSPLASH(F10)],
    tags: ["dry-fit", "UV50", "running"],
    featured: true,
    isNew: true,
    composition: "92% Poliéster, 8% Elastano",
    care: ["Máquina até 30°C", "Não usar amaciante", "Secar à sombra"],
  },
  {
    id: "4",
    slug: "conjunto-lifestyle-masc",
    name: "Conjunto Lifestyle Masc.",
    shortDescription: "Camiseta e short de treino com tecido leve e performance total.",
    description:
      "Conjunto masculino desenvolvido para quem treina com estilo. Camiseta dry-cool com caimento perfeito e short funcional com bolso embutido e forro interno.",
    price: 349.9,
    originalPrice: 399.9,
    category: "conjuntos",
    gender: "masculino",
    sizes: ["P", "M", "G", "GG"],
    colors: [
      { name: "Preto", hex: "#0A0A0A", images: [UNSPLASH(M1), UNSPLASH(M2)] },
      { name: "Cinza Chumbo", hex: "#4A4A4A", images: [UNSPLASH(M2), UNSPLASH(M1)] },
    ],
    images: [UNSPLASH(M1), UNSPLASH(M2), UNSPLASH(M1)],
    tags: ["masculino", "conjunto", "lifestyle"],
    featured: false,
    isNew: false,
    composition: "Camiseta: 100% Poliéster | Short: 88% Poliamida, 12% Elastano",
    care: ["Lavar separado na primeira vez", "Máquina delicado", "Não torcer"],
  },
  {
    id: "5",
    slug: "short-run-feminino",
    name: "Short Run Feminino",
    shortDescription: "Short de corrida com bolso invisível e cintura elástica premium.",
    description:
      "Desenvolvido para alta performance em corridas e treinos funcionais. Tecido ultralight com 4-way stretch, bolso traseiro com zíper invisível e cintura alta elástica.",
    price: 149.9,
    category: "shorts",
    gender: "feminino",
    sizes: ["PP", "P", "M", "G"],
    colors: [
      { name: "Rosa Quartz", hex: "#D4A5A5", images: [UNSPLASH(F10), UNSPLASH(F7)] },
      { name: "Preto", hex: "#0A0A0A", images: [UNSPLASH(F2), UNSPLASH(F11)] },
    ],
    images: [UNSPLASH(F10), UNSPLASH(F7), UNSPLASH(F2)],
    tags: ["running", "ultralight", "4-way-stretch"],
    featured: false,
    isNew: true,
  },
  {
    id: "6",
    slug: "jaqueta-refugio",
    name: "Jaqueta Refúgio",
    shortDescription: "Jaqueta softshell com isolamento térmico e corte alongado.",
    description:
      "A peça centerpiece da coleção inverno. Softshell de alta performance com isolamento de ar, corte alongado slim, zíper YKK e dois bolsos laterais com zíper.",
    price: 489.9,
    category: "jaquetas",
    gender: "unissex",
    sizes: ["P", "M", "G", "GG"],
    colors: [
      { name: "Floresta", hex: "#1F4035", images: [UNSPLASH(F4), UNSPLASH(F3)] },
      { name: "Preto", hex: "#0A0A0A", images: [UNSPLASH(F3), UNSPLASH(F6)] },
    ],
    images: [UNSPLASH(F4), UNSPLASH(F3), UNSPLASH(F6)],
    tags: ["inverno", "softshell", "termico"],
    featured: true,
    isNew: false,
    composition: "100% Poliéster reciclado",
    care: ["Lavar à máquina delicado", "Não torcer", "Secar ao ar"],
  },
  {
    id: "7",
    slug: "conjunto-yoga-feminino",
    name: "Conjunto Yoga Premium",
    shortDescription: "Top + legging de yoga com tecido butter-soft e compressão leve.",
    description:
      "O conjunto ideal para práticas de yoga e pilates. Tecido butter-soft de nova geração — macio como manteiga, com toque de segunda pele. Compressão leve e confortável.",
    price: 399.9,
    category: "conjuntos",
    gender: "feminino",
    sizes: ["PP", "P", "M", "G", "GG"],
    colors: [
      { name: "Nude", hex: "#E8E2D5", images: [UNSPLASH(F7), UNSPLASH(F8)] },
      { name: "Lavanda", hex: "#C3B8D8", images: [UNSPLASH(F8), UNSPLASH(F5)] },
    ],
    images: [UNSPLASH(F7), UNSPLASH(F8), UNSPLASH(F5)],
    tags: ["yoga", "pilates", "butter-soft"],
    featured: false,
    isNew: true,
    composition: "72% Nylon, 28% Elastano",
    care: ["Apenas lavar à mão", "Água fria", "Não usar secadora"],
  },
  {
    id: "8",
    slug: "regata-dry-masc",
    name: "Regata Dry Masc.",
    shortDescription: "Regata masculina dry-fit com recortes ventilados e caimento slim.",
    description:
      "Regata masculina de alta performance com tecnologia dry-fit avançada. Recortes nas laterais para máxima ventilação, caimento slim e proteção UV50+.",
    price: 129.9,
    category: "tops",
    gender: "masculino",
    sizes: ["P", "M", "G", "GG"],
    colors: [
      { name: "Verde Aura", hex: "#1F4035", images: [UNSPLASH(M2), UNSPLASH(M1)] },
      { name: "Preto", hex: "#0A0A0A", images: [UNSPLASH(M1), UNSPLASH(M2)] },
      { name: "Off-white", hex: "#E8E2D5", images: [UNSPLASH(M2), UNSPLASH(M1)] },
    ],
    images: [UNSPLASH(M2), UNSPLASH(M1), UNSPLASH(M2)],
    tags: ["masculino", "dry-fit", "UV50"],
    featured: false,
    isNew: false,
    composition: "100% Poliéster dry-fit",
    care: ["Máquina até 40°C", "Não usar amaciante"],
  },
  {
    id: "9",
    slug: "top-sculpt-cinto",
    name: "Top Sculpt Cinto",
    shortDescription: "Bustier com cinto embutido e detalhe em recorte geométrico.",
    description:
      "Top diferenciado com detalhe de cinto embutido e recorte geométrico nas costas. Bojo removível, alças finas e tecido sculpt modelador para um visual fashion no treino.",
    price: 219.9,
    category: "tops",
    gender: "feminino",
    sizes: ["PP", "P", "M", "G"],
    colors: [
      { name: "Preto", hex: "#0A0A0A", images: [UNSPLASH(F9), UNSPLASH(F11)] },
      { name: "Café", hex: "#6B4226", images: [UNSPLASH(F11), UNSPLASH(F10)] },
    ],
    images: [UNSPLASH(F9), UNSPLASH(F10), UNSPLASH(F11)],
    tags: ["fashion", "bustier", "editorial"],
    featured: false,
    isNew: true,
    composition: "80% Poliamida, 20% Elastano",
  },
  {
    id: "10",
    slug: "calca-cargo-workout",
    name: "Calça Cargo Workout",
    shortDescription: "Calça cargo funcional com 6 bolsos e tecido stretch de alta compressão.",
    description:
      "A fusão entre streetwear e performance. Calça cargo com 6 bolsos funcionais, tecido stretch bi-direcional e caimento relaxed. Do ginásio à rua sem mudar de roupa.",
    price: 319.9,
    category: "leggings",
    gender: "unissex",
    sizes: ["P", "M", "G", "GG"],
    colors: [
      { name: "Verde Militar", hex: "#3D5A3A", images: [UNSPLASH(F5), UNSPLASH(F4)] },
      { name: "Preto", hex: "#0A0A0A", images: [UNSPLASH(F6), UNSPLASH(F3)] },
    ],
    images: [UNSPLASH(F5), UNSPLASH(F6), UNSPLASH(F4)],
    tags: ["cargo", "streetwear", "unissex"],
    featured: true,
    isNew: false,
    composition: "68% Poliéster, 28% Nylon, 4% Elastano",
    care: ["Máquina delicado", "Água fria", "Secar à sombra"],
  },
]

export const getFeaturedProducts = () => products.filter((p) => p.featured)
export const getNewProducts = () => products.filter((p) => p.isNew)
export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug)
export const getProductsByCategory = (category: string) =>
  products.filter((p) => p.category === category)
