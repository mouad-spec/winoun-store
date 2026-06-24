// ─────────────────────────────────────────────────────────────
// winoun — Core domain types
// ─────────────────────────────────────────────────────────────

export type CategorySlug =
  | 'makeup'
  | 'perfumes'
  | 'skincare'
  | 'haircare'
  | 'gift-sets'
  | 'new-arrivals';

export interface Category {
  id: string;
  name: string;
  slug: CategorySlug;
  tagline: string;
  description: string;
  image: string;
  /** Lucide icon name used for nav menus */
  icon: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  /** Short positioning line shown on cards */
  tagline: string;
  /** Long-form heritage / story copy (supports multiple paragraphs) */
  story: string[];
  founded: string;
  origin: string;
  logoText: string;
  heroImage: string;
  accentColor: string;
  featured: boolean;
}

export interface ProductVariant {
  id: string;
  /** e.g. "50ml", "Shade 02 — Rosé", "Travel size" */
  name: string;
  type: 'size' | 'shade' | 'set';
  price: number;
  /** hex swatch for shade variants */
  swatch?: string;
  inStock: boolean;
  stock: number;
}

export interface ProductImage {
  url: string;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brandSlug: string;
  category: CategorySlug;
  /** Additional categories a product can surface in */
  collections: string[];
  subtitle: string;
  description: string;
  /** Bullet "notes" — fragrance notes or hero benefits */
  notes: string[];
  ingredients: string;
  howToUse: string;
  price: number;
  compareAtPrice?: number;
  currency: 'USD';
  images: ProductImage[];
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  stock: number;
  sku: string;
  tags: string[];
  badges: ProductBadge[];
  isBestSeller: boolean;
  isNewArrival: boolean;
  isFeatured: boolean;
  /** ISO date — used for "new" sorting and flash sale windows */
  releasedAt: string;
}

export type ProductBadge =
  | 'Bestseller'
  | 'New'
  | 'Limited Edition'
  | 'Award Winner'
  | 'Clean'
  | 'Vegan'
  | 'Sale';

export interface Review {
  id: string;
  productId: string;
  author: string;
  verified: boolean;
  rating: number;
  title: string;
  body: string;
  date: string;
  helpful: number;
  /** review moderation state for the admin panel */
  status: 'published' | 'pending' | 'flagged';
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  /** Markdown-ish body rendered as paragraphs / headings */
  content: BlogBlock[];
  category: 'Makeup Tips' | 'Fragrance Guide' | 'Skincare' | 'Rituals' | 'Behind the Maison';
  author: string;
  authorRole: string;
  cover: string;
  readingTime: number;
  publishedAt: string;
  tags: string[];
  featured: boolean;
}

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'list'; items: string[] };

// ── Commerce ──────────────────────────────────────────────────

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface HydratedCartItem extends CartItem {
  product: Product;
  variant: ProductVariant;
  lineTotal: number;
}

export interface Coupon {
  code: string;
  description: string;
  type: 'percentage' | 'fixed' | 'shipping';
  value: number;
  minSpend?: number;
  active: boolean;
  expiresAt: string;
  usageCount: number;
}

export interface ShippingMethod {
  id: string;
  name: string;
  description: string;
  price: number;
  eta: string;
}

export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export interface OrderLine {
  productName: string;
  variantName: string;
  quantity: number;
  price: number;
  image: string;
}

export interface Order {
  id: string;
  number: string;
  customer: string;
  email: string;
  date: string;
  status: OrderStatus;
  total: number;
  items: OrderLine[];
  shippingMethod: string;
  trackingNumber?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar: string;
  joinedAt: string;
  orders: number;
  lifetimeValue: number;
  tier: 'Insider' | 'Connoisseur' | 'Maison Privée';
  status: 'active' | 'vip' | 'dormant';
}

export type SortOption =
  | 'featured'
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'bestselling';

export interface ProductFilters {
  categories: string[];
  brands: string[];
  priceMin: number;
  priceMax: number;
  rating: number;
  search: string;
  sort: SortOption;
  onSale: boolean;
  inStock: boolean;
}
