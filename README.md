# winoun — Luxury Beauty & Fragrance

A production-grade, multi-brand **luxury beauty & fragrance retailer** — a curated
destination (think Sephora · Notino · Harrods Beauty) for the world's most coveted
houses: Dior, Chanel, Tom Ford, YSL, La Mer, Charlotte Tilbury, Jo Malone, Creed,
Lancôme, Armani & Kérastase.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion and a
shadcn/ui-style component system. Fully responsive, dark/light mode, SEO-optimised
and accessible.

> **Note** — winoun is a *retailer*: it curates and sells authentic products from
> international houses. It does not manufacture products.

---

## ✨ Highlights

- **Storefront** — luxury home page (hero, featured brands, best sellers, luxury
  perfumes, new arrivals, makeup collection, special offers, testimonials, IG gallery),
  advanced shop with filtering/sort/search/pagination, rich product pages (gallery +
  zoom, variants, reviews, frequently-bought-together, related), category & brand pages.
- **Commerce** — cart + slide-out drawer, wishlist, product comparison, coupons,
  shipping methods, multi-step checkout with order confirmation. State persisted via
  Zustand + `localStorage`.
- **Account** — login / register / forgot password, dashboard, order history, profile,
  loyalty tiers & points.
- **Admin** — analytics dashboard (KPIs, revenue & traffic charts), orders, products &
  inventory, customers, coupons, and interactive review moderation.
- **SEO** — dynamic metadata, Open Graph, JSON-LD structured data (Organization,
  Website, Product, Breadcrumb, Article), `sitemap.xml`, `robots.txt`, web manifest.
- **Design** — soft beige / ivory / gold / noir palette, Cormorant Garamond + Jost
  typography, glassmorphism, premium hover & scroll-reveal animations, reduced-motion
  support.
- **Resilient imagery** — high-quality Unsplash photography via a `SmartImage` wrapper
  that gracefully falls back to an on-brand gradient if an image fails or stalls, so the
  layout never breaks.

---

## 🧱 Tech Stack

| Area        | Choice |
|-------------|--------|
| Framework   | Next.js 15 (App Router, React 19, Server Components) |
| Language    | TypeScript (strict) |
| Styling     | Tailwind CSS 3.4 + CSS variables, `tailwindcss-animate` |
| UI          | shadcn/ui-style primitives on Radix UI |
| Animation   | Framer Motion |
| State       | Zustand (persisted) |
| Carousels   | Embla Carousel |
| Forms       | React Hook Form + Zod |
| Toasts      | Sonner |
| Icons       | Lucide |
| DB (schema) | Prisma + PostgreSQL |

---

## 📁 Project Structure

```
src/
├── app/                      # App Router routes
│   ├── (storefront)          # home, shop, product/[slug], category/[slug]
│   ├── brands/ + [slug]      # brand index & detail
│   ├── about, contact, blog  # content
│   ├── cart, checkout, wishlist
│   ├── account/              # login, register, forgot, dashboard, orders, profile
│   ├── admin/                # dashboard, orders, products, customers, coupons, reviews
│   ├── api/                  # contact, newsletter route handlers
│   ├── sitemap.ts / robots.ts / manifest.ts
│   ├── layout.tsx / globals.css
├── components/
│   ├── ui/                   # button, card, dialog, sheet, tabs, select, … (shadcn-style)
│   ├── layout/               # header, footer, announcement, cart-drawer, search, mobile-nav
│   ├── home/                 # hero, carousels, category grid, brands, testimonials, …
│   ├── product/              # card, gallery, purchase, tabs, reviews, frequently-bought
│   ├── shop/ cart/ checkout/ wishlist/ account/ admin/
│   ├── shared/               # smart-image, reveal, stars, price, breadcrumb, forms
│   └── seo/                  # json-ld helpers
├── lib/
│   ├── data/                 # products, brands, categories, reviews, blog, commerce, admin
│   ├── site.ts, images.ts, utils.ts
├── store/                    # cart, wishlist, compare, auth (Zustand)
├── hooks/                    # use-cart-totals, use-mounted
└── types/                    # domain types
prisma/schema.prisma          # full production data model
```

---

## 🚀 Getting Started

**Requirements:** Node.js 18.18+ (20+ recommended).

```bash
# 1. Install dependencies
npm install

# 2. (Optional) configure env — the demo runs with zero config
cp .env.example .env.local

# 3. Run the dev server
npm run dev          # http://localhost:3000

# 4. Production build
npm run build && npm start
```

The storefront ships with rich **in-memory sample data** (`src/lib/data`), so it runs
fully without a database or any API keys.

### Useful routes

| Route | Description |
|-------|-------------|
| `/` | Home |
| `/shop` | Shop with filters, sort, search |
| `/product/[slug]` | Product detail (e.g. `/product/chanel-no5-eau-de-parfum`) |
| `/brands` · `/brands/[slug]` | Brand index & detail |
| `/category/[slug]` | Makeup, Perfumes, Skincare, Haircare, Gift Sets, New Arrivals |
| `/cart` · `/checkout` · `/wishlist` | Commerce |
| `/account` | Account dashboard (sign in with any email) |
| `/admin` | Admin dashboard & management |
| `/blog` · `/blog/[slug]` | The Edit — beauty journal |

**Demo coupons:** `WELCOME15`, `LUXE25`, `FREESHIP`, `MAISON10`.

---

## 🗄️ Going Live with a Database

The app is structured so the in-memory data layer can be swapped for Prisma with no
UI changes:

```bash
# 1. Set DATABASE_URL in .env.local (PostgreSQL / Neon / Supabase)
# 2. Generate the client & run migrations
npx prisma generate
npx prisma migrate dev --name init
# 3. Seed from the existing sample data (write prisma/seed.ts using src/lib/data)
npx prisma db seed
```

`prisma/schema.prisma` models the full domain: products, variants, images, brands,
categories, users, addresses, orders, order items, cart, wishlist, coupons, reviews,
blog posts and newsletter subscribers.

### Recommended integrations (env seams already in place)

- **Auth** — Auth.js / NextAuth (replace `src/store/auth.ts`)
- **Payments** — Stripe (`STRIPE_SECRET_KEY`) in `/checkout`
- **Email** — Resend (`RESEND_API_KEY`) in `/api/contact` & `/api/newsletter`
- **Maps** — Google Maps embed on `/contact` (no key required; key optional)

---

## ☁️ Deployment

Optimised for **Vercel** (zero-config):

1. Push to GitHub and import the repo into Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` (and any optional integration keys).
3. Deploy. `next build` is the build command; output is the App Router default.

Also runs anywhere Node is supported:

```bash
npm run build
npm start            # serves the production build on PORT (default 3000)
```

Remote image domains (`images.unsplash.com`, etc.) are configured in `next.config.mjs`.

---

## ♿ Accessibility & Performance

- Semantic landmarks, skip-to-content link, keyboard-navigable menus & dialogs (Radix).
- `prefers-reduced-motion` respected globally.
- `next/image` with AVIF/WebP, responsive `sizes`, lazy loading & code splitting.
- Security headers configured in `next.config.mjs`.

---

## 📜 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

---

© winoun. Demo project — all brand names are the property of their respective owners
and are used here illustratively to showcase a multi-brand retail experience.
