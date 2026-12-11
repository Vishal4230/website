export type DollCategory =
  | 'All'
  | 'Carved Wood'
  | 'Painted Clay'
  | 'Heirloom Cloth'
  | 'Collector Sets';

export interface ProductVariant {
  id: string;
  name: string;
  finishDetail: string;
  priceDelta: number;
  swatchHex: string;
}

export interface DollProduct {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<DollCategory, 'All'>;
  origin: string;
  price: number;
  availability: 'In Stock' | 'Limited Run' | 'Made to Order';
  editionNote: string;
  image: string;
  galleryFocus: Array<{
    label: string;
    objectPosition: string;
    scale: number;
  }>;
  heightCm: number;
  weightGrams: number;
  craftDays: number;
  materialSummary: string;
  artisanName: string;
  description: string;
  careInstructions: string;
  rating: number;
  reviewCount: number;
  variants: ProductVariant[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
  giftWrap: boolean;
}

export interface OrderRecord {
  orderNumber: string;
  placedAt: string;
  customerName: string;
  city: string;
  paymentMethod: 'UPI' | 'Card' | 'COD';
  subtotal: number;
  shipping: number;
  giftWrapTotal: number;
  total: number;
  itemCount: number;
  itemsSummary: Array<{
    name: string;
    variantName: string;
    quantity: number;
    lineTotal: number;
  }>;
}

export const HERO_IMAGE = '/src/assets/images/hero_velan_atelier_1796985685160.jpg';

export const DOLL_PRODUCTS: DollProduct[] = [
  {
    id: 'thanjavur-natya-dancer',
    name: 'Thanjavur Natya Dancer',
    subtitle: 'Hand-balanced clay & gold zari classical figurine',
    category: 'Painted Clay',
    origin: 'Thanjavur, Tamil Nadu',
    price: 4250,
    availability: 'In Stock',
    editionNote: 'Numbered Edition of 60',
    image: '/src/assets/images/doll_thanjavur_dancer_1796985686581.jpg',
    galleryFocus: [
      { label: 'Full Form', objectPosition: '50% 50%', scale: 1 },
      { label: 'Crown & Gaze', objectPosition: '50% 24%', scale: 1.48 },
      { label: 'Zari Pleats', objectPosition: '50% 66%', scale: 1.42 },
    ],
    heightCm: 28,
    weightGrams: 740,
    craftDays: 12,
    materialSummary: 'Seasoned alluvial clay, mineral pigments, hand-stitched brocade drape',
    artisanName: 'S. Ramamurthy & Family',
    description:
      'Sculpted in the centuries-old Thanjavur Thalaiyatti tradition, this classical Bharatanatyam dancer features a subtly weighted base and finely painted temple ornaments. Every pleat of her deep garnet costume is brushed with antique gold pigment and sealed with natural resin.',
    careInstructions:
      'Dust gently with a dry soft-bristle brush. Keep away from direct humidity and prolonged afternoon sun.',
    rating: 4.9,
    reviewCount: 48,
    variants: [
      {
        id: 'garnet-gold',
        name: 'Temple Garnet & Zari',
        finishDetail: 'Deep kumkum crimson with hand-painted gold border',
        priceDelta: 0,
        swatchHex: '#8C1D2C',
      },
      {
        id: 'peacock-brass',
        name: 'Mayil Indigo & Brass',
        finishDetail: 'Mineral indigo silk tone with antique brass highlights',
        priceDelta: 350,
        swatchHex: '#1F3A4D',
      },
      {
        id: 'ivory-ochre',
        name: 'Kanchipuram Ivory & Ochre',
        finishDetail: 'Unbleached ivory drape with turmeric-ochre temple motif',
        priceDelta: 350,
        swatchHex: '#B7883B',
      },
    ],
  },
  {
    id: 'marapachi-rosewood-couple',
    name: 'Marapachi Rosewood Couple',
    subtitle: 'Heirloom red-sandal & rosewood pair in silk',
    category: 'Carved Wood',
    origin: 'Tirupati & Kumbakonam',
    price: 6800,
    availability: 'Limited Run',
    editionNote: 'Batch of 25 Pairs',
    image: '/src/assets/images/doll_marapachi_couple_1796985687072.jpg',
    galleryFocus: [
      { label: 'Full Pair', objectPosition: '50% 50%', scale: 1 },
      { label: 'Wood Carving', objectPosition: '50% 26%', scale: 1.5 },
      { label: 'Silk Drape', objectPosition: '50% 68%', scale: 1.4 },
    ],
    heightCm: 24,
    weightGrams: 890,
    craftDays: 16,
    materialSummary: 'Certified sustainably sourced rosewood, pure handloom Kanchipuram silk',
    artisanName: 'M. Arumugam Master Carver',
    description:
      'Traditionally gifted to brides and treasured across generations during Navaratri Golu, our Marapachi pair is hand-carved from solid seasoned rosewood and hand-buffed with beeswax. Each figure is tailored in removable miniature handloom ivory and crimson silk.',
    careInstructions:
      'Condition bare wood once a year with a single drop of cold-pressed sesame or beeswax polish. Spot-clean silk drapes dry.',
    rating: 5.0,
    reviewCount: 63,
    variants: [
      {
        id: 'ivory-crimson',
        name: 'Ivory & Crimson Silk',
        finishDetail: 'Traditional bridal kasavu ivory paired with temple garnet saree',
        priceDelta: 0,
        swatchHex: '#8C1D2C',
      },
      {
        id: 'unclad-heirloom',
        name: 'Bare Waxed Rosewood',
        finishDetail: 'Unclothed collector pair showcasing full hand-chiselled relief',
        priceDelta: -600,
        swatchHex: '#6A3A2A',
      },
      {
        id: 'emerald-zari',
        name: 'Emerald & Gold Zari',
        finishDetail: 'Deep forest emerald handloom silk with korvai border',
        priceDelta: 450,
        swatchHex: '#1F4B3B',
      },
    ],
  },
  {
    id: 'meenakshi-kanchipuram-cloth',
    name: 'Meenakshi Handloom Doll',
    subtitle: 'Organic cotton & pure Kanchipuram silk companion',
    category: 'Heirloom Cloth',
    origin: 'Kanchipuram, Tamil Nadu',
    price: 3450,
    availability: 'In Stock',
    editionNote: 'Small-Batch Atelier Sewn',
    image: '/src/assets/images/doll_kanchipuram_silk_1796985689660.jpg',
    galleryFocus: [
      { label: 'Full Portrait', objectPosition: '50% 50%', scale: 1 },
      { label: 'Hand Embroidery', objectPosition: '52% 32%', scale: 1.5 },
      { label: 'Pavadai Loom', objectPosition: '50% 72%', scale: 1.4 },
    ],
    heightCm: 32,
    weightGrams: 320,
    craftDays: 7,
    materialSummary: 'Unbleached organic cotton, kapok silk-cotton fill, loom-woven silk skirt',
    artisanName: 'Lakshmi Weaver Collective',
    description:
      'Designed as both a tactile childhood keepsake and an architectural nursery centerpiece, Meenakshi is filled with natural ilavam panju (silk cotton) and stitched with serene hand-embroidered features. Her mustard-ochre pavadai is cut from offcuts of authentic Kanchipuram looms, finished with braided cotton hair and handmade jasmine buds.',
    careInstructions:
      'Gentle hand wash for removable garments in cool water; air dry flat away from direct heat.',
    rating: 4.9,
    reviewCount: 74,
    variants: [
      {
        id: 'mustard-maroon',
        name: 'Mustard & Maroon Pavadai',
        finishDetail: 'Warm turmeric-gold silk skirt with deep maroon temple border',
        priceDelta: 0,
        swatchHex: '#B67B1F',
      },
      {
        id: 'rosewood-ivory',
        name: 'Lotus Pink & Ivory',
        finishDetail: 'Muted lotus-pink cotton silk paired with ivory zari weave',
        priceDelta: 0,
        swatchHex: '#B55D6E',
      },
    ],
  },
  {
    id: 'saraswati-veena-maestro',
    name: 'Carved Veena Maestro',
    subtitle: 'Hand-chiselled softwood with mineral earth pigments',
    category: 'Carved Wood',
    origin: 'Kondapalli & Swamimalai',
    price: 5100,
    availability: 'In Stock',
    editionNote: 'Signed by Master Artisan',
    image: '/src/assets/images/doll_veena_maestro_1796985688824.jpg',
    galleryFocus: [
      { label: 'Full Sculpture', objectPosition: '50% 50%', scale: 1 },
      { label: 'Carved Crown', objectPosition: '50% 24%', scale: 1.55 },
      { label: 'Miniature Veena', objectPosition: '46% 58%', scale: 1.48 },
    ],
    heightCm: 21,
    weightGrams: 560,
    craftDays: 14,
    materialSummary: 'Seasoned Tella Poniki lightwood, tamarind-seed paste, natural mineral pigments',
    artisanName: 'K. Venkatachalam Studio',
    description:
      'Carved from feather-light seasoned Tella Poniki wood and joined with traditional tamarind-seed makku paste, the Veena Maestro captures the poise of Carnatic chamber music. Coloured solely with hand-ground indigo, yellow ochre, and cinnabar earth pigments for an heirloom matte patina.',
    careInstructions:
      'Display indoors on dry timber or stone surfaces. Wipe lightly with an untreated microfiber cloth.',
    rating: 4.8,
    reviewCount: 31,
    variants: [
      {
        id: 'indigo-ochre',
        name: 'Mineral Indigo & Ochre',
        finishDetail: 'Classic matte earth-pigment palette with fine gold fretwork',
        priceDelta: 0,
        swatchHex: '#2A3B52',
      },
      {
        id: 'antique-teak',
        name: 'Smoked Teak Monochrome',
        finishDetail: 'Natural walnut-stain patina highlighting bare chisel marks',
        priceDelta: 250,
        swatchHex: '#5C402C',
      },
    ],
  },
  {
    id: 'chettinad-royal-wedding-pair',
    name: 'Chettinad Wedding Pair',
    subtitle: 'Collector teakwood duo on carved pedestal',
    category: 'Collector Sets',
    origin: 'Karaikudi, Tamil Nadu',
    price: 9400,
    availability: 'Limited Run',
    editionNote: 'Edition of 15 Sets',
    image: '/src/assets/images/doll_royal_palanquin_1796985695902.jpg',
    galleryFocus: [
      { label: 'Full Pair & Plinth', objectPosition: '50% 50%', scale: 1 },
      { label: 'Groom & Turban', objectPosition: '40% 28%', scale: 1.5 },
      { label: 'Bridal Jewelry', objectPosition: '60% 34%', scale: 1.5 },
    ],
    heightCm: 27,
    weightGrams: 1350,
    craftDays: 21,
    materialSummary: 'Burma-grade reclaimed Chettinad teak, 22k gold leaf detailing, carved base',
    artisanName: 'V. Muthukumar Atelier',
    description:
      'Inspired by the grand mansion weddings of Karaikudi, this collector pair stands upon a hand-carved floral teakwood dais. Fine brushwork renders the groom’s emerald-and-gold angavastram and the bride’s heirloom manga-malai necklace with museum precision.',
    careInstructions:
      'Delivered in a custom velvet-lined pine keepsake trunk. Avoid abrasive cleaners on gold leaf accents.',
    rating: 5.0,
    reviewCount: 22,
    variants: [
      {
        id: 'emerald-ivory',
        name: 'Emerald & Ivory Gold Leaf',
        finishDetail: 'Signature Chettinad ivory with emerald borders and 22k gold leaf',
        priceDelta: 0,
        swatchHex: '#21543E',
      },
      {
        id: 'garnet-ivory',
        name: 'Crimson & Ivory Gold Leaf',
        finishDetail: 'Deep temple crimson accent borders with carved teak plinth',
        priceDelta: 400,
        swatchHex: '#8C1D2C',
      },
    ],
  },
  {
    id: 'velan-curated-golu-ensemble',
    name: 'The Velan Atelier Trio',
    subtitle: 'Complete collector curation of three regional crafts',
    category: 'Collector Sets',
    origin: 'Thanjavur · Kumbakonam · Swamimalai',
    price: 14800,
    availability: 'Made to Order',
    editionNote: 'Signed Archival Trunk',
    image: HERO_IMAGE,
    galleryFocus: [
      { label: 'Complete Ensemble', objectPosition: '50% 50%', scale: 1 },
      { label: 'Dancer Detail', objectPosition: '23% 45%', scale: 1.55 },
      { label: 'Carved Musician', objectPosition: '78% 55%', scale: 1.55 },
    ],
    heightCm: 29,
    weightGrams: 2250,
    craftDays: 24,
    materialSummary: 'Hand-painted clay dancer, rosewood bridal couple, and carved dark-wood veena musician',
    artisanName: 'Velan Master Guild',
    description:
      'Our flagship curatorial archive uniting three distinct South Indian doll-making lineages in one numbered cedarwood presentation box. Includes hand-numbered provenance cards signed by each master family and bespoke brass stand mounts.',
    careInstructions:
      'Store inside the accompanying cedar presentation chest with included silica linen pouches between festive seasons.',
    rating: 5.0,
    reviewCount: 19,
    variants: [
      {
        id: 'archival-complete',
        name: 'Archival Trio + Cedar Box',
        finishDetail: 'Includes numbered provenance certificate and cedarwood storage trunk',
        priceDelta: 0,
        swatchHex: '#8C1D2C',
      },
      {
        id: 'golu-ceremonial',
        name: 'Ceremonial Trio + Brass Lamps',
        finishDetail: 'Adds a pair of hand-cast Kumbakonam brass miniature vilakkus',
        priceDelta: 1650,
        swatchHex: '#9A7432',
      },
    ],
  },
];

export const CRAFT_STEPS = [
  {
    step: '01',
    title: '01. Seasoning & Grain Selection',
    subtitle: 'Six months of natural air-curing',
    duration: '180 Days Prep',
    origin: 'Kumbakonam Timber Yard',
    description:
      'Every wooden figure begins as reclaimed Chettinad teak, rosewood, or light Poniki timber seasoned naturally in shaded courtyards. Proper moisture equilibrium prevents hairline splitting across decades of seasonal display.',
    materialNotes: [
      'Zero synthetic resin fillers or kiln-forced warping',
      'Hand-selected tight grain for facial expression carving',
      'Sustainably certified forestry & reclaimed architectural wood',
    ],
  },
  {
    step: '02',
    title: '02. Chiselling & Mineral Pigments',
    subtitle: 'Stone-ground earth colors and tamarind paste',
    duration: '9–14 Days Handwork',
    origin: 'Thanjavur & Swamimalai Guilds',
    description:
      'Master carvers shape each posture with twenty-four specialized steel chisels before smoothing joints with traditional tamarind-seed paste. Facial contours are painted with single-hair squirrel brushes using hand-ground indigo, ochre, and cinnabar minerals.',
    materialNotes: [
      'Non-toxic natural earth pigments with soft matte finish',
      'Weighted bases calibrated by hand for balanced poise',
      'Signed on the underside by the lead guild craftsperson',
    ],
  },
  {
    step: '03',
    title: '03. Kanchipuram Silk Tailoring',
    subtitle: 'Miniature handloom garments cut from authentic weaves',
    duration: '3–5 Days Finishing',
    origin: 'Kanchipuram Weaver Looms',
    description:
      'Rather than printed fabric scraps, our atelier partners directly with fourth-generation Kanchipuram silk weavers. Miniature pavadais, veshtis, and korvai borders are pleated and hand-tacked to fit each doll’s exact silhouette.',
    materialNotes: [
      'Genuine mulberry silk with tested antique gold zari',
      'Removable stitched garments for heirloom preservation',
      'Wrapped in unbleached khadi cloth inside keepsake packaging',
    ],
  },
];

export const COLLECTOR_TESTIMONIALS = [
  {
    name: 'Meenakshi Sundaram',
    role: 'Architectural Conservator, Mylapore, Chennai',
    quote:
      'Before discovering Velan Heritage, finding authentic Marapachi dolls with true rosewood grain and unhurried facial carving meant visiting three towns. Our Chettinad pair arrived in a cedar trunk with hand-signed provenance and became the centerpiece of our annual Golu.',
    edition: 'Chettinad Wedding Pair',
  },
  {
    name: 'Dr. Kavitha Raghavan',
    role: 'Classical Vocalist & Collector, Bengaluru',
    quote:
      'The weight, matte mineral finish, and quiet expression on the Veena Maestro feel closer to a gallery sculpture than commercial handicraft. Guests immediately ask which temple museum it came from.',
    edition: 'Carved Veena Maestro',
  },
  {
    name: 'Ananya Subramanian',
    role: 'Founder, Loom & Stone Interiors, Mumbai',
    quote:
      'We gifted the Meenakshi Handloom Doll for my niece’s first naming ceremony. The softness of the organic cotton and authentic Kanchipuram border turned a gift into a keepsake her family displays every single day.',
    edition: 'Meenakshi Handloom Doll',
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
