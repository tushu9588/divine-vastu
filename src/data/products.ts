export type ProductCategory =
  | "Pyramid"
  | "Plate"
  | "Hilix"
  | "Lingam"
  | "Crystal"
  | "Voltex"
  | "Swastik"
  | "Ratan Set"
  | "Marma"
  | "Others";

export type Product = {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  imageUrl?: string | null;
  inStock: boolean;
  featured?: boolean;
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Pyramid",
  "Plate",
  "Hilix",
  "Lingam",
  "Crystal",
  "Voltex",
  "Swastik",
  "Ratan Set",
  "Marma",
  "Others",
];

export const products: Product[] = [
  {
    id: 1,
    name: "Vastu Copper Pyramid",
    category: "Pyramid",
    price: 551,
    description:
      "A compact copper pyramid for balancing energy in homes, shops, offices, and sacred corners.",
    imageUrl: null,
    inStock: true,
    featured: true,
  },
  {
    id: 2,
    name: "Nine Pyramid Vastu Plate",
    category: "Plate",
    price: 1100,
    description:
      "A traditional nine-pyramid plate used for Vastu corrections and positive energy alignment.",
    imageUrl: null,
    inStock: true,
    featured: true,
  },
  {
    id: 3,
    name: "Crystal Shree Yantra",
    category: "Crystal",
    price: 2100,
    description:
      "A clear crystal Shree Yantra for meditation spaces, prayer rooms, and prosperity rituals.",
    imageUrl: null,
    inStock: true,
    featured: true,
  },
  {
    id: 4,
    name: "Narmadeshwar Shivling",
    category: "Lingam",
    price: 1500,
    description:
      "A naturally formed sacred Shivling selected for daily worship and spiritual grounding.",
    imageUrl: null,
    inStock: true,
    featured: true,
  },
  {
    id: 5,
    name: "Copper Swastik Energizer",
    category: "Swastik",
    price: 751,
    description:
      "A copper Swastik energizer for entrances, puja spaces, and auspicious home decor.",
    imageUrl: null,
    inStock: true,
    featured: true,
  },
  {
    id: 6,
    name: "Vastu Crystal Ball Set",
    category: "Crystal",
    price: 1250,
    description:
      "A set of polished crystal balls for enhancing clarity, calmness, and balanced room energy.",
    imageUrl: null,
    inStock: true,
    featured: true,
  },
  {
    id: 7,
    name: "Ratan Set for Vastu Remedy",
    category: "Ratan Set",
    price: 3100,
    description:
      "A curated ratan set prepared for traditional Vastu and spiritual remedy practices.",
    imageUrl: null,
    inStock: true,
    featured: true,
  },
  {
    id: 8,
    name: "Energy Voltex Disc",
    category: "Voltex",
    price: 899,
    description:
      "A practical energy disc for focused Vastu placement in homes and workspaces.",
    imageUrl: null,
    inStock: true,
    featured: true,
  },
  {
    id: 9,
    name: "Marma Healing Plate",
    category: "Marma",
    price: 1800,
    description:
      "A spiritual wellness plate selected for energy work, focus, and mindful routines.",
    imageUrl: null,
    inStock: true,
  },
  {
    id: 10,
    name: "Helix Energy Harmonizer",
    category: "Hilix",
    price: 1350,
    description:
      "A helix-style harmonizer for supporting balanced flow in compact residential and office spaces.",
    imageUrl: null,
    inStock: false,
  },
];

export function getProductById(id: number) {
  return products.find((product) => product.id === id);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter(
      (item) =>
        item.id !== product.id &&
        item.inStock &&
        item.category === product.category,
    )
    .slice(0, limit);
}
