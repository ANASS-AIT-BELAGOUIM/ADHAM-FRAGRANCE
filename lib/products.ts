import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "p1",
    slug: "ambre-imperial",
    name: "Ambre Imperial",
    category: "Mixte",
    shortDescription: "Un ambre lumineux, epice et profond pour les amateurs de signatures memorables.",
    longDescription: "Ambre Imperial marie la chaleur de l'ambre dore, la rondeur de la vanille et un sillage boise raffine. Une creation ideale pour celles et ceux qui recherchent un parfum opulent mais maitrise.",
    price: 420,
    sizes: [
      { label: "50 ml", price: 420 },
      { label: "100 ml", price: 690 },
    ],
    notes: ["Ambre", "Vanille", "Bois de santal"],
    image: "/products/ambre-imperial.svg",
    featured: true,
    bestSeller: true,
    popularity: 98,
  },
  {
    id: "p2",
    slug: "rose-velours",
    name: "Rose Velours",
    category: "Femme",
    shortDescription: "Une rose elegante enveloppee de muscs blancs et de fruits veloutes.",
    longDescription: "Rose Velours revele une ouverture petillante suivie d'un coeur floral somptueux. Sa base musquee laisse une impression chic, douce et ultra feminine.",
    price: 390,
    sizes: [
      { label: "50 ml", price: 390 },
      { label: "100 ml", price: 640 },
    ],
    notes: ["Rose", "Litchi", "Musc blanc"],
    image: "/products/rose-velours.svg",
    featured: true,
    bestSeller: false,
    popularity: 90,
  },
  {
    id: "p3",
    slug: "oud-nocturne",
    name: "Oud Nocturne",
    category: "Homme",
    shortDescription: "Un oud sombre et noble nuance de cuir et de safran.",
    longDescription: "Oud Nocturne affirme une masculinite elegante avec une presence rare. Son melange de safran, cuir et oud cree une aura profonde et luxueuse.",
    price: 460,
    sizes: [
      { label: "50 ml", price: 460 },
      { label: "100 ml", price: 760 },
    ],
    notes: ["Oud", "Safran", "Cuir"],
    image: "/products/oud-nocturne.svg",
    featured: false,
    bestSeller: true,
    popularity: 96,
  },
  {
    id: "p4",
    slug: "fleur-de-lune",
    name: "Fleur de Lune",
    category: "Femme",
    shortDescription: "Une floralite aerienne avec une touche poudree et lumineuse.",
    longDescription: "Fleur de Lune evoque une feminite moderne et sereine. Ses accords de jasmin, iris et vanille douce s'ouvrent sur une sensation propre et delicatement poudree.",
    price: 360,
    sizes: [
      { label: "50 ml", price: 360 },
      { label: "100 ml", price: 590 },
    ],
    notes: ["Jasmin", "Iris", "Vanille"],
    image: "/products/fleur-de-lune.svg",
    featured: true,
    bestSeller: false,
    popularity: 84,
  },
  {
    id: "p5",
    slug: "cuir-solaire",
    name: "Cuir Solaire",
    category: "Homme",
    shortDescription: "Un cuir lumineux adouci par la feve tonka et des bois ambres.",
    longDescription: "Cuir Solaire s'ouvre sur une energie epicee puis se pose sur un cuir souple et chaud. La tonka apporte un confort addictif qui prolonge le sillage.",
    price: 430,
    sizes: [
      { label: "50 ml", price: 430 },
      { label: "100 ml", price: 710 },
    ],
    notes: ["Cuir", "Feve tonka", "Bois ambres"],
    image: "/products/cuir-solaire.svg",
    featured: false,
    bestSeller: true,
    popularity: 92,
  },
  {
    id: "p6",
    slug: "musc-blanc-premium",
    name: "Musc Blanc Premium",
    category: "Mixte",
    shortDescription: "Une purete musquee chic, propre et enveloppante pour tous les jours.",
    longDescription: "Musc Blanc Premium est pense pour celles et ceux qui aiment les sillages discrets mais raffines. Il habille la peau d'un voile cotonneux et moderne.",
    price: 340,
    sizes: [
      { label: "50 ml", price: 340 },
      { label: "100 ml", price: 560 },
    ],
    notes: ["Musc blanc", "Aldehydes", "Cachemire"],
    image: "/products/musc-blanc-premium.svg",
    featured: false,
    bestSeller: false,
    popularity: 80,
  },
  {
    id: "p7",
    slug: "jardin-dor",
    name: "Jardin d'Or",
    category: "Mixte",
    shortDescription: "Des agrumes et fleurs blanches sur un fond dore et lumineux.",
    longDescription: "Jardin d'Or capture une elegance solaire. L'eclat de la bergamote se fond dans un bouquet raffine de fleur d'oranger et de bois clairs.",
    price: 410,
    sizes: [
      { label: "50 ml", price: 410 },
      { label: "100 ml", price: 670 },
    ],
    notes: ["Bergamote", "Fleur d'oranger", "Cedar"],
    image: "/products/jardin-dor.svg",
    featured: true,
    bestSeller: true,
    popularity: 95,
  },
  {
    id: "p8",
    slug: "nuit-de-jasmin",
    name: "Nuit de Jasmin",
    category: "Femme",
    shortDescription: "Une sensualite florale intense, elegante et addictive.",
    longDescription: "Nuit de Jasmin offre un coeur floral envoutant, accompagne d'une base ambree veloutee. Ideal pour les soirees et les grandes occasions.",
    price: 440,
    sizes: [
      { label: "50 ml", price: 440 },
      { label: "100 ml", price: 720 },
    ],
    notes: ["Jasmin sambac", "Ambre", "Patchouli"],
    image: "/products/nuit-de-jasmin.svg",
    featured: false,
    bestSeller: true,
    popularity: 94,
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts() {
  return products.filter((product) => product.featured);
}

export function getBestSellerProducts() {
  return products.filter((product) => product.bestSeller);
}

export function getRelatedProducts(slug: string, category: Product["category"]) {
  return products
    .filter((product) => product.slug !== slug && product.category === category)
    .slice(0, 3);
}
