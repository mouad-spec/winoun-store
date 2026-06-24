'use client';

import * as React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X, Check } from 'lucide-react';
import type { ProductFilters, SortOption } from '@/types';
import { filterProducts, sortLabels, brands, categories, minPrice, maxPrice } from '@/lib/data';
import { ProductCard } from '@/components/product/product-card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Stars } from '@/components/shared/stars';
import { cn, formatPrice } from '@/lib/utils';

const PAGE_SIZE = 9;
const LOW = Math.floor(minPrice);
const HIGH = Math.ceil(maxPrice);

export function ShopView() {
  const router = useRouter();
  const params = useSearchParams();

  const [filters, setFilters] = React.useState<ProductFilters>(() => ({
    categories: params.get('category') ? [params.get('category')!] : [],
    brands: params.get('brand') ? [params.get('brand')!] : [],
    priceMin: LOW,
    priceMax: HIGH,
    rating: Number(params.get('rating')) || 0,
    search: params.get('q') ?? '',
    sort: (params.get('sort') as SortOption) ?? 'featured',
    onSale: params.get('sale') === 'true',
    inStock: false,
  }));
  const [page, setPage] = React.useState(1);

  // sync core params to the URL for shareable links
  React.useEffect(() => {
    const sp = new URLSearchParams();
    if (filters.search) sp.set('q', filters.search);
    if (filters.sort !== 'featured') sp.set('sort', filters.sort);
    if (filters.categories.length === 1) sp.set('category', filters.categories[0]);
    if (filters.brands.length === 1) sp.set('brand', filters.brands[0]);
    if (filters.onSale) sp.set('sale', 'true');
    const qs = sp.toString();
    router.replace(qs ? `/shop?${qs}` : '/shop', { scroll: false });
  }, [filters, router]);

  const results = React.useMemo(() => filterProducts(filters), [filters]);
  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const pageItems = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  React.useEffect(() => setPage(1), [filters]);

  const update = <K extends keyof ProductFilters>(key: K, value: ProductFilters[K]) =>
    setFilters((f) => ({ ...f, [key]: value }));

  const toggleArray = (key: 'categories' | 'brands', value: string) =>
    setFilters((f) => ({
      ...f,
      [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value],
    }));

  const reset = () =>
    setFilters({
      categories: [],
      brands: [],
      priceMin: LOW,
      priceMax: HIGH,
      rating: 0,
      search: '',
      sort: 'featured',
      onSale: false,
      inStock: false,
    });

  const activeCount =
    filters.categories.length +
    filters.brands.length +
    (filters.rating ? 1 : 0) +
    (filters.onSale ? 1 : 0) +
    (filters.inStock ? 1 : 0) +
    (filters.priceMin > LOW || filters.priceMax < HIGH ? 1 : 0);

  const FilterPanel = (
    <div className="flex flex-col gap-8">
      {/* Categories */}
      <FilterGroup title="Category">
        {categories.map((c) => (
          <label key={c.slug} className="flex cursor-pointer items-center gap-3 py-1 text-sm">
            <Checkbox
              checked={filters.categories.includes(c.slug)}
              onCheckedChange={() => toggleArray('categories', c.slug)}
            />
            <span className="text-muted-foreground transition-colors hover:text-foreground">{c.name}</span>
          </label>
        ))}
      </FilterGroup>

      {/* Brands */}
      <FilterGroup title="Maison">
        {brands.map((b) => (
          <label key={b.slug} className="flex cursor-pointer items-center gap-3 py-1 text-sm">
            <Checkbox
              checked={filters.brands.includes(b.slug)}
              onCheckedChange={() => toggleArray('brands', b.slug)}
            />
            <span className="text-muted-foreground transition-colors hover:text-foreground">{b.name}</span>
          </label>
        ))}
      </FilterGroup>

      {/* Price */}
      <FilterGroup title="Price">
        <div className="px-1 pt-2">
          <Slider
            value={[filters.priceMin, filters.priceMax]}
            min={LOW}
            max={HIGH}
            step={5}
            onValueChange={([min, max]) => setFilters((f) => ({ ...f, priceMin: min, priceMax: max }))}
          />
          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span>{formatPrice(filters.priceMin)}</span>
            <span>{formatPrice(filters.priceMax)}</span>
          </div>
        </div>
      </FilterGroup>

      {/* Rating */}
      <FilterGroup title="Rating">
        {[4, 4.5].map((r) => (
          <button
            key={r}
            onClick={() => update('rating', filters.rating === r ? 0 : r)}
            className={cn(
              'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors',
              filters.rating === r ? 'bg-accent' : 'hover:bg-accent/60',
            )}
          >
            <Stars rating={r} size={14} />
            <span className="text-muted-foreground">& up</span>
            {filters.rating === r && <Check className="ml-auto h-3.5 w-3.5 text-[hsl(var(--gold))]" />}
          </button>
        ))}
      </FilterGroup>

      {/* Toggles */}
      <FilterGroup title="Availability">
        <label className="flex cursor-pointer items-center gap-3 py-1 text-sm">
          <Checkbox checked={filters.onSale} onCheckedChange={(v) => update('onSale', !!v)} />
          <span className="text-muted-foreground">On sale</span>
        </label>
        <label className="flex cursor-pointer items-center gap-3 py-1 text-sm">
          <Checkbox checked={filters.inStock} onCheckedChange={(v) => update('inStock', !!v)} />
          <span className="text-muted-foreground">In stock</span>
        </label>
      </FilterGroup>
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-28">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-lg">Filters</h2>
            {activeCount > 0 && (
              <button onClick={reset} className="text-xs uppercase tracking-luxe text-[hsl(var(--gold))]">
                Clear all
              </button>
            )}
          </div>
          {FilterPanel}
        </div>
      </aside>

      {/* Main */}
      <div>
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <p className="text-sm text-muted-foreground">
            <span className="text-foreground">{results.length}</span> {results.length === 1 ? 'product' : 'products'}
          </p>
          <div className="flex items-center gap-3">
            {/* Mobile filter trigger */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="lg:hidden">
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters {activeCount > 0 && `(${activeCount})`}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-full overflow-y-auto p-6 sm:max-w-sm">
                <h2 className="mb-6 font-display text-xl">Filters</h2>
                {FilterPanel}
                <div className="mt-8 flex gap-3">
                  <Button variant="outline" className="flex-1" onClick={reset}>Clear</Button>
                </div>
              </SheetContent>
            </Sheet>

            <Select value={filters.sort} onValueChange={(v) => update('sort', v as SortOption)}>
              <SelectTrigger className="h-9 w-[190px] text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(sortLabels) as SortOption[]).map((s) => (
                  <SelectItem key={s} value={s}>{sortLabels[s]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active chips */}
        {activeCount > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {filters.categories.map((c) => (
              <Chip key={c} label={categories.find((x) => x.slug === c)?.name ?? c} onRemove={() => toggleArray('categories', c)} />
            ))}
            {filters.brands.map((b) => (
              <Chip key={b} label={brands.find((x) => x.slug === b)?.name ?? b} onRemove={() => toggleArray('brands', b)} />
            ))}
            {filters.onSale && <Chip label="On sale" onRemove={() => update('onSale', false)} />}
            {filters.rating > 0 && <Chip label={`${filters.rating}★ & up`} onRemove={() => update('rating', 0)} />}
          </div>
        )}

        {/* Grid */}
        {pageItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
            <p className="font-display text-2xl">No products found</p>
            <p className="max-w-sm text-sm text-muted-foreground">
              Try adjusting your filters or search to discover more of the Maison.
            </p>
            <Button variant="gold" onClick={reset}>Clear filters</Button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
            {pageItems.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {pageCount > 1 && (
          <div className="mt-14 flex items-center justify-center gap-2">
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setPage(i + 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={cn(
                  'grid h-10 w-10 place-items-center rounded-md border text-sm transition-all',
                  current === i + 1
                    ? 'border-[hsl(var(--gold))] bg-gold-sheen text-noir'
                    : 'border-border hover:border-[hsl(var(--gold))]',
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-3">{title}</p>
      <div className="flex flex-col">{children}</div>
    </div>
  );
}

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <Badge variant="outline" className="gap-1.5 py-1 pr-1.5 normal-case tracking-normal">
      {label}
      <button onClick={onRemove} aria-label={`Remove ${label}`} className="grid h-4 w-4 place-items-center rounded-full hover:bg-muted">
        <X className="h-3 w-3" />
      </button>
    </Badge>
  );
}
