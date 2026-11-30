// Search titles and descriptions built around the client's target keywords (2026-11-30).
// Saatvik is a supplier (company profile: it connects manufacturers with businesses), so keywords that say
// "manufacturer" are written as "supplier" here until the client confirms they manufacture in-house.
// Titles stay under ~60 characters and descriptions under ~160 so search results do not cut them off.

export interface PageSeo { title: string; description: string; keywords: string[] }

export const homeSeo: PageSeo = {
  title: 'Makhana Wholesale Supplier in India | Saatvik International',
  description: 'Pune-based makhana supplier in India: raw and flavoured makhana, jowar, quinoa and chickpea puffs and freeze-dried fruits. Healthy snacks wholesale, private label and export.',
  keywords: [
    'Makhana wholesale supplier India', 'Makhana supplier in India', 'Makhana supplier in Pune',
    'Healthy snacks wholesale supplier', 'Makhana exporter India', 'Raw makhana bulk supplier',
    'Private label makhana India', 'Jowar puffs bulk supplier', 'Freeze dried fruits bulk supplier',
  ],
};

/** Per product page. Products not listed keep the default title and description. */
export const productSeo: Record<string, PageSeo> = {
  'raw-makhana': {
    title: 'Raw Makhana Bulk Supplier, 4 to 7 Sutta | Saatvik International',
    description: 'Raw makhana bulk supplier in India: 4, 5, 6 and 7 sutta grades from farmers, for wholesale, repacking, private label and export. Request a quote.',
    keywords: ['Raw makhana bulk supplier', 'Makhana wholesale supplier India', 'Makhana exporter India', 'Makhana supplier in Pune'],
  },
  'flavoured-makhana': {
    title: 'Flavoured Makhana Supplier & Private Label | Saatvik International',
    description: 'Roasted and flavoured makhana in 8 flavours, in bulk or under your brand. Private label makhana in India, with food-grade, nitrogen-flushed packing.',
    keywords: ['Flavoured makhana supplier', 'Private label makhana India', 'Makhana wholesale supplier India'],
  },
  'jowar-puffs': {
    title: 'Jowar Puffs Bulk Supplier | Saatvik International',
    description: 'Jowar puffs bulk supplier in India: 4 flavours for wholesale, retail, vending and private label. Food-grade, nitrogen-flushed packing.',
    keywords: ['Jowar puffs bulk supplier', 'Healthy snacks wholesale supplier'],
  },
  'quinoa-puffs': {
    title: 'Quinoa Puffs Supplier in India | Saatvik International',
    description: 'Quinoa puffs supplier in India: 5 flavours in bulk or private label, for distributors, retail chains and food brands. Request a quote.',
    keywords: ['Quinoa puffs supplier India', 'Healthy snacks wholesale supplier'],
  },
  'chickpea-puffs': {
    title: 'Chickpea Puffs Bulk Supplier | Saatvik International',
    description: 'Chickpea puffs in 4 flavours, in bulk or under your brand, for wholesale, retail and corporate supply across India and for export.',
    keywords: ['Chickpea puffs bulk supplier', 'Healthy snacks wholesale supplier'],
  },
  'freeze-dried-mango-cubes': {
    title: 'Freeze-Dried Mango Supplier in India | Saatvik International',
    description: 'Freeze-dried mango cubes supplier in India, in bulk for food brands, HORECA, private label and export. Moisture-resistant, food-grade packing.',
    keywords: ['Freeze dried mango supplier India', 'Freeze dried fruits bulk supplier'],
  },
  'freeze-dried-strawberry-slices': {
    title: 'Freeze-Dried Strawberry Slices in Bulk | Saatvik International',
    description: 'Freeze-dried strawberry slices from a freeze-dried fruits bulk supplier in India, for cereals, desserts, HORECA, private label and export.',
    keywords: ['Freeze dried fruits bulk supplier'],
  },
  'freeze-dried-banana-slices': {
    title: 'Freeze-Dried Banana Slices in Bulk | Saatvik International',
    description: 'Freeze-dried banana slices from a freeze-dried fruits bulk supplier in India, for food brands, HORECA, private label and export.',
    keywords: ['Freeze dried fruits bulk supplier'],
  },
  'freeze-dried-black-jamun': {
    title: 'Freeze-Dried Black Jamun in Bulk | Saatvik International',
    description: 'Freeze-dried black jamun from a freeze-dried fruits bulk supplier in India, for trail mixes, nutrition brands, private label and export.',
    keywords: ['Freeze dried fruits bulk supplier'],
  },
  'freeze-dried-pineapple-slices': {
    title: 'Freeze-Dried Pineapple Slices in Bulk | Saatvik International',
    description: 'Freeze-dried pineapple slices from a freeze-dried fruits bulk supplier in India, for food brands, HORECA, private label and export.',
    keywords: ['Freeze dried fruits bulk supplier'],
  },
};

export const catalogSeo: PageSeo = {
  title: 'Healthy Snacks Wholesale Supplier: All Products | Saatvik International',
  description: 'Makhana, millet-based puffs and freeze-dried fruits from a healthy snacks wholesale supplier in India. Bulk, private label and export enquiries.',
  keywords: ['Healthy snacks wholesale supplier', 'Makhana wholesale supplier India', 'Freeze dried fruits bulk supplier'],
};

export const exportSeo: PageSeo = {
  title: 'Makhana Exporter India: Export Query | Saatvik International',
  description: 'Makhana exporter in India for importers and distributors worldwide: makhana, millet-based puffs and freeze-dried fruits, in bulk or private label.',
  keywords: ['Makhana exporter India', 'Freeze dried fruits bulk supplier'],
};

export const servicesSeo: PageSeo = {
  title: 'Private Label Makhana & Snacks in India | Saatvik International',
  description: 'Private label makhana in India, plus puffs and freeze-dried fruits under your brand: sourcing, flavours, customised packing and pan-India delivery.',
  keywords: ['Private label makhana India', 'Healthy snacks wholesale supplier'],
};
