// ─── Product Types ──────────────────────────────────────────────────────────

export interface ProductImage {
  url: string;
  alt: string;
}

export interface ProductVariant {
  size: string;
  available: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  currency: string;
  category: string;
  subcategory: string;
  description: string;
  details: string[];
  images: ProductImage[];
  variants: ProductVariant[];
  tags: string[];
  isNew?: boolean;
  isSale?: boolean;
  isFeatured?: boolean;
  rating: number;
  reviewCount: number;
}

// ─── Cart Types ───────────────────────────────────────────────────────────────

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// ─── Category Types ───────────────────────────────────────────────────────────

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

// ─── Navigation Types ─────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

// ─── Filter Types ─────────────────────────────────────────────────────────────

export type SortOption =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "bestselling";

export interface FilterState {
  category: string;
  priceRange: [number, number];
  sizes: string[];
  sort: SortOption;
}
