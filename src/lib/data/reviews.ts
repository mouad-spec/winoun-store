import type { Review } from '@/types';

const seedReviews: Omit<Review, 'id' | 'productId'>[] = [
  {
    author: 'Isabelle M.',
    verified: true,
    rating: 5,
    title: 'My signature scent — endless compliments',
    body: 'I have worn this every day for a year. The sillage is incredible without being overwhelming, and it evolves so beautifully on the skin. People stop me in the street to ask what I am wearing.',
    date: '2025-05-18',
    helpful: 142,
    status: 'published',
  },
  {
    author: 'Charlotte D.',
    verified: true,
    rating: 5,
    title: 'Worth every penny',
    body: 'The packaging alone feels like a gift. The product itself exceeded my expectations — luxurious texture, beautiful finish, and it lasts all day. This is what luxury beauty should feel like.',
    date: '2025-04-02',
    helpful: 89,
    status: 'published',
  },
  {
    author: 'Amara O.',
    verified: true,
    rating: 4,
    title: 'Beautiful, a touch pricey',
    body: 'Genuinely lovely and the quality is undeniable. I removed one star only because I wish the bottle were a little larger for the price. Will repurchase regardless.',
    date: '2025-03-21',
    helpful: 37,
    status: 'published',
  },
  {
    author: 'Sofia R.',
    verified: true,
    rating: 5,
    title: 'Converted my whole family',
    body: 'Bought one for myself and ended up gifting three more. Everyone who tries it falls in love. The concierge service was also wonderful when I had a question about shade matching.',
    date: '2025-02-10',
    helpful: 64,
    status: 'published',
  },
  {
    author: 'Priya K.',
    verified: false,
    rating: 5,
    title: 'A daily ritual I look forward to',
    body: 'This turned my routine into a moment of self-care. The texture is divine and my skin has never looked better. Cannot recommend enough.',
    date: '2025-01-29',
    helpful: 51,
    status: 'published',
  },
  {
    author: 'Élodie V.',
    verified: true,
    rating: 4,
    title: 'Elegant and long-lasting',
    body: 'Refined, understated luxury. Lasts well through the day and the finish is impeccable. Shipping was fast and beautifully packaged.',
    date: '2024-12-14',
    helpful: 28,
    status: 'published',
  },
];

// Deterministically attach 3–6 reviews to each product.
export function getReviews(productId: string): Review[] {
  const count = 3 + (productId.charCodeAt(productId.length - 1) % 4);
  return Array.from({ length: count }).map((_, i) => {
    const seed = seedReviews[(productId.charCodeAt(5) + i) % seedReviews.length];
    return {
      ...seed,
      id: `${productId}-rev-${i + 1}`,
      productId,
    };
  });
}

// A flat pool used by the admin review-moderation table.
export const allReviews: Review[] = [
  ...getReviews('prod-001'),
  ...getReviews('prod-008').map((r) => ({ ...r, status: 'pending' as const })),
  ...getReviews('prod-015'),
  {
    id: 'flagged-1',
    productId: 'prod-002',
    author: 'Anonymous',
    verified: false,
    rating: 1,
    title: 'Disappointed',
    body: 'Contains a link to another site — flagged for review by the moderation system.',
    date: '2025-06-01',
    helpful: 0,
    status: 'flagged',
  },
];
