'use client';

import * as React from 'react';
import Link from 'next/link';
import { User, Heart, ChevronRight } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { mainNav } from '@/lib/site';
import { ThemeToggle } from '@/components/shared/theme-toggle';

export function MobileNav({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const close = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="flex w-full flex-col gap-0 p-0 sm:max-w-sm">
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="font-display text-xl tracking-wider2">winoun</SheetTitle>
        </SheetHeader>

        <nav className="flex-1 overflow-y-auto px-6 py-2">
          <Accordion type="multiple" className="w-full">
            {mainNav.map((col) =>
              col.items ? (
                <AccordionItem key={col.label} value={col.label}>
                  <AccordionTrigger className="py-4 text-base normal-case tracking-normal">
                    {col.label}
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="flex flex-col gap-1 pb-2">
                      <li>
                        <Link
                          href={col.href}
                          onClick={close}
                          className="flex items-center justify-between py-2 text-sm text-foreground"
                        >
                          Shop all {col.label}
                          <ChevronRight className="h-4 w-4 text-[hsl(var(--gold))]" />
                        </Link>
                      </li>
                      {col.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={close}
                            className="block py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ) : (
                <Link
                  key={col.label}
                  href={col.href}
                  onClick={close}
                  className="flex items-center justify-between border-b border-border py-4 text-base"
                >
                  {col.label}
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              ),
            )}
          </Accordion>
        </nav>

        <div className="border-t border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/account" onClick={close} className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4" /> Account
            </Link>
            <Link href="/wishlist" onClick={close} className="flex items-center gap-2 text-sm">
              <Heart className="h-4 w-4" /> Wishlist
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
