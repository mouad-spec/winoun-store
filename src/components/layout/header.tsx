'use client';

import * as React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ShoppingBag, Heart, User, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { mainNav } from '@/lib/site';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { SearchDialog } from './search-dialog';
import { MobileNav } from './mobile-nav';
import { useCart } from '@/store/cart';
import { useWishlist } from '@/store/wishlist';
import { useMounted } from '@/hooks/use-mounted';
export function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeMenu, setActiveMenu] = React.useState<string | null>(null);

  const mounted = useMounted();
  const cartCount = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const wishCount = useWishlist((s) => s.ids.length);
  const openCart = useCart((s) => s.setOpen);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const activeColumn = mainNav.find((c) => c.label === activeMenu && c.items);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-500',
          scrolled ? 'glass-strong border-b border-border shadow-soft' : 'border-b border-transparent bg-background',
        )}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="container-luxe">
          <div className={cn('flex items-center justify-between transition-all duration-500', scrolled ? 'h-16' : 'h-20')}>
            {/* Left — nav / menu */}
            <div className="flex flex-1 items-center gap-1">
            <Link href="/" className="mr-8 shrink-0" aria-label="winoun home">
    <span className={cn(
      'block font-display tracking-wider2 transition-all duration-500',
      scrolled ? 'text-2xl' : 'text-[1.7rem]'
    )}>
      winoun
    </span>
  </Link>
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-full text-foreground/80 transition-colors hover:bg-accent lg:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>

              <nav className="hidden items-center gap-1 lg:flex">
                {mainNav.map((col) => (
                  <div key={col.label} onMouseEnter={() => setActiveMenu(col.items ? col.label : null)}>
                    <Link
                      href={col.href}
                      className={cn(
                        'relative px-3 py-2 text-xs font-medium uppercase tracking-luxe text-foreground/80 transition-colors hover:text-foreground',
                        activeMenu === col.label && 'text-foreground',
                      )}
                    >
                      {col.label}
                    </Link>
                  </div>
                ))}
              </nav>
            </div>

            {/* Center — logo */}
            

            {/* Right — actions */}
            <div className="flex flex-1 items-center justify-end gap-0.5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="grid h-10 w-10 place-items-center rounded-full text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
              >
                <Search className="h-[1.1rem] w-[1.1rem]" />
              </button>

              <div className="hidden sm:block">
                <ThemeToggle />
              </div>

              <Link
                href="/account"
                aria-label="Account"
                className="hidden h-10 w-10 place-items-center rounded-full text-foreground/80 transition-colors hover:bg-accent hover:text-foreground sm:grid"
              >
                <User className="h-[1.1rem] w-[1.1rem]" />
              </Link>

              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative grid h-10 w-10 place-items-center rounded-full text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
              >
                <Heart className="h-[1.1rem] w-[1.1rem]" />
                {mounted && wishCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-foreground px-1 text-[0.6rem] font-medium text-background">
                    {wishCount}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={() => openCart(true)}
                aria-label="Open bag"
                className="relative grid h-10 w-10 place-items-center rounded-full text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
              >
                <ShoppingBag className="h-[1.1rem] w-[1.1rem]" />
                {mounted && cartCount > 0 && (
                  <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold-sheen px-1 text-[0.6rem] font-semibold text-noir">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {activeColumn && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-b border-border glass-strong lg:block"
            >
              <div className="container-luxe py-8">
                <div className="grid grid-cols-4 gap-8">
                  <div className="col-span-1">
                    <p className="eyebrow mb-4">{activeColumn.label}</p>
                    <Link
                      href={activeColumn.href}
                      className="group inline-flex items-center gap-1 font-display text-lg transition-colors hover:text-[hsl(var(--gold))]"
                    >
                      Shop all
                    </Link>
                  </div>
                  <ul className="col-span-2 grid grid-cols-2 gap-x-6 gap-y-3">
                    {activeColumn.items!.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="link-underline inline-block text-sm text-foreground/80 transition-colors hover:text-foreground"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="col-span-1">
                    <Link href={activeColumn.href} className="group block overflow-hidden rounded-lg bg-secondary">
                      <div className="bg-ivory-fade p-6">
                        <p className="eyebrow text-[hsl(var(--gold))]">Discover</p>
                        <p className="mt-2 font-display text-lg leading-snug text-noir">
                          The {activeColumn.label} Edit
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      <MobileNav open={mobileOpen} onOpenChange={setMobileOpen} />
    </>
  );
}
