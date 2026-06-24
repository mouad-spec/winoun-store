// Centralised Unsplash image helper for high-quality luxury beauty photography.
// Images degrade gracefully to an elegant branded gradient via <SmartImage>
// if a URL ever fails to load or is slow on a poor connection.

export const unsplash = (id: string, w = 1000, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${
    h ? `&h=${h}` : ''
  }&q=80`;

// Curated, reusable image sets by theme — luxury beauty, fragrance,
// makeup and skincare product & editorial photography.
export const IMAGES = {
  perfume: [
    '1541643600914-78b084683601',
    '1592945403244-b3fbafd7f539',
    '1588405748880-12d1d2a59f75',
    '1594035910387-fea47794261f',
    '1615634260167-c8cdede054de',
    '1523293182086-7651a899d37f',
    '1610461888750-10bfc601b874',
    '1557170334-a9632e77c6e4',
  ],
  makeup: [
    '1596462502278-27bfdc403348',
    '1512496015851-a90fb38ba796',
    '1586495777744-4413f21062fa',
    '1522335789203-aabd1fc54bc9',
    '1503236823255-94609f598e71',
    '1599733589046-75d8a86a8c30',
    '1571781926291-c477ebfd024b',
    '1620916297397-a4a5402a3c6c',
  ],
  skincare: [
    '1620916566398-39f1143ab7be',
    '1556228578-8c89e6adf883',
    '1570172619644-dfd03ed5d881',
    '1612817288484-6f916006741a',
    '1608248543803-ba4f8c70ae0b',
    '1556228720-195a672e8a03',
    '1612817159949-195b6eb9e31a',
    '1598440947619-2c35fc9aa908',
  ],
  haircare: [
    '1522338242992-e1a54906a8da',
    '1535585209827-a15fcdbc4c2d',
    '1559599101-f09722fb4948',
    '1626015449281-9c6b0c8b9b1c',
  ],
  editorial: [
    '1487412720507-e7ab37603c6f',
    '1457972729786-0411a3b2b626',
    '1503454537195-1dcabb73ffb9',
    '1515688594390-b649af70d282',
    '1502823403499-6ccfcf4fb453',
    '1526045478516-99145907023c',
    '1488426862026-3ee34a7d66df',
    '1529139574466-a303027c1d8b',
  ],
  hero: [
    '1592945403244-b3fbafd7f539',
    '1522335789203-aabd1fc54bc9',
    '1596462502278-27bfdc403348',
  ],
} as const;
