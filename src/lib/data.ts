import { Product, Category, NavItem } from "./types";

// ─── Products ─────────────────────────────────────────────────────────────────

export const PRODUCTS: Product[] = [
  {
    id: "1",
    slug: "ataraga-silk-blazer-ivory",
    name: "Silk Blazer",
    brand: "ATARAGA",
    price: 1290,
    currency: "USD",
    category: "women",
    subcategory: "blazers",
    description:
      "A refined silk blazer cut in a relaxed silhouette. Crafted from pure mulberry silk, this piece drapes effortlessly and transitions seamlessly from day to evening.",
    details: [
      "100% Mulberry Silk",
      "Relaxed, oversized fit",
      "Single-button closure",
      "Two front patch pockets",
      "Dry clean only",
      "Made in Italy",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=90",
        alt: "Ataraga Silk Blazer Ivory front",
      },
      {
        url: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=90",
        alt: "Ataraga Silk Blazer Ivory detail",
      },
    ],
    variants: [
      { size: "XS", available: true },
      { size: "S", available: true },
      { size: "M", available: true },
      { size: "L", available: false },
      { size: "XL", available: true },
    ],
    tags: ["blazer", "silk", "ivory", "luxury"],
    isNew: true,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 24,
  },
  {
    id: "2",
    slug: "ataraga-cashmere-coat-camel",
    name: "Oversized Cashmere Coat",
    brand: "ATARAGA",
    price: 2490,
    currency: "USD",
    category: "women",
    subcategory: "coats",
    description:
      "An iconic oversized silhouette in pure grade-A cashmere. The epitome of understated luxury, rendered in a warm camel hue that endures season after season.",
    details: [
      "100% Grade-A Cashmere",
      "Oversized silhouette",
      "Double-breasted closure",
      "Belt included",
      "Dry clean only",
      "Made in Scotland",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=90",
        alt: "Cashmere Coat Camel front",
      },
      {
        url: "https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?w=800&q=90",
        alt: "Cashmere Coat Camel side",
      },
    ],
    variants: [
      { size: "XS", available: false },
      { size: "S", available: true },
      { size: "M", available: true },
      { size: "L", available: true },
      { size: "XL", available: false },
    ],
    tags: ["coat", "cashmere", "camel", "luxury"],
    isFeatured: true,
    rating: 4.8,
    reviewCount: 41,
  },
  {
    id: "3",
    slug: "ataraga-linen-trousers-ecru",
    name: "Wide-Leg Linen Trousers",
    brand: "ATARAGA",
    price: 490,
    originalPrice: 680,
    currency: "USD",
    category: "women",
    subcategory: "trousers",
    description:
      "Effortlessly minimal wide-leg trousers in washed Belgian linen. A wardrobe essential that pairs beautifully with both tailored and relaxed pieces.",
    details: [
      "100% Belgian Linen",
      "Wide-leg fit",
      "Elasticated waistband",
      "Side pockets",
      "Machine washable",
      "Made in Portugal",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=90",
        alt: "Wide-Leg Linen Trousers Ecru",
      },
      {
        url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=90",
        alt: "Wide-Leg Linen Trousers detail",
      },
    ],
    variants: [
      { size: "XS", available: true },
      { size: "S", available: true },
      { size: "M", available: true },
      { size: "L", available: true },
      { size: "XL", available: true },
    ],
    tags: ["trousers", "linen", "wide-leg"],
    isSale: true,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 58,
  },
  {
    id: "4",
    slug: "ataraga-silk-slip-dress-black",
    name: "Bias-Cut Silk Slip Dress",
    brand: "ATARAGA",
    price: 890,
    currency: "USD",
    category: "women",
    subcategory: "dresses",
    description:
      "A masterpiece of fluid elegance. This bias-cut slip dress in heavyweight silk charmeuse glides with every movement, creating a sculptural silhouette.",
    details: [
      "100% Silk Charmeuse",
      "Bias-cut construction",
      "Adjustable spaghetti straps",
      "Back slit",
      "Dry clean only",
      "Made in France",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=90",
        alt: "Bias-Cut Silk Slip Dress Black",
      },
      {
        url: "https://images.unsplash.com/photo-1554412933-514a83d2f3c8?w=800&q=90",
        alt: "Bias-Cut Silk Slip Dress Black detail",
      },
    ],
    variants: [
      { size: "XS", available: true },
      { size: "S", available: true },
      { size: "M", available: false },
      { size: "L", available: true },
      { size: "XL", available: false },
    ],
    tags: ["dress", "silk", "black", "evening"],
    isNew: true,
    rating: 4.9,
    reviewCount: 17,
  },
  {
    id: "5",
    slug: "ataraga-merino-turtleneck-charcoal",
    name: "Fine Merino Turtleneck",
    brand: "ATARAGA",
    price: 390,
    currency: "USD",
    category: "men",
    subcategory: "knitwear",
    description:
      "A considered essential in extra-fine merino wool. The refined turtleneck silhouette and ribbed detailing make this a foundational piece for the modern wardrobe.",
    details: [
      "100% Extra-Fine Merino Wool",
      "Slim fit",
      "Ribbed collar, cuffs and hem",
      "Seamless construction",
      "Machine washable (gentle cycle)",
      "Made in Italy",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=800&q=90",
        alt: "Fine Merino Turtleneck Charcoal",
      },
      {
        url: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&q=90",
        alt: "Fine Merino Turtleneck detail",
      },
    ],
    variants: [
      { size: "S", available: true },
      { size: "M", available: true },
      { size: "L", available: true },
      { size: "XL", available: true },
      { size: "XXL", available: false },
    ],
    tags: ["knitwear", "merino", "turtleneck", "men"],
    isFeatured: true,
    rating: 4.8,
    reviewCount: 63,
  },
  {
    id: "6",
    slug: "ataraga-leather-belt-cognac",
    name: "Structured Leather Belt",
    brand: "ATARAGA",
    price: 295,
    currency: "USD",
    category: "accessories",
    subcategory: "belts",
    description:
      "A refined belt in vegetable-tanned full-grain leather. Minimal hardware and clean construction ensure this accessory ages beautifully over time.",
    details: [
      "Full-grain vegetable-tanned leather",
      "Solid brass buckle",
      "3.5cm width",
      "Handmade in Italy",
      "One size (adjustable)",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=90",
        alt: "Structured Leather Belt Cognac",
      },
      {
        url: "https://images.unsplash.com/photo-1624222247344-550b4dcd48d6?w=800&q=90",
        alt: "Structured Leather Belt Cognac detail",
      },
    ],
    variants: [
      { size: "75cm", available: true },
      { size: "80cm", available: true },
      { size: "85cm", available: true },
      { size: "90cm", available: false },
    ],
    tags: ["belt", "leather", "accessories"],
    rating: 4.9,
    reviewCount: 88,
  },
  {
    id: "7",
    slug: "ataraga-wool-coat-midnight",
    name: "Double-Faced Wool Coat",
    brand: "ATARAGA",
    price: 1890,
    currency: "USD",
    category: "men",
    subcategory: "coats",
    description:
      "Masterfully constructed from Italian double-faced wool, this coat requires no lining — the interior is as refined as the exterior. A true investment piece.",
    details: [
      "100% Italian Double-Faced Wool",
      "No lining required",
      "Hidden button closure",
      "Interior chest pocket",
      "Dry clean only",
      "Made in Italy",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1559551409-dadc959f76b8?w=800&q=90",
        alt: "Double-Faced Wool Coat Midnight",
      },
      {
        url: "https://images.unsplash.com/photo-1559551409-dadc959f76b8?w=800&q=90",
        alt: "Double-Faced Wool Coat Midnight back",
      },
    ],
    variants: [
      { size: "S", available: true },
      { size: "M", available: true },
      { size: "L", available: true },
      { size: "XL", available: true },
    ],
    tags: ["coat", "wool", "midnight", "men"],
    isNew: true,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 31,
  },
  {
    id: "8",
    slug: "ataraga-cashmere-scarf-oat",
    name: "Cashmere Scarf",
    brand: "ATARAGA",
    price: 295,
    originalPrice: 390,
    currency: "USD",
    category: "accessories",
    subcategory: "scarves",
    description:
      "Woven in Scotland from the finest two-ply cashmere, this scarf is an exercise in quiet luxury. Generously sized for draping or wrapping.",
    details: [
      "100% Two-Ply Cashmere",
      "200cm × 70cm",
      "Hand-rolled edges",
      "Hand wash cold",
      "Made in Scotland",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=90",
        alt: "Cashmere Scarf Oat",
      },
      {
        url: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800&q=90",
        alt: "Cashmere Scarf Oat draped",
      },
    ],
    variants: [{ size: "One Size", available: true }],
    tags: ["scarf", "cashmere", "accessories"],
    isSale: true,
    rating: 4.7,
    reviewCount: 145,
  },
];

// ─── Categories ───────────────────────────────────────────────────────────────

export const CATEGORIES: Category[] = [
  {
    id: "women",
    slug: "women",
    name: "Women",
    description:
      "Refined pieces for the discerning woman. From fluid silks to structured tailoring.",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=90",
    productCount: 4,
  },
  {
    id: "men",
    slug: "men",
    name: "Men",
    description:
      "Considered essentials for the modern man. Timeless forms, exceptional materials.",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=90",
    productCount: 2,
  },
  {
    id: "accessories",
    slug: "accessories",
    name: "Accessories",
    description:
      "The finishing touch. Crafted objects of enduring beauty and function.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=90",
    productCount: 2,
  },
];

// ─── Navigation ───────────────────────────────────────────────────────────────

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Women",
    href: "/category/women",
    children: [
      { label: "All Women", href: "/category/women" },
      { label: "Blazers", href: "/category/women?sub=blazers" },
      { label: "Coats", href: "/category/women?sub=coats" },
      { label: "Dresses", href: "/category/women?sub=dresses" },
      { label: "Trousers", href: "/category/women?sub=trousers" },
    ],
  },
  {
    label: "Men",
    href: "/category/men",
    children: [
      { label: "All Men", href: "/category/men" },
      { label: "Coats", href: "/category/men?sub=coats" },
      { label: "Knitwear", href: "/category/men?sub=knitwear" },
    ],
  },
  {
    label: "Accessories",
    href: "/category/accessories",
    children: [
      { label: "All Accessories", href: "/category/accessories" },
      { label: "Belts", href: "/category/accessories?sub=belts" },
      { label: "Scarves", href: "/category/accessories?sub=scarves" },
    ],
  },
  { label: "New Arrivals", href: "/category/new" },
  { label: "Sale", href: "/category/sale" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "new") return PRODUCTS.filter((p) => p.isNew);
  if (category === "sale") return PRODUCTS.filter((p) => p.isSale);
  return PRODUCTS.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.isFeatured);
}

export function formatPrice(price: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  }).format(price);
}
