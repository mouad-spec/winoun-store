import type {
  Product,
  ProductBadge,
  ProductVariant,
  CategorySlug,
} from '@/types';
import { unsplash, IMAGES } from '@/lib/images';

type Input = {
  name: string;
  slug: string;
  brandSlug: string;
  category: CategorySlug;
  subtitle: string;
  description: string;
  notes: string[];
  ingredients: string;
  howToUse: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  collections?: string[];
  tags?: string[];
  variants?: ProductVariant[];
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  releasedAt?: string;
  imageIds?: string[];
};

const poolFor = (category: CategorySlug): readonly string[] => {
  switch (category) {
    case 'perfumes':
      return IMAGES.perfume;
    case 'makeup':
      return IMAGES.makeup;
    case 'skincare':
      return IMAGES.skincare;
    case 'haircare':
      return IMAGES.haircare;
    default:
      return IMAGES.editorial;
  }
};

let seq = 0;
function make(input: Input): Product {
  seq += 1;
  const pool = poolFor(input.category);
  const ids = input.imageIds?.length
    ? input.imageIds
    : [pool[seq % pool.length], pool[(seq + 2) % pool.length], pool[(seq + 4) % pool.length]];

  const images = ids.map((id, i) => ({
    url: unsplash(id, 1100),
    alt: `${input.name} — view ${i + 1}`,
  }));

  const variants: ProductVariant[] =
    input.variants ?? defaultVariants(input.category, input.price, input.slug);

  const stock = variants.reduce((s, v) => s + v.stock, 0);

  const badges: ProductBadge[] = [];
  if (input.isBestSeller) badges.push('Bestseller');
  if (input.isNewArrival) badges.push('New');
  if (input.compareAtPrice) badges.push('Sale');
  if ((input.tags ?? []).includes('clean')) badges.push('Clean');
  if ((input.tags ?? []).includes('vegan')) badges.push('Vegan');
  if ((input.tags ?? []).includes('limited')) badges.push('Limited Edition');
  if ((input.tags ?? []).includes('award')) badges.push('Award Winner');

  return {
    id: `prod-${String(seq).padStart(3, '0')}`,
    name: input.name,
    slug: input.slug,
    brandSlug: input.brandSlug,
    category: input.category,
    collections: input.collections ?? [],
    subtitle: input.subtitle,
    description: input.description,
    notes: input.notes,
    ingredients: input.ingredients,
    howToUse: input.howToUse,
    price: input.price,
    compareAtPrice: input.compareAtPrice,
    currency: 'USD',
    images,
    variants,
    rating: input.rating,
    reviewCount: input.reviewCount,
    stock,
    sku: `LUM-${input.category.slice(0, 3).toUpperCase()}-${String(seq).padStart(3, '0')}`,
    tags: input.tags ?? [],
    badges,
    isBestSeller: !!input.isBestSeller,
    isNewArrival: !!input.isNewArrival,
    isFeatured: !!input.isFeatured,
    releasedAt: input.releasedAt ?? '2024-09-01',
  };
}

function defaultVariants(
  category: CategorySlug,
  price: number,
  slug: string,
): ProductVariant[] {
  if (category === 'perfumes') {
    return [
      { id: `${slug}-30`, name: '30ml', type: 'size', price: Math.round(price * 0.7), inStock: true, stock: 28 },
      { id: `${slug}-50`, name: '50ml', type: 'size', price, inStock: true, stock: 41 },
      { id: `${slug}-100`, name: '100ml', type: 'size', price: Math.round(price * 1.55), inStock: true, stock: 19 },
    ];
  }
  if (category === 'makeup') {
    return [
      { id: `${slug}-01`, name: '1N · Ivory', type: 'shade', price, swatch: '#e9cdb4', inStock: true, stock: 22 },
      { id: `${slug}-02`, name: '2W · Rosé', type: 'shade', price, swatch: '#c98b7a', inStock: true, stock: 17 },
      { id: `${slug}-03`, name: '3N · Honey', type: 'shade', price, swatch: '#a86c52', inStock: true, stock: 9 },
      { id: `${slug}-04`, name: '4C · Cacao', type: 'shade', price, swatch: '#6f4636', inStock: false, stock: 0 },
    ];
  }
  if (category === 'skincare' || category === 'haircare') {
    return [
      { id: `${slug}-30`, name: '30ml', type: 'size', price: Math.round(price * 0.65), inStock: true, stock: 33 },
      { id: `${slug}-50`, name: '50ml', type: 'size', price, inStock: true, stock: 47 },
    ];
  }
  return [{ id: `${slug}-std`, name: 'One size', type: 'set', price, inStock: true, stock: 25 }];
}

export const products: Product[] = [
  // ── Fragrance ─────────────────────────────────────────────
  make({
    name: 'Miss Dior Eau de Parfum',
    slug: 'miss-dior-eau-de-parfum',
    brandSlug: 'dior',
    category: 'perfumes',
    subtitle: 'Dior · Floral Bouquet',
    description:
      'A modern declaration of love. Miss Dior is a vibrant floral bouquet woven around Grasse rose and Centifolia, signed with a sensual, lingering trail. 100% authentic, sourced directly from the house.',
    notes: ['Top — Sicilian Mandarin', 'Heart — Grasse Rose, Peony', 'Base — Rosewood, White Musk'],
    ingredients: 'Alcohol Denat., Parfum (Fragrance), Aqua, Limonene, Linalool, Citronellol, Geraniol, Benzyl Salicylate.',
    howToUse: 'Spray onto pulse points — wrists, neck, behind the ears. Layer with the matching body milk to extend wear.',
    price: 128,
    rating: 4.9,
    reviewCount: 1284,
    collections: ['signature', 'floral'],
    tags: ['iconic', 'award'],
    isBestSeller: true,
    isFeatured: true,
    releasedAt: '2023-02-14',
    imageIds: [IMAGES.perfume[0], IMAGES.perfume[1], IMAGES.editorial[0]],
  }),
  make({
    name: 'J’adore Eau de Parfum',
    slug: 'jadore-eau-de-parfum',
    brandSlug: 'dior',
    category: 'perfumes',
    subtitle: 'Dior · Radiant Floral',
    description:
      'The golden fragrance. J’adore is a luminous, opulent bouquet of the most beautiful flowers — ylang-ylang, Damascus rose and jasmine — for a scent of absolute femininity.',
    notes: ['Top — Ylang-Ylang', 'Heart — Damascus Rose', 'Base — Jasmine Sambac'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Limonene, Linalool, Hydroxycitronellal, Citronellol.',
    howToUse: 'Mist generously from a distance and walk through the cloud for an all-over veil.',
    price: 135,
    rating: 4.8,
    reviewCount: 967,
    collections: ['floral', 'signature'],
    tags: ['iconic'],
    isFeatured: true,
    releasedAt: '2024-03-20',
    imageIds: [IMAGES.perfume[1], IMAGES.perfume[2], IMAGES.editorial[3]],
  }),
  make({
    name: 'Chanel N°5 Eau de Parfum',
    slug: 'chanel-no5-eau-de-parfum',
    brandSlug: 'chanel',
    category: 'perfumes',
    subtitle: 'Chanel · Aldehydic Floral',
    description:
      'The most iconic fragrance in the world. Created in 1921, N°5 is a timeless, abstract floral — a bouquet of aldehydes, May rose and jasmine in the legendary flacon. An authentic Chanel masterpiece.',
    notes: ['Top — Aldehydes, Neroli', 'Heart — May Rose, Jasmine', 'Base — Bourbon Vanilla, Sandalwood'],
    ingredients: 'Alcohol, Parfum (Fragrance), Aqua, Limonene, Linalool, Coumarin, Geraniol, Citronellol.',
    howToUse: 'Apply to warm pulse points. A single press lingers for hours.',
    price: 146,
    rating: 4.9,
    reviewCount: 2031,
    collections: ['signature', 'iconic'],
    tags: ['iconic', 'award'],
    isBestSeller: true,
    isFeatured: true,
    releasedAt: '2023-01-10',
    imageIds: [IMAGES.perfume[1], IMAGES.perfume[0], IMAGES.editorial[2]],
  }),
  make({
    name: 'Coco Mademoiselle Eau de Parfum',
    slug: 'coco-mademoiselle-eau-de-parfum',
    brandSlug: 'chanel',
    category: 'perfumes',
    subtitle: 'Chanel · Oriental Fresh',
    description:
      'The spirit of a free, audacious woman. Coco Mademoiselle is a sparkling oriental-fresh fragrance with vibrant orange, May rose and patchouli — bold and unmistakably Chanel.',
    notes: ['Top — Orange, Bergamot', 'Heart — May Rose, Jasmine', 'Base — Patchouli, Vetiver, White Musk'],
    ingredients: 'Alcohol, Parfum, Aqua, Limonene, Linalool, Coumarin, Citral, Geraniol.',
    howToUse: 'Spray onto pulse points and into the hair for a lasting trail.',
    price: 132,
    rating: 4.8,
    reviewCount: 1442,
    collections: ['signature', 'oriental'],
    tags: ['iconic'],
    isBestSeller: true,
    releasedAt: '2023-05-01',
  }),
  make({
    name: 'Tom Ford Black Orchid',
    slug: 'tom-ford-black-orchid',
    brandSlug: 'tom-ford',
    category: 'perfumes',
    subtitle: 'Tom Ford · Oriental Chypre',
    description:
      'Luxurious and sensual. Black Orchid is a rich, dark fragrance of black truffle, black orchid and patchouli — opulent, mysterious and instantly recognisable.',
    notes: ['Top — Black Truffle, Bergamot', 'Heart — Black Orchid, Spice', 'Base — Patchouli, Vanilla, Incense'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Limonene, Linalool, Coumarin, Benzyl Benzoate.',
    howToUse: 'An evening fragrance — apply liberally to pulse points.',
    price: 145,
    rating: 4.7,
    reviewCount: 738,
    collections: ['oud', 'niche'],
    tags: ['iconic'],
    isFeatured: true,
    releasedAt: '2023-11-05',
    imageIds: [IMAGES.perfume[3], IMAGES.perfume[5], IMAGES.editorial[1]],
  }),
  make({
    name: 'Tom Ford Lost Cherry',
    slug: 'tom-ford-lost-cherry',
    brandSlug: 'tom-ford',
    category: 'perfumes',
    subtitle: 'Tom Ford · Private Blend',
    description:
      'A Private Blend collector’s piece. Lost Cherry tempts with black cherry, bitter almond and liqueur over a sensual base of Turkish rose and tonka. Rare and intoxicating.',
    notes: ['Top — Black Cherry, Bitter Almond', 'Heart — Turkish Rose, Jasmine', 'Base — Tonka, Sandalwood, Vanilla'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Limonene, Linalool, Coumarin.',
    howToUse: 'Concentrated Private Blend — one press on each wrist lasts the day.',
    price: 250,
    rating: 4.8,
    reviewCount: 421,
    collections: ['niche', 'gourmand'],
    tags: ['limited', 'niche'],
    isNewArrival: true,
    isFeatured: true,
    releasedAt: '2025-03-12',
  }),
  make({
    name: 'YSL Black Opium Eau de Parfum',
    slug: 'ysl-black-opium',
    brandSlug: 'ysl',
    category: 'perfumes',
    subtitle: 'Yves Saint Laurent · Warm Spicy',
    description:
      'The seductive rock-and-roll fragrance. Black Opium is an addictive gourmand of black coffee, white florals and vanilla — bold, glamorous and unmistakably YSL.',
    notes: ['Top — Black Coffee, Pear', 'Heart — Orange Blossom, Jasmine', 'Base — Vanilla, Patchouli'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Limonene, Linalool, Coumarin, Benzyl Salicylate.',
    howToUse: 'Apply to pulse points before a night out for an addictive trail.',
    price: 115,
    compareAtPrice: 138,
    rating: 4.7,
    reviewCount: 1109,
    collections: ['gourmand', 'date-night'],
    tags: ['iconic'],
    isBestSeller: true,
    releasedAt: '2023-08-15',
  }),
  make({
    name: 'YSL Libre Eau de Parfum',
    slug: 'ysl-libre',
    brandSlug: 'ysl',
    category: 'perfumes',
    subtitle: 'Yves Saint Laurent · Floral Aromatic',
    description:
      'The scent of freedom. Libre marries the tension of cool lavender and warm orange blossom — a daring floral signed by Saint Laurent.',
    notes: ['Top — Lavender, Mandarin', 'Heart — Orange Blossom, Jasmine', 'Base — Madagascar Vanilla, Musk'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Linalool, Limonene, Coumarin.',
    howToUse: 'Spray onto pulse points; layer for added intensity.',
    price: 120,
    rating: 4.6,
    reviewCount: 512,
    collections: ['floral'],
    tags: ['iconic'],
    releasedAt: '2024-01-15',
  }),
  make({
    name: 'Creed Aventus for Her',
    slug: 'creed-aventus-for-her',
    brandSlug: 'creed',
    category: 'perfumes',
    subtitle: 'Creed · Chypre Fruity',
    description:
      'A bold, sophisticated fragrance from the house of Creed. Aventus for Her opens with green apple and bergamot over a heart of rose and lush musk — confident and unforgettable.',
    notes: ['Top — Green Apple, Bergamot', 'Heart — Rose, Sandalwood', 'Base — Musk, Lemongrass, Amber'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Limonene, Linalool, Citronellol, Geraniol.',
    howToUse: 'Apply to warm skin after bathing; a little goes a long way.',
    price: 345,
    rating: 4.8,
    reviewCount: 296,
    collections: ['niche', 'signature'],
    tags: ['niche', 'award'],
    isFeatured: true,
    releasedAt: '2023-09-12',
  }),
  make({
    name: 'Jo Malone Lime Basil & Mandarin Cologne',
    slug: 'jo-malone-lime-basil-mandarin',
    brandSlug: 'jo-malone',
    category: 'perfumes',
    subtitle: 'Jo Malone London · Citrus',
    description:
      'The signature scent of Jo Malone London. Peppery basil and aromatic white thyme bring an unexpected twist to zesty limes — endlessly fresh and beautifully layerable.',
    notes: ['Top — Lime, Mandarin', 'Heart — Basil, Thyme', 'Base — Amberwood'],
    ingredients: 'Alcohol Denat., Parfum, Aqua, Limonene, Linalool, Citral.',
    howToUse: 'Wear alone or layer with another Jo Malone London cologne to make it your own.',
    price: 150,
    rating: 4.7,
    reviewCount: 634,
    collections: ['niche', 'fresh'],
    tags: ['niche'],
    releasedAt: '2024-02-01',
  }),

  // ── Makeup ────────────────────────────────────────────────
  make({
    name: 'Charlotte Tilbury Pillow Talk Lipstick',
    slug: 'charlotte-tilbury-pillow-talk-lipstick',
    brandSlug: 'charlotte-tilbury',
    category: 'makeup',
    subtitle: 'Charlotte Tilbury · Matte Revolution',
    description:
      'The award-winning, universally flattering nude-pink. Pillow Talk is the lipstick that started a phenomenon — a soft matte that hydrates and flatters every skin tone.',
    notes: ['Award-winning nude-pink', 'Hydrating matte formula', 'Universally flattering'],
    ingredients:
      'Ricinus Communis (Castor) Seed Oil, Hydrogenated Polyisobutene, Squalane, Tocopherol, Mica, may contain CI 77491 / 77492.',
    howToUse: 'Line with the matching Pillow Talk liner, then fill from the centre outward.',
    price: 35,
    rating: 4.9,
    reviewCount: 3041,
    collections: ['lips', 'editor-pick'],
    tags: ['iconic', 'award'],
    isBestSeller: true,
    isFeatured: true,
    variants: [
      { id: 'pt-original', name: 'Pillow Talk Original', type: 'shade', price: 35, swatch: '#b9786a', inStock: true, stock: 64 },
      { id: 'pt-medium', name: 'Pillow Talk Medium', type: 'shade', price: 35, swatch: '#a85f5a', inStock: true, stock: 51 },
      { id: 'pt-intense', name: 'Pillow Talk Intense', type: 'shade', price: 35, swatch: '#8a3f44', inStock: true, stock: 38 },
      { id: 'pt-deep', name: 'Pillow Talk Deeper', type: 'shade', price: 35, swatch: '#6d2f33', inStock: false, stock: 0 },
    ],
    releasedAt: '2023-02-01',
    imageIds: [IMAGES.makeup[1], IMAGES.makeup[0], IMAGES.editorial[0]],
  }),
  make({
    name: 'Charlotte Tilbury Hollywood Flawless Filter',
    slug: 'charlotte-tilbury-flawless-filter',
    brandSlug: 'charlotte-tilbury',
    category: 'makeup',
    subtitle: 'Charlotte Tilbury · Complexion Booster',
    description:
      'A complexion game-changer. The Hollywood Flawless Filter gives skin a soft-focus, lit-from-within glow — wear alone, under, or over makeup for a filtered finish in real life.',
    notes: ['Soft-focus, radiant finish', 'Hybrid skincare-makeup', '8 luminous shades'],
    ingredients: 'Aqua, Dimethicone, Glycerin, Mica, Synthetic Fluorphlogopite, Tocopheryl Acetate.',
    howToUse: 'Mix a few drops into foundation, or apply to the high points of the face for glow.',
    price: 49,
    rating: 4.8,
    reviewCount: 1820,
    collections: ['complexion', 'editor-pick'],
    tags: ['award'],
    isBestSeller: true,
    isFeatured: true,
    releasedAt: '2023-06-15',
    imageIds: [IMAGES.makeup[2], IMAGES.makeup[5], IMAGES.editorial[1]],
  }),
  make({
    name: 'Charlotte Tilbury Airbrush Flawless Foundation',
    slug: 'charlotte-tilbury-airbrush-foundation',
    brandSlug: 'charlotte-tilbury',
    category: 'makeup',
    subtitle: 'Charlotte Tilbury · Full Coverage',
    description:
      'A weightless, full-coverage foundation with a flawless, transfer-resistant matte finish that lasts up to 24 hours. Available in 44 inclusive shades.',
    notes: ['Up to 24-hour wear', 'Buildable full coverage', '44 inclusive shades'],
    ingredients: 'Aqua, Dimethicone, Glycerin, Niacinamide, Hyaluronic Acid, Mica.',
    howToUse: 'Apply with a brush or sponge, building from the centre of the face outward.',
    price: 49,
    rating: 4.6,
    reviewCount: 902,
    collections: ['complexion'],
    tags: [],
    releasedAt: '2024-04-01',
  }),
  make({
    name: 'Rouge Dior Lipstick',
    slug: 'rouge-dior-lipstick',
    brandSlug: 'dior',
    category: 'makeup',
    subtitle: 'Dior · Couture Colour',
    description:
      'The couture lipstick. Rouge Dior delivers bold, long-wearing colour with floral lip care, refillable in the iconic CD-cannage case. A wardrobe of couture shades.',
    notes: ['16-hour wear & comfort', 'Refillable couture case', 'Floral lip-care treatment'],
    ingredients: 'Octyldodecanol, Hydrogenated Polyisobutene, Squalane, Tocopherol, Mica.',
    howToUse: 'Apply directly from the bullet; blot and reapply for an intensified finish.',
    price: 46,
    rating: 4.7,
    reviewCount: 1411,
    collections: ['lips'],
    tags: ['iconic'],
    isBestSeller: true,
    variants: [
      { id: 'rd-999', name: '999 · Iconic Red', type: 'shade', price: 46, swatch: '#b3122a', inStock: true, stock: 60 },
      { id: 'rd-100', name: '100 · Nude Look', type: 'shade', price: 46, swatch: '#bd7d6f', inStock: true, stock: 44 },
      { id: 'rd-720', name: '720 · Icône', type: 'shade', price: 46, swatch: '#a64b54', inStock: true, stock: 22 },
      { id: 'rd-840', name: '840 · Rayonnante', type: 'shade', price: 46, swatch: '#8a3140', inStock: true, stock: 12 },
    ],
    releasedAt: '2023-07-01',
    imageIds: [IMAGES.makeup[0], IMAGES.makeup[1], IMAGES.editorial[3]],
  }),
  make({
    name: 'Dior Forever Skin Glow Foundation',
    slug: 'dior-forever-foundation',
    brandSlug: 'dior',
    category: 'makeup',
    subtitle: 'Dior · Radiant Foundation',
    description:
      'A radiant-finish, long-wear foundation with skincare benefits. Dior Forever Skin Glow perfects the complexion with luminous, buildable coverage that lasts.',
    notes: ['Up to 24-hour radiant wear', 'Hyaluronic-acid skincare', 'Buildable medium coverage'],
    ingredients: 'Aqua, Dimethicone, Glycerin, Sodium Hyaluronate, Mica, Tocopheryl Acetate.',
    howToUse: 'Apply with the Dior Backstage brush, building coverage as desired.',
    price: 58,
    rating: 4.6,
    reviewCount: 845,
    collections: ['complexion'],
    tags: [],
    releasedAt: '2023-08-20',
  }),
  make({
    name: 'Diorshow Iconic Overcurl Mascara',
    slug: 'diorshow-iconic-mascara',
    brandSlug: 'dior',
    category: 'makeup',
    subtitle: 'Dior · Volume & Curl',
    description:
      'A backstage icon. Diorshow Iconic Overcurl spectacularly volumises and curls lashes for an instant false-lash effect, beloved by makeup artists worldwide.',
    notes: ['Volume + 24-hour curl', 'Lash-care complex', 'Buildable, flake-proof'],
    ingredients: 'Aqua, Synthetic Beeswax, Panthenol, Copernicia Cerifera Wax, CI 77499.',
    howToUse: 'Wiggle from root to tip, building two coats while wet.',
    price: 33,
    rating: 4.5,
    reviewCount: 1022,
    collections: ['eyes'],
    tags: ['iconic'],
    variants: [{ id: 'ds-black', name: '090 · Black', type: 'shade', price: 33, swatch: '#0d0c0b', inStock: true, stock: 80 }],
    releasedAt: '2023-09-01',
  }),
  make({
    name: 'YSL Touche Éclat Radiant Touch',
    slug: 'ysl-touche-eclat',
    brandSlug: 'ysl',
    category: 'makeup',
    subtitle: 'Yves Saint Laurent · Highlighter Pen',
    description:
      'The legendary highlighting pen. Touche Éclat instantly illuminates, awakens and brightens — the makeup artist’s secret weapon, sold every ten seconds worldwide.',
    notes: ['Instant radiance', 'Brightens & awakens', 'Cult makeup-artist favourite'],
    ingredients: 'Aqua, Glycerin, Mica, Synthetic Fluorphlogopite, Tocopherol, CI 77891.',
    howToUse: 'Click and sweep under the eyes, down the nose and on the cupid’s bow.',
    price: 40,
    rating: 4.7,
    reviewCount: 1567,
    collections: ['complexion', 'editor-pick'],
    tags: ['iconic'],
    isBestSeller: true,
    variants: [
      { id: 'te-1', name: 'N°1 · Luminous Radiance', type: 'shade', price: 40, swatch: '#f0d9c0', inStock: true, stock: 55 },
      { id: 'te-2', name: 'N°2 · Luminous Ivory', type: 'shade', price: 40, swatch: '#e8c9ab', inStock: true, stock: 33 },
      { id: 'te-3', name: 'N°3 · Luminous Almond', type: 'shade', price: 40, swatch: '#d0a079', inStock: true, stock: 18 },
    ],
    releasedAt: '2023-04-01',
  }),
  make({
    name: 'Armani Luminous Silk Foundation',
    slug: 'armani-luminous-silk-foundation',
    brandSlug: 'armani',
    category: 'makeup',
    subtitle: 'Giorgio Armani · Radiant Foundation',
    description:
      'The cult second-skin foundation. Armani Luminous Silk floats over the complexion for a lit-from-within, medium-coverage glow loved by editors and artists for two decades.',
    notes: ['Weightless second-skin feel', 'Luminous medium coverage', '40 inclusive shades'],
    ingredients: 'Aqua, Cyclopentasiloxane, Glycerin, Phenyl Trimethicone, Mica, Tocopherol.',
    howToUse: 'Apply with the Armani blender brush from the centre outward.',
    price: 69,
    rating: 4.8,
    reviewCount: 1689,
    collections: ['complexion', 'editor-pick'],
    tags: ['iconic', 'award'],
    isBestSeller: true,
    isFeatured: true,
    releasedAt: '2023-03-15',
    imageIds: [IMAGES.makeup[2], IMAGES.makeup[3], IMAGES.editorial[1]],
  }),
  make({
    name: 'Armani Lip Maestro Liquid Lipstick',
    slug: 'armani-lip-maestro',
    brandSlug: 'armani',
    category: 'makeup',
    subtitle: 'Giorgio Armani · Velvet Matte',
    description:
      'An intensely pigmented liquid lipstick with a weightless velvet-matte finish and remarkable staying power. The signature Armani lip.',
    notes: ['Velvet-matte finish', 'Featherlight, long-wear', 'Saturated pigment'],
    ingredients: 'Isododecane, Dimethicone, Trimethylsiloxysilicate, Tocopherol, Mica.',
    howToUse: 'Apply from the centre of the lips outward with the precision applicator.',
    price: 39,
    rating: 4.6,
    reviewCount: 612,
    collections: ['lips'],
    tags: [],
    isNewArrival: true,
    releasedAt: '2025-02-20',
    variants: [
      { id: 'lm-400', name: '400 · The Red', type: 'shade', price: 39, swatch: '#a8162a', inStock: true, stock: 30 },
      { id: 'lm-200', name: '200 · Brick', type: 'shade', price: 39, swatch: '#9d4a3e', inStock: true, stock: 26 },
      { id: 'lm-500', name: '500 · Nude', type: 'shade', price: 39, swatch: '#bb7a6b', inStock: true, stock: 14 },
    ],
  }),

  // ── Skincare ──────────────────────────────────────────────
  make({
    name: 'La Mer Crème de la Mer',
    slug: 'la-mer-creme-de-la-mer',
    brandSlug: 'la-mer',
    category: 'skincare',
    subtitle: 'La Mer · Moisturising Cream',
    description:
      'The legendary moisturiser. Powered by the cell-renewing Miracle Broth™, Crème de la Mer transforms skin — soothing, hydrating and restoring a luminous, youthful look.',
    notes: ['Miracle Broth™ cell renewal', 'Intense, luxurious hydration', 'Soothes & restores'],
    ingredients:
      'Algae (Seaweed) Extract, Mineral Oil, Petrolatum, Glycerin, Tocopheryl Succinate, Lime Extract, Magnesium Sulfate.',
    howToUse: 'Warm a small amount between fingertips until translucent, then press gently onto skin.',
    price: 380,
    rating: 4.8,
    reviewCount: 1450,
    collections: ['luxury', 'anti-aging', 'editor-pick'],
    tags: ['iconic', 'award'],
    isBestSeller: true,
    isFeatured: true,
    releasedAt: '2023-05-01',
    imageIds: [IMAGES.skincare[2], IMAGES.skincare[0], IMAGES.editorial[2]],
  }),
  make({
    name: 'La Mer The Concentrate',
    slug: 'la-mer-the-concentrate',
    brandSlug: 'la-mer',
    category: 'skincare',
    subtitle: 'La Mer · Soothing Serum',
    description:
      'An intensive soothing treatment that strengthens skin’s natural defences and visibly reduces the appearance of redness and irritation, leaving skin calm and resilient.',
    notes: ['Strengthens the barrier', 'Calms redness & stress', 'Concentrated Miracle Broth™'],
    ingredients: 'Algae Extract, Glycerin, Niacinamide, Tocopheryl Succinate, Sodium Hyaluronate.',
    howToUse: 'Press 4–5 drops onto cleansed skin morning and night, before moisturiser.',
    price: 230,
    rating: 4.7,
    reviewCount: 538,
    collections: ['luxury', 'anti-aging'],
    tags: ['luxury'],
    isFeatured: true,
    releasedAt: '2024-01-10',
  }),
  make({
    name: 'La Mer The Treatment Lotion',
    slug: 'la-mer-treatment-lotion',
    brandSlug: 'la-mer',
    category: 'skincare',
    subtitle: 'La Mer · Essence',
    description:
      'A weightless essence-lotion that energises and hydrates, priming skin to drink in the rest of your ritual for a dewy, revitalised glow.',
    notes: ['Hydrating essence', 'Preps & energises', 'Dewy finish'],
    ingredients: 'Algae Extract, Aqua, Glycerin, Sodium Hyaluronate, Panthenol.',
    howToUse: 'Pat 2–3 drops into damp skin after cleansing, before serum.',
    price: 95,
    rating: 4.6,
    reviewCount: 412,
    collections: ['luxury', 'hydration'],
    tags: ['luxury'],
    releasedAt: '2024-08-01',
  }),
  make({
    name: 'Lancôme Advanced Génifique Serum',
    slug: 'lancome-advanced-genifique-serum',
    brandSlug: 'lancome',
    category: 'skincare',
    subtitle: 'Lancôme · Radiance Serum',
    description:
      'The youth-activating concentrate. Génifique visibly improves radiance, texture and firmness in seven days, with a pre- and probiotic fractions complex.',
    notes: ['Visible radiance in 7 days', 'Pre/probiotic complex', 'For all skin types'],
    ingredients: 'Aqua, Glycerin, Bifida Ferment Lysate, Sodium Hyaluronate, Adenosine, Tocopherol.',
    howToUse: 'Apply 4–5 drops to clean skin morning and night before moisturiser.',
    price: 90,
    compareAtPrice: 108,
    rating: 4.7,
    reviewCount: 1102,
    collections: ['anti-aging', 'editor-pick'],
    tags: ['award'],
    isBestSeller: true,
    releasedAt: '2023-06-15',
    imageIds: [IMAGES.skincare[1], IMAGES.skincare[3], IMAGES.editorial[3]],
  }),
  make({
    name: 'Lancôme Génifique Eye Cream',
    slug: 'lancome-genifique-eye-cream',
    brandSlug: 'lancome',
    category: 'skincare',
    subtitle: 'Lancôme · Eye Care',
    description:
      'A youth-activating eye concentrate that visibly smooths, de-puffs and brightens the delicate eye area for a more rested, radiant look.',
    notes: ['Brightens & de-puffs', 'Smooths fine lines', 'Cooling applicator'],
    ingredients: 'Aqua, Bifida Ferment Lysate, Caffeine, Glycerin, Adenosine, Tocopherol.',
    howToUse: 'Glide the applicator along the orbital bone morning and night.',
    price: 68,
    rating: 4.5,
    reviewCount: 334,
    collections: ['anti-aging', 'eyes'],
    tags: [],
    releasedAt: '2024-02-12',
  }),
  make({
    name: 'Charlotte Tilbury Magic Cream',
    slug: 'charlotte-tilbury-magic-cream',
    brandSlug: 'charlotte-tilbury',
    category: 'skincare',
    subtitle: 'Charlotte Tilbury · Moisturiser',
    description:
      'The cult backstage moisturiser. Charlotte’s Magic Cream floods skin with hydration and creates the perfect plump, dewy canvas for makeup — a runway secret turned icon.',
    notes: ['Award-winning hydration', 'Plumping, dewy canvas', 'Hyaluronic acid + peptides'],
    ingredients: 'Aqua, Glycerin, Shea Butter, Sodium Hyaluronate, Palmitoyl Tripeptide-1, Tocopherol.',
    howToUse: 'Massage into skin as the final step of your morning routine, before makeup.',
    price: 100,
    rating: 4.7,
    reviewCount: 1278,
    collections: ['hydration', 'editor-pick'],
    tags: ['award'],
    isFeatured: true,
    releasedAt: '2023-09-20',
  }),

  // ── Haircare ──────────────────────────────────────────────
  make({
    name: 'Kérastase Elixir Ultime Hair Oil',
    slug: 'kerastase-elixir-ultime-oil',
    brandSlug: 'kerastase',
    category: 'haircare',
    subtitle: 'Kérastase · Illuminating Oil',
    description:
      'The cult luxury hair oil. Elixir Ultime blends precious oils to nourish, smooth and deliver a mirror-like, weightless shine to all hair types.',
    notes: ['Weightless, non-greasy', 'Marula, camellia & argan', 'Heat protection & shine'],
    ingredients: 'Cyclopentasiloxane, Dimethiconol, Marula Oil, Camellia Oil, Argan Oil, Parfum.',
    howToUse: 'Warm 2–3 drops and smooth through mid-lengths to ends, damp or dry.',
    price: 58,
    rating: 4.8,
    reviewCount: 967,
    collections: ['shine', 'editor-pick'],
    tags: ['iconic'],
    isBestSeller: true,
    isFeatured: true,
    releasedAt: '2023-04-01',
  }),
  make({
    name: 'Kérastase Nutritive Hair Mask',
    slug: 'kerastase-nutritive-mask',
    brandSlug: 'kerastase',
    category: 'haircare',
    subtitle: 'Kérastase · Deep Nourishment',
    description:
      'An ultra-rich salon-grade mask that deeply nourishes dry hair, restoring softness, manageability and a healthy-looking shine in just five minutes.',
    notes: ['Salon-grade nourishment', 'For dry & sensitised hair', 'Softens in 5 minutes'],
    ingredients: 'Aqua, Cetearyl Alcohol, Behentrimonium Chloride, Glycerin, Panthenol, Parfum.',
    howToUse: 'Apply to clean, towel-dried hair, leave 5 minutes, rinse. Use 1–2× weekly.',
    price: 62,
    rating: 4.7,
    reviewCount: 421,
    collections: ['repair'],
    tags: [],
    isNewArrival: true,
    releasedAt: '2025-01-08',
  }),

  // ── Gift Sets ─────────────────────────────────────────────
  make({
    name: 'Miss Dior Eau de Parfum Gift Set',
    slug: 'miss-dior-gift-set',
    brandSlug: 'dior',
    category: 'gift-sets',
    subtitle: 'Dior · Fragrance Coffret',
    description:
      'The Miss Dior ritual, beautifully boxed. A coffret of the Eau de Parfum with matching body milk, presented in signature Dior gifting — the perfect luxury present.',
    notes: ['Eau de Parfum + body milk', 'Signature Dior gift box', 'Ready to gift'],
    ingredients: 'See the Miss Dior Eau de Parfum page for full INCI.',
    howToUse: 'A complete fragrance ritual — layer the body milk under the Eau de Parfum.',
    price: 140,
    rating: 4.9,
    reviewCount: 503,
    collections: ['gifting', 'editor-pick'],
    tags: ['limited'],
    isFeatured: true,
    releasedAt: '2024-10-01',
    imageIds: [IMAGES.editorial[4], IMAGES.perfume[0], IMAGES.perfume[2]],
    variants: [{ id: 'md-set', name: 'Coffret', type: 'set', price: 140, inStock: true, stock: 60 }],
  }),
  make({
    name: 'Charlotte Tilbury Pillow Talk Lip Set',
    slug: 'charlotte-tilbury-pillow-talk-set',
    brandSlug: 'charlotte-tilbury',
    category: 'gift-sets',
    subtitle: 'Charlotte Tilbury · Lip Kit',
    description:
      'The iconic Pillow Talk lip duo — the cult lip liner and matte lipstick — in a beautifully gift-ready set. The perfect introduction to the phenomenon.',
    notes: ['Pillow Talk liner + lipstick', 'Gift-ready packaging', 'Bestselling nude-pink'],
    ingredients: 'See the Pillow Talk Lipstick page for full INCI.',
    howToUse: 'Line, then fill — the perfect Pillow Talk pout.',
    price: 55,
    compareAtPrice: 66,
    rating: 4.8,
    reviewCount: 356,
    collections: ['gifting', 'lips'],
    tags: [],
    isNewArrival: true,
    releasedAt: '2025-03-15',
    imageIds: [IMAGES.makeup[1], IMAGES.makeup[0], IMAGES.editorial[0]],
    variants: [{ id: 'pt-set', name: 'Lip Kit', type: 'set', price: 55, inStock: true, stock: 44 }],
  }),
  make({
    name: 'Jo Malone London Cologne Discovery Set',
    slug: 'jo-malone-discovery-set',
    brandSlug: 'jo-malone',
    category: 'gift-sets',
    subtitle: 'Jo Malone London · Fragrance Coffret',
    description:
      'Discover the art of layering. Five of Jo Malone London’s most-loved colognes in elegant travel sizes, presented in a signature cream-and-black gift box.',
    notes: ['5 travel-size colognes', 'Discover & layer', 'Signature gift box'],
    ingredients: 'Assorted colognes — see individual fragrance pages for full INCI.',
    howToUse: 'Find your favourite, then layer two to create your own signature.',
    price: 88,
    rating: 4.8,
    reviewCount: 421,
    collections: ['gifting', 'niche'],
    tags: ['niche'],
    isFeatured: true,
    releasedAt: '2024-11-01',
    imageIds: [IMAGES.editorial[5], IMAGES.perfume[4], IMAGES.perfume[1]],
    variants: [{ id: 'jm-set', name: 'Discovery Set', type: 'set', price: 88, inStock: true, stock: 35 }],
  }),
];

// ── Selectors ────────────────────────────────────────────────
export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);

export const getProductsByCategory = (category: string) =>
  products.filter((p) => p.category === category);

export const getProductsByBrand = (brandSlug: string) =>
  products.filter((p) => p.brandSlug === brandSlug);

export const bestSellers = products.filter((p) => p.isBestSeller);
export const newArrivals = [...products]
  .filter((p) => p.isNewArrival)
  .concat(products.filter((p) => !p.isNewArrival))
  .sort((a, b) => +new Date(b.releasedAt) - +new Date(a.releasedAt))
  .slice(0, 8);
export const featuredProducts = products.filter((p) => p.isFeatured);

export const relatedProducts = (product: Product, limit = 4) =>
  products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.brandSlug === product.brandSlug),
    )
    .slice(0, limit);

export const minPrice = Math.min(...products.map((p) => p.price));
export const maxPrice = Math.max(...products.map((p) => p.price));
