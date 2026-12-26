import type { Product } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_royal_salon_1798275456359.jpg';
export const BRAND_CREST = '/assets/aistudio/Gemini_Generated_Image_b0ebdcee.jpeg';

export const SHOWROOM_INFO = {
  city: 'Kasur',
  region: 'Dipalpur Road, Bypass Gol Chakkar, Faqeeri Wala, Tehsil & District Kasur',
  shortRegion: 'Dipalpur Road, Faqeeri Wala, Kasur',
  hours: 'Saturday – Thursday · Open All Day (Friday Closed)',
  phoneDisplay: '0320-4811740',
  phoneHref: 'tel:+923204811740',
  whatsappHref: 'https://wa.me/923204811740',
  appointmentNote: 'Walk-in showroom visits and private room consultations available daily.',
};

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

export const GALLERY_SHOWCASES: GalleryItem[] = [
  {
    id: 'majlis-lounge',
    title: 'Royal Majlis Reception Lounge',
    subtitle: 'Midnight navy tufted modular seating · Custom walnut tables',
    imageUrl: '/src/assets/images/gallery_majlis_lounge_1798276835070.jpg',
  },
  {
    id: 'dressing-suite',
    title: 'Fluted Walnut Dressing Suite',
    subtitle: 'Built-to-measure cabinetry · Velvet ottoman bench',
    imageUrl: '/src/assets/images/gallery_dressing_suite_1798276835501.jpg',
  },
  {
    id: 'private-salon',
    title: 'Architectural Living Salon',
    subtitle: 'Smoked walnut sofa · Brass accents & dark slate flooring',
    imageUrl: '/src/assets/images/hero_royal_salon_1798275456359.jpg',
  },
];

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: 'sovereign-wingback',
    skuBase: 'ZZ-LV-101',
    name: 'Sovereign Velvet Wingback',
    category: 'Living',
    shortTag: 'Signature Piece',
    price: 0,
    leadTime: '3–4 Weeks',
    dimensions: 'W 86 × D 92 × H 118 cm',
    materials: 'Kiln-dried walnut, brushed antique gold leaf, silk-mohair velvet',
    description:
      'Modeled directly after our house crest, the Sovereign Wingback unites deep diamond tufting with hand-carved cabriole walnut rails gilded in matte antique brass.',
    craftNote: 'Individually carved cabriole legs with mortise-and-tenon joinery and hand-tied coil springs.',
    imageUrl: '/src/assets/images/product_velvet_armchair_1798275456535.jpg',
    featured: true,
    finishes: [
      { id: 'navy-gold', label: 'Midnight Velvet / Antique Gold', swatchHex: '#132B4F', priceDelta: 0, skuSuffix: 'NVG' },
      { id: 'emerald-brass', label: 'Emerald Velvet / Brushed Brass', swatchHex: '#1A3B34', priceDelta: 0, skuSuffix: 'EMB' },
      { id: 'ivory-walnut', label: 'Alabaster Bouclé / Smoked Walnut', swatchHex: '#E8E2D5', priceDelta: 0, skuSuffix: 'IVW' },
    ],
  },
  {
    id: 'crescent-boucle-sofa',
    skuBase: 'ZZ-LV-108',
    name: 'Crescent Fluted Sofa',
    category: 'Living',
    shortTag: 'Best Seller',
    price: 0,
    leadTime: '4–5 Weeks',
    dimensions: 'W 238 × D 98 × H 78 cm',
    materials: 'Belgian wool bouclé, fluted American walnut plinth, solid brass feet',
    description:
      'An enveloping curved three-seater anchored by a ribbon of vertical fluted walnut and delicate tapered brass legs. Engineered for deep conversational comfort.',
    craftNote: 'High-resilience layered feather-down core wrapped in stain-resistant architectural bouclé.',
    imageUrl: '/src/assets/images/product_walnut_sofa_1798275457217.jpg',
    featured: true,
    finishes: [
      { id: 'alabaster', label: 'Alabaster Bouclé / Smoked Walnut', swatchHex: '#EFEAE0', priceDelta: 0, skuSuffix: 'ALB' },
      { id: 'navy-velvet', label: 'Obsidian Navy Velvet / Walnut', swatchHex: '#14243B', priceDelta: 0, skuSuffix: 'NVY' },
      { id: 'slate-linen', label: 'Warm Slate Linen / Natural Walnut', swatchHex: '#5D646E', priceDelta: 0, skuSuffix: 'SLT' },
    ],
  },
  {
    id: 'marquina-dining-table',
    skuBase: 'ZZ-DN-204',
    name: 'Marquina Twin-Pedestal Table',
    category: 'Dining',
    shortTag: 'Limited Run',
    price: 0,
    leadTime: '5–6 Weeks',
    dimensions: 'W 240 × D 110 × H 76 cm',
    materials: 'Honed Nero Marquina marble, solid fluted walnut cylinders, brass collars',
    description:
      'Sculptural Spanish Nero Marquina marble with crisp mineral veining balanced atop twin fluted walnut pedestals. Comfortably seats eight guests.',
    craftNote: 'Sealed matte stone finish resists heat rings while retaining natural tactile cool sheen.',
    imageUrl: '/src/assets/images/product_marble_dining_1798275457247.jpg',
    featured: true,
    finishes: [
      { id: 'nero-walnut', label: 'Nero Marquina / Fluted Walnut', swatchHex: '#1C1E22', priceDelta: 0, skuSuffix: 'NRW' },
      { id: 'calacatta-ebony', label: 'Calacatta Viola / Ebonized Oak', swatchHex: '#D8CFC9', priceDelta: 0, skuSuffix: 'CVE' },
    ],
  },
  {
    id: 'atelier-channel-bed',
    skuBase: 'ZZ-BD-302',
    name: 'Nocturne Channeled Bed',
    category: 'Bedroom',
    shortTag: 'Showroom Favorite',
    price: 0,
    leadTime: '2–3 Weeks',
    dimensions: 'W 202 × D 224 × H 142 cm (King)',
    materials: 'Midnight slate performance velvet, solid brass border inlay, walnut frame',
    description:
      'Tall architectural vertical channels framed in satin-brushed brass bring serene suite presence to the primary bedroom.',
    craftNote: 'Acoustic-dampened headboard panel with hidden steel interlocking rails for silent support.',
    imageUrl: '/src/assets/images/product_canopy_bed_1798275456402.jpg',
    featured: true,
    finishes: [
      { id: 'slate-brass', label: 'Midnight Slate / Satin Brass', swatchHex: '#1C2838', priceDelta: 0, skuSuffix: 'SLB' },
      { id: 'sand-brass', label: 'Oat Linen / Satin Brass', swatchHex: '#CFC6B8', priceDelta: 0, skuSuffix: 'SNB' },
    ],
  },
  {
    id: 'ribbed-walnut-credenza',
    skuBase: 'ZZ-ST-401',
    name: 'Mezzanine Ribbed Credenza',
    category: 'Storage',
    shortTag: 'Signature Piece',
    price: 0,
    leadTime: '3–4 Weeks',
    dimensions: 'W 195 × D 48 × H 82 cm',
    materials: 'Solid walnut tambour doors, honed black marble top, solid brass pulls',
    description:
      'Four soft-close fluted walnut doors beneath a single mitered marble slab, fitted with custom knurled brass pulls and interior velvet-lined trays.',
    craftNote: 'Concealed cord routing channels make this equally suited for formal dining or media salons.',
    imageUrl: '/src/assets/images/product_brass_credenza_1798275457156.jpg',
    featured: true,
    finishes: [
      { id: 'smoked-walnut', label: 'Smoked Walnut / Nero Marble', swatchHex: '#4E3629', priceDelta: 0, skuSuffix: 'SMW' },
      { id: 'ebony-brass', label: 'Ebonized Ash / Dark Marble', swatchHex: '#1F2024', priceDelta: 0, skuSuffix: 'EBB' },
    ],
  },
  {
    id: 'plinth-coffee-table',
    skuBase: 'ZZ-LV-115',
    name: 'Vesper Beveled Coffee Table',
    category: 'Living',
    price: 0,
    leadTime: '2 Weeks',
    dimensions: 'W 135 × D 80 × H 36 cm',
    materials: 'Solid oiled American walnut, recessed brass shadow reveal',
    description:
      'A low geometric monolith featuring chamfered canted edges and a delicate recessed brass shadow line across stone floors and woven rugs.',
    craftNote: 'Hand-rubbed hardwax oil preserves open walnut grain with effortless daily upkeep.',
    imageUrl: '/src/assets/images/product_coffee_table_new_1798276832723.jpg',
    featured: true,
    finishes: [
      { id: 'oiled-walnut', label: 'Oiled Walnut', swatchHex: '#5A3E2D', priceDelta: 0, skuSuffix: 'OLW' },
      { id: 'espresso-oak', label: 'Espresso Oak', swatchHex: '#2B211C', priceDelta: 0, skuSuffix: 'ESO' },
    ],
  },
  {
    id: 'solstice-floor-lamp',
    skuBase: 'ZZ-AC-504',
    name: 'Solstice Brass Floor Lamp',
    category: 'Accents',
    shortTag: 'Atelier Series',
    price: 0,
    leadTime: '1–2 Weeks',
    dimensions: 'Ø 38 × H 164 cm',
    materials: 'Unlacquered brushed brass stem, pleated ivory linen drum shade, marble base',
    description:
      'Warm ambient column lighting anchored by a lathe-turned Nero marble cylinder and crisp tactile brass pull switch.',
    craftNote: 'Fitted with warm ambient dimmable LED filament lighting.',
    imageUrl: '/src/assets/images/product_floor_lamp_new_1798276832920.jpg',
    finishes: [
      { id: 'aged-brass', label: 'Antique Brass / Ivory Linen', swatchHex: '#B6934C', priceDelta: 0, skuSuffix: 'AGB' },
      { id: 'bronze-linen', label: 'Burnished Bronze / Parchment', swatchHex: '#5C4A38', priceDelta: 0, skuSuffix: 'BRP' },
    ],
  },
  {
    id: 'pavilion-console-desk',
    skuBase: 'ZZ-ST-412',
    name: 'Pavilion Writing Desk',
    category: 'Storage',
    price: 0,
    leadTime: '3–4 Weeks',
    dimensions: 'W 152 × D 68 × H 75 cm',
    materials: 'Full-grain navy leather blotter, dark walnut drawers, brass stretcher',
    description:
      'Designed for private studies and executive libraries with three dovetailed drawers, concealed cable management, and an inlaid navy leather writing surface.',
    craftNote: 'Soft-closing bronze slides rated for decades of daily architectural use.',
    imageUrl: '/src/assets/images/product_console_desk_new_1798276833816.jpg',
    finishes: [
      { id: 'walnut-navy', label: 'Dark Walnut / Navy Leather', swatchHex: '#182A44', priceDelta: 0, skuSuffix: 'WNL' },
      { id: 'walnut-cognac', label: 'Dark Walnut / Saddle Leather', swatchHex: '#7B4E2D', priceDelta: 0, skuSuffix: 'WCL' },
    ],
  },
  {
    id: 'arch-gallery-mirror',
    skuBase: 'ZZ-AC-519',
    name: 'Aurelia Arched Gallery Mirror',
    category: 'Accents',
    price: 0,
    leadTime: '1–2 Weeks',
    dimensions: 'W 88 × D 4 × H 196 cm',
    materials: 'Hand-welded slim brass frame, low-iron silvered beveled glass',
    description:
      'Full-length floor or wall-mounted arch mirror proportioned to expand natural gallery light across foyers and dressing suites.',
    craftNote: 'Includes concealed French cleat hardware and brass anti-tip floor anchors.',
    imageUrl: '/src/assets/images/product_arch_mirror_new_1798276833408.jpg',
    finishes: [
      { id: 'satin-brass', label: 'Satin Antique Brass', swatchHex: '#C9A456', priceDelta: 0, skuSuffix: 'SAB' },
      { id: 'obsidian-steel', label: 'Blackened Steel', swatchHex: '#252A34', priceDelta: 0, skuSuffix: 'OBS' },
    ],
  },
];
