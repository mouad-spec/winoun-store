import type { Product, ProductFilters, SortOption } from '@/types';
import { products } from './products';

export * from './categories';
export * from './brands';
export * from './products';
export * from './reviews';
export * from './testimonials';
export * from './commerce';
export * from './blog';
export * from './admin';

export const sortLabels: Record<SortOption, string> = {
  featured: 'Featured',
  newest: 'Newest',
  bestselling: 'Best Selling',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  rating: 'Top Rated',
};

function sortProducts(list: Product[], sort: SortOption): Product[] {
  const copy = [...list];
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return copy.sort((a, b) => +new Date(b.releasedAt) - +new Date(a.releasedAt));
    case 'bestselling':
      return copy.sort((a, b) => b.reviewCount - a.reviewCount);
    default:
      return copy.sort(
        (a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating,
      );
  }
}

export function filterProducts(filters: Partial<ProductFilters>): Product[] {
  const {
    categories = [],
    brands = [],
    priceMin = 0,
    priceMax = Number.MAX_SAFE_INTEGER,
    rating = 0,
    search = '',
    sort = 'featured',
    onSale = false,
    inStock = false,
  } = filters;

  const q = search.trim().toLowerCase();

  const result = products.filter((p) => {
    if (categories.length && !categories.includes(p.category)) return false;
    if (brands.length && !brands.includes(p.brandSlug)) return false;
    if (p.price < priceMin || p.price > priceMax) return false;
    if (rating && p.rating < rating) return false;
    if (onSale && !p.compareAtPrice) return false;
    if (inStock && p.stock <= 0) return false;
    if (q) {
      const haystack = `${p.name} ${p.subtitle} ${p.brandSlug} ${p.tags.join(' ')} ${p.category}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  return sortProducts(result, sort);
}

/** Lightweight search used by the header command/search box. */
export function searchProducts(query: string, limit = 6): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products
    .filter((p) =>
      `${p.name} ${p.subtitle} ${p.category} ${p.tags.join(' ')}`
        .toLowerCase()
        .includes(q),
    )
    .slice(0, limit);
}
