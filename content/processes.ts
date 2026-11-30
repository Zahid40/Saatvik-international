// How each category is made. Client copy 2026-11-30, verbatim (only the step titles are split from the text).
// Shown in the product catalogue on each product sheet.

export interface ProcessStep { title: string; text: string }

export const roastedMakhanaProcess: ProcessStep[] = [
  { title: 'Raw Makhana Selection', text: 'Quality makhana is sourced from farmers and cleaned to remove impurities.' },
  { title: 'Grading', text: 'Makhana is sorted according to quality - broken, damaged and discoloured pieces are separated.' },
  { title: 'Roasting', text: 'Makhana is roasted to achieve a light and crispy texture.' },
  { title: 'Flavouring', text: 'Different seasoning blends are added, such as peri-peri, cheese, masala and other flavours.' },
  { title: 'Cooling & Quality Check', text: 'Makhana is cooled and checked for taste, texture and quality.' },
  { title: 'Packaging', text: 'Finished makhana is packed in food-grade packaging, often with nitrogen flushing to preserve freshness and crunch.' },
];

export const puffsProcess: ProcessStep[] = [
  { title: 'Raw Material Selection', text: 'Quality millet grains or flour are selected and cleaned.' },
  { title: 'Grinding & Mixing', text: 'Grains are ground and blended with other ingredients.' },
  { title: 'Extrusion', text: 'The mixture is cooked under controlled heat and pressure to create puffed shapes.' },
  { title: 'Drying', text: 'Puffs are dried to achieve a crispy texture.' },
  { title: 'Flavouring', text: 'Seasonings are added to create different flavours.' },
  { title: 'Packaging', text: 'Puffs are quality-checked and packed in food-grade packaging, often with nitrogen flushing to preserve freshness' },
];

export const freezeDriedProcess: ProcessStep[] = [
  { title: 'Fruit Selection', text: 'Fresh, ripe fruits are selected and inspected for quality.' },
  { title: 'Washing & Cleaning', text: 'Fruits are thoroughly washed to remove dirt and impurities.' },
  { title: 'Cutting & Slicing', text: 'Fruits are cut into uniform slices or pieces as required.' },
  { title: 'Freezing', text: 'Prepared fruits are frozen at very low temperatures.' },
  { title: 'Freeze Drying/ Sublimation', text: 'Frozen fruits are placed in a vacuum chamber, where ice is removed through sublimation, preserving their structure and flavour.' },
  { title: 'Packaging', text: 'Finished fruits are packed in moisture-resistant, food-grade packaging to maintain crispness and freshness.' },
];

/** Process shown for a product, or none (raw makhana is sold unroasted, so the roasting process does not apply). */
export function processFor(productId: string, category: string): { title: string; steps: ProcessStep[] } | null {
  if (productId === 'flavoured-makhana') return { title: 'Process for roasted makhana', steps: roastedMakhanaProcess };
  if (category === 'puffs') return { title: 'Process for puffs', steps: puffsProcess };
  if (category === 'freeze-dried-fruits') return { title: 'Process for freeze-dried fruits', steps: freezeDriedProcess };
  return null;
}

/** About Us copy for the Our Story page and the catalogue. Client 2026-11-30, verbatim. */
export const aboutUsParagraphs: string[] = [
  'Saatvik International is a trusted supplier of quality healthy snacking products, catering to wholesale buyers, distributors, corporate clients, private-label brands and international markets.',
  'With over 4 years of experience in the healthy snacking industry, we have built a growing portfolio of premium food products, including raw makhana, roasted and flavoured makhana, millet-based puffs and freeze-dried fruits.',
  'Founded with a vision to connect quality food products with markets across the globe, Saatvik International focuses on reliable sourcing, consistent quality and long-term business partnerships.',
  'We offer flexible B2B solutions across bulk supply, wholesale, private labelling, corporate requirements and exports, catering to diverse business needs in domestic and international markets.',
  'Our Commitment to Quality remains at the heart of everything we do. We prioritise food-grade packaging and nitrogen-flushed packing to help preserve product freshness and quality.',
  'At Saatvik International, we believe in building partnerships through quality, reliability and a commitment to delivering value and offering flexible solutions to meet diverse domestic and international requirements.',
];
