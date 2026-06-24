export const siteConfig = {
  name: 'winoun',
  fullName: 'winoun — Luxury Beauty & Fragrance',
  tagline: 'Luxury Beauty, Curated',
  description:
    'winoun is the destination for authentic luxury beauty and fragrance. Discover the world’s most coveted houses — Dior, Chanel, Tom Ford, La Mer, Charlotte Tilbury and more — with 100% authenticity guaranteed and complimentary samples on every order.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  email: 'concierge@winoun-beauty.com',
  phone: '+1 (212) 555-0184',
  address: '760 Madison Avenue, New York, NY 10065',
  hours: 'Mon–Sat · 10am – 8pm · Sun 11am – 6pm',
  social: {
    instagram: 'https://instagram.com',
    tiktok: 'https://tiktok.com',
    pinterest: 'https://pinterest.com',
    youtube: 'https://youtube.com',
    facebook: 'https://facebook.com',
  },
};

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export type NavColumn = {
  label: string;
  href: string;
  items?: NavItem[];
  featured?: { title: string; href: string; image: string };
};

export const mainNav: NavColumn[] = [
  {
    label: 'New In',
    href: '/category/new-arrivals',
  },
  {
    label: 'Brands',
    href: '/brands',
    items: [
      { label: 'All Brands', href: '/brands' },
      { label: 'Dior', href: '/brands/dior' },
      { label: 'Chanel', href: '/brands/chanel' },
      { label: 'Tom Ford Beauty', href: '/brands/tom-ford' },
      { label: 'Charlotte Tilbury', href: '/brands/charlotte-tilbury' },
      { label: 'La Mer', href: '/brands/la-mer' },
    ],
  },
  {
    label: 'Fragrance',
    href: '/category/perfumes',
    items: [
      { label: 'Shop All Fragrance', href: '/category/perfumes' },
      { label: 'Women’s Perfume', href: '/category/perfumes' },
      { label: 'Niche & Exclusive', href: '/shop?collection=niche' },
      { label: 'Oud & Amber', href: '/shop?collection=oud' },
      { label: 'Discovery Sets', href: '/category/gift-sets' },
    ],
  },
  {
    label: 'Makeup',
    href: '/category/makeup',
    items: [
      { label: 'Shop All Makeup', href: '/category/makeup' },
      { label: 'Lipstick', href: '/shop?collection=lips' },
      { label: 'Foundation', href: '/shop?collection=complexion' },
      { label: 'Eyes', href: '/shop?collection=eyes' },
    ],
  },
  {
    label: 'Skincare',
    href: '/category/skincare',
    items: [
      { label: 'Shop All Skincare', href: '/category/skincare' },
      { label: 'Serums', href: '/shop?collection=anti-aging' },
      { label: 'Moisturisers', href: '/category/skincare' },
      { label: 'Luxury Skincare', href: '/shop?collection=luxury' },
    ],
  },
  {
    label: 'Hair',
    href: '/category/haircare',
  },
  {
    label: 'Gifts',
    href: '/category/gift-sets',
  },
  {
    label: 'Sale',
    href: '/shop?sale=true',
  },
];

export const footerColumns = [
  {
    title: 'Shop',
    links: [
      { label: 'New Arrivals', href: '/category/new-arrivals' },
      { label: 'All Brands', href: '/brands' },
      { label: 'Fragrance', href: '/category/perfumes' },
      { label: 'Makeup', href: '/category/makeup' },
      { label: 'Skincare', href: '/category/skincare' },
      { label: 'Special Offers', href: '/shop?sale=true' },
    ],
  },
  {
    title: 'About winoun',
    links: [
      { label: 'Our Story', href: '/about' },
      { label: 'Authenticity Promise', href: '/about' },
      { label: 'The Brands', href: '/brands' },
      { label: 'The Edit — Journal', href: '/blog' },
      { label: 'Careers', href: '/about' },
    ],
  },
  {
    title: 'Client Care',
    links: [
      { label: 'Contact Concierge', href: '/contact' },
      { label: 'Shipping & Returns', href: '/contact' },
      { label: 'Track Your Order', href: '/account/orders' },
      { label: 'My Account', href: '/account' },
      { label: 'FAQ', href: '/contact' },
    ],
  },
];
