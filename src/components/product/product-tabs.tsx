'use client';

import type { Product } from '@/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Truck, Leaf, FlaskConical } from 'lucide-react';

export function ProductTabs({ product }: { product: Product }) {
  return (
    <Tabs defaultValue="details" className="w-full">
      <TabsList className="w-full justify-start overflow-x-auto">
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
        <TabsTrigger value="how">How to Use</TabsTrigger>
        <TabsTrigger value="shipping">Shipping</TabsTrigger>
      </TabsList>

      <TabsContent value="details" className="max-w-3xl">
        <p className="leading-relaxed text-muted-foreground">{product.description}</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {product.notes.map((note) => (
            <li key={note} className="flex items-start gap-3 rounded-lg border border-border bg-secondary/30 p-4 text-sm">
              <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--gold))]" />
              {note}
            </li>
          ))}
        </ul>
      </TabsContent>

      <TabsContent value="ingredients" className="max-w-3xl">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Leaf className="h-4 w-4 text-[hsl(var(--gold))]" /> Full ingredient list (INCI)
        </div>
        <p className="mt-4 leading-relaxed text-muted-foreground">{product.ingredients}</p>
        <p className="mt-6 text-xs text-muted-foreground">
          Ingredients are subject to change at the manufacturer’s discretion. For the most
          complete and up-to-date list, please refer to the product packaging.
        </p>
      </TabsContent>

      <TabsContent value="how" className="max-w-3xl">
        <p className="leading-relaxed text-muted-foreground">{product.howToUse}</p>
      </TabsContent>

      <TabsContent value="shipping" className="max-w-3xl">
        <div className="space-y-4 text-sm text-muted-foreground">
          <p className="flex items-start gap-3">
            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--gold))]" />
            Complimentary signature delivery on orders over $100. Express and next-day
            delivery available at checkout. Every order arrives with three luxury samples.
          </p>
          <p>
            Returns are free within 30 days of delivery on unopened items. Authenticity is
            guaranteed on every product — sourced directly from authorised partners.
          </p>
        </div>
      </TabsContent>
    </Tabs>
  );
}
