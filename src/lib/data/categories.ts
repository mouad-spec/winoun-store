import type { Category } from '@/types';
import { unsplash, IMAGES } from '@/lib/images';

export const categories: Category[] = [
  {
    id: 'cat-makeup',
    name: 'Makeup',
    slug: 'makeup',
    tagline: 'Couture colour from the icons',
    description:
      'Shop the makeup the world’s artists swear by — Charlotte Tilbury, Dior, Armani, YSL and more. Cult lipsticks, second-skin foundations and award-winning complexion heroes, 100% authentic.',
    image: unsplash(IMAGES.makeup[0], 1200),
    icon: 'Brush',
  },
  {
    id: 'cat-perfumes',
    name: 'Fragrance',
    slug: 'perfumes',
    tagline: 'The world’s most coveted scents',
    description:
      'From timeless icons like Chanel N°5 and Miss Dior to niche treasures from Tom Ford and Creed — discover designer and luxury fragrance, with complimentary samples on every order.',
    image: unsplash(IMAGES.perfume[0], 1200),
    icon: 'SprayCan',
  },
  {
    id: 'cat-skincare',
    name: 'Skincare',
    slug: 'skincare',
    tagline: 'Luxury skincare that delivers',
    description:
      'High-performance, clinically loved skincare from the houses that define the category — La Mer, Lancôme and Charlotte Tilbury. Serums, creams and rituals for visibly radiant skin.',
    image: unsplash(IMAGES.skincare[0], 1200),
    icon: 'Sparkles',
  },
  {
    id: 'cat-haircare',
    name: 'Haircare',
    slug: 'haircare',
    tagline: 'Salon-grade rituals at home',
    description:
      'Professional, salon-favourite haircare from Kérastase and beyond — nourishing oils, masks and treatments for hair that moves with mirror-like shine.',
    image: unsplash(IMAGES.haircare[0], 1200),
    icon: 'Wind',
  },
  {
    id: 'cat-gift-sets',
    name: 'Gift Sets',
    slug: 'gift-sets',
    tagline: 'The art of luxury gifting',
    description:
      'Beautifully boxed coffrets and discovery sets from the world’s finest houses — hand-wrapped and ready to gift. The most memorable way to give luxury beauty.',
    image: unsplash(IMAGES.editorial[4], 1200),
    icon: 'Gift',
  },
  {
    id: 'cat-new-arrivals',
    name: 'New Arrivals',
    slug: 'new-arrivals',
    tagline: 'Just landed',
    description:
      'The latest launches from the brands you love — new releases, limited editions and the pieces everyone will soon be talking about. Be the first to discover them.',
    image: unsplash(IMAGES.editorial[3], 1200),
    icon: 'Star',
  },
];

export const getCategory = (slug: string) =>
  categories.find((c) => c.slug === slug);
