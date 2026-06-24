import type { Testimonial } from '@/types';
import { unsplash, IMAGES } from '@/lib/images';

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    author: 'Vogue Beauty',
    role: 'Editor’s Pick',
    quote:
      'winoun has become our go-to destination for luxury beauty — an impeccably curated edit of the world’s finest houses, all in one place.',
    avatar: unsplash(IMAGES.editorial[0], 200, 200),
    rating: 5,
  },
  {
    id: 't2',
    author: 'Camille Laurent',
    role: 'Verified Client · New York',
    quote:
      'Authentic products, beautiful packaging and the most generous samples I’ve ever received. winoun makes buying luxury beauty online feel effortless and special.',
    avatar: unsplash(IMAGES.editorial[1], 200, 200),
    rating: 5,
  },
  {
    id: 't3',
    author: 'Naomi Adeyemi',
    role: 'Makeup Artist',
    quote:
      'I source my whole kit here — Charlotte Tilbury, Armani, Dior — and everything is 100% genuine. Fast, reliable and beautifully presented every time.',
    avatar: unsplash(IMAGES.editorial[3], 200, 200),
    rating: 5,
  },
  {
    id: 't4',
    author: 'Harper’s Bazaar',
    role: 'Beauty Awards 2025',
    quote:
      'The best multi-brand beauty experience online — winoun pairs an unrivalled brand line-up with genuinely luxurious service.',
    avatar: unsplash(IMAGES.editorial[5], 200, 200),
    rating: 5,
  },
  {
    id: 't5',
    author: 'Yara Haddad',
    role: 'Verified Client · Dubai',
    quote:
      'The concierge helped me build a fragrance wardrobe across several houses for my wedding week. Impeccable service and every bottle authentic. I felt truly cared for.',
    avatar: unsplash(IMAGES.editorial[4], 200, 200),
    rating: 5,
  },
];
