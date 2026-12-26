import { ArrowRight, Clock, MapPin, Phone, ShieldCheck, Truck, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  BRAND_CREST,
  CATALOG_PRODUCTS,
  GALLERY_SHOWCASES,
  HERO_IMAGE,
  SHOWROOM_INFO,
  type GalleryItem,
} from '../data/catalog';
import type { Product, ProductCategory } from '../types';
import { ProductVisual } from './ProductVisual';

interface StorefrontHomeProps {
  onSelectProduct: (product: Product) => void;
  onScrollToSection: (sectionId: string) => void;
}

const CRAFTSMANSHIP_PILLARS = [
  {
    title: 'Kiln-Dried Hardwoods',
    detail: 'Quarter-sawn walnut and solid oak shaped with classic mortise-and-tenon joinery.',
  },
  {
    title: 'Tailored Upholstery',
    detail: 'Silk-mohair velvets, Belgian bouclé, and full-grain leather upholstered to order.',
  },
  {
    title: 'Custom Dimensions',
    detail: 'Every sofa, dining table, and bedroom suite can be proportioned for your home.',
  },
  {
    title: 'All Pakistan Delivery',
    detail: 'Safe, protective packing and reliable furniture delivery to every city across Pakistan.',
  },
];

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Living',
  'Dining',
  'Bedroom',
  'Storage',
  'Accents',
];

export function StorefrontHome({ onSelectProduct, onScrollToSection }: StorefrontHomeProps) {
  const [category, setCategory] = useState<'All' | ProductCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleProducts = useMemo(() => {
    if (category === 'All') return CATALOG_PRODUCTS;
    return CATALOG_PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  return (
    <div className="w-full">
      {/* Editorial Hero */}
      <section
        id="hero"
        className="relative w-full min-h-[620px] lg:min-h-[700px] flex items-end lg:items-center overflow-hidden border-b border-[#C9A456]/15"
      >
        <img
          src={HERO_IMAGE}
          alt="Zamzam Furniture architectural living room salon"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070D17]/95 via-[#070D17]/75 to-[#070D17]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070D17] via-transparent to-[#070D17]/30"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#DFC07D] mb-4">
              {SHOWROOM_INFO.city}, Punjab · Established 1998
            </p>
            <h1 className="font-display text-[clamp(2.75rem,5.2vw,4.5rem)] leading-[1.06] font-semibold text-[#F3EFE6] [text-wrap:balance]">
              Heirloom Furniture Shaped for Quiet Grandeur
            </h1>
            <p className="mt-6 text-base md:text-lg text-[#C7D0DE] leading-relaxed max-w-xl">
              Discover Zamzam Furniture’s handcrafted collection of fluted walnut, honed
              marble, and tufted midnight velvet—crafted individually in our showroom for
              private residences and salons.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onScrollToSection('collection')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-[#C9A456] text-[#070D17] text-sm font-semibold hover:bg-[#DFC07D] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={SHOWROOM_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md border border-[#C9A456]/50 bg-[#070D17]/65 text-[#F3EFE6] text-sm font-semibold hover:border-[#DFC07D] hover:text-[#DFC07D] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#DFC07D]" />
                <span className="font-mono tabular-nums">{SHOWROOM_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm text-[#C7D0DE]">
              <span>{SHOWROOM_INFO.shortRegion}</span>
              <span aria-hidden="true" className="text-[#C9A456]">·</span>
              <span className="text-[#F3EFE6]">All Pakistan Delivery</span>
              <span aria-hidden="true" className="text-[#C9A456]">·</span>
              <a
                href={SHOWROOM_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DFC07D] hover:text-[#F3EFE6] transition-colors underline underline-offset-4"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4-column Craftsmanship Strip */}
      <section className="border-b border-[#C9A456]/12 bg-[#0B1422]">
        <div className="max-w-[1280px] mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CRAFTSMANSHIP_PILLARS.map((pillar, i) => (
            <div key={pillar.title} className="space-y-2">
              <p className="font-mono text-xs text-[#C9A456] tabular-nums">0{i + 1}.</p>
              <h2 className="text-base font-semibold text-[#F3EFE6]">{pillar.title}</h2>
              <p className="text-sm text-[#A7B1C2] leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Full Showcase Collection (No prices, no Add to Bag, no separate page) */}
      <section id="collection" className="max-w-[1280px] mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#C9A456]/12">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C9A456] mb-2">
              Signature Collection
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#F3EFE6]">
              Handcrafted Atelier Pieces
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter showcase by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#0B1422] border border-[#C9A456]/15 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#C9A456] text-[#070D17]'
                      : 'text-[#A7B1C2] hover:text-[#F3EFE6]'
                  }`}
                >
                  {cat === 'All' ? 'All Pieces' : cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col bg-[#0B1422] border border-[#C9A456]/15 rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C9A456]/35"
            >
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="aspect-[4/3] w-full block overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A456]"
                aria-label={`View details for ${product.name}`}
              >
                <ProductVisual
                  name={product.name}
                  imageUrl={product.imageUrl}
                  sku={product.skuBase}
                  className="w-full h-full"
                />
              </button>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-[#A7B1C2] mb-2">
                  <span>{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.leadTime}</span>
                  {product.shortTag && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#DFC07D]">{product.shortTag}</span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="text-left cursor-pointer"
                >
                  <h3 className="text-lg font-semibold text-[#F3EFE6] group-hover:text-[#DFC07D] transition-colors">
                    {product.name}
                  </h3>
                </button>

                <p className="mt-1.5 text-sm text-[#A7B1C2] line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                <div className="mt-auto pt-5 flex items-center justify-between gap-4 border-t border-[#C9A456]/10">
                  <div className="flex items-center gap-1.5">
                    {product.finishes.map((f) => (
                      <span
                        key={f.id}
                        title={f.label}
                        className="w-3.5 h-3.5 rounded-full border border-white/25"
                        style={{ backgroundColor: f.swatchHex }}
                      />
                    ))}
                    <span className="text-xs text-[#A7B1C2] ml-1">
                      {product.finishes.length} finishes
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFC07D] hover:text-[#F3EFE6] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Editorial Interior Gallery */}
      <section id="gallery" className="border-t border-[#C9A456]/12 bg-[#0B1422]">
        <div className="max-w-[1280px] mx-auto px-6 py-20">
          <div className="pb-10 border-b border-[#C9A456]/12">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C9A456] mb-2">
              Interior Gallery
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#F3EFE6]">
              Bespoke Spaces & Salons
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {GALLERY_SHOWCASES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`group relative overflow-hidden rounded-lg border border-[#C9A456]/15 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A456] ${
                  idx === 0 ? 'lg:col-span-12 aspect-[16/9] max-h-[520px]' : 'lg:col-span-6 aspect-[16/10]'
                }`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070D17]/85 via-[#070D17]/20 to-transparent"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#F3EFE6]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#C7D0DE]">{item.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship & House Emblem */}
      <section id="craftsmanship" className="border-t border-[#C9A456]/12 bg-[#070D17]">
        <div className="max-w-[1280px] mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[380px] aspect-square rounded-lg overflow-hidden border border-[#C9A456]/25 bg-[#081320]">
              <img
                src={BRAND_CREST}
                alt="Official Zamzam Furniture royal fountain armchair crest"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A456]">
              House Emblem & Heritage
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#F3EFE6] leading-tight [text-wrap:balance]">
              Built to Order with Architectural Precision
            </h2>
            <p className="text-base text-[#A7B1C2] leading-relaxed max-w-2xl">
              Inspired by our signature fountain-and-armchair medallion, every Zamzam
              Furniture piece unites hand-selected kiln-dried walnut, honed marble, and
              tailored velvet upholstery crafted by master joiners for lasting presence.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-[#C9A456] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F3EFE6]">All Pakistan Delivery</h3>
                  <p className="text-sm text-[#A7B1C2] mt-1">
                    Careful protective packing and nationwide delivery straight to your home
                    anywhere in Pakistan.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#C9A456] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F3EFE6]">Bespoke Sizing</h3>
                  <p className="text-sm text-[#A7B1C2] mt-1">
                    Choose custom fabrics, wood stains, and dimensions tailored directly in
                    our showroom.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Showroom & Location Section (Kasur) */}
      <section id="showroom" className="border-t border-[#C9A456]/12 bg-[#0B1422]">
        <div className="max-w-[1280px] mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A456]">
              Visit Our Showroom
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#F3EFE6] leading-tight">
              Zamzam Furniture · {SHOWROOM_INFO.city}
            </h2>
            <p className="text-base text-[#A7B1C2] leading-relaxed max-w-xl">
              {SHOWROOM_INFO.appointmentNote} Experience our walnut finishes, marble slabs,
              and velvet upholstery swatches in person at our {SHOWROOM_INFO.city} showroom.
            </p>

            <div className="pt-4 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C9A456] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#A7B1C2]">Location</p>
                  <p className="text-base font-medium text-[#F3EFE6]">
                    {SHOWROOM_INFO.region}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#C9A456] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#A7B1C2]">Showroom Hours</p>
                  <p className="text-base font-medium text-[#F3EFE6]">
                    {SHOWROOM_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#C9A456] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#A7B1C2]">Phone / WhatsApp</p>
                  <a
                    href={SHOWROOM_INFO.phoneHref}
                    className="font-mono text-base font-medium text-[#DFC07D] hover:text-[#F3EFE6] transition-colors tabular-nums"
                  >
                    {SHOWROOM_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <a
                href={SHOWROOM_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C9A456] text-[#070D17] text-sm font-semibold hover:bg-[#DFC07D] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>Call {SHOWROOM_INFO.phoneDisplay}</span>
              </a>
              <a
                href={SHOWROOM_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#C9A456]/40 text-[#F3EFE6] text-sm font-medium hover:border-[#DFC07D] hover:text-[#DFC07D] transition-colors whitespace-nowrap"
              >
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-[#C9A456]/25 bg-[#070D17] aspect-[4/3]">
              <img
                src="/src/assets/images/product_velvet_armchair_1798275456535.jpg"
                alt="Zamzam Furniture Kasur showroom centerpiece armchair"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Viewer */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
        >
          <div
            className="relative max-w-5xl w-full bg-[#0B1422] border border-[#C9A456]/25 rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-md bg-[#070D17]/80 border border-[#C9A456]/30 flex items-center justify-center text-[#F3EFE6] hover:border-[#C9A456] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxItem.imageUrl}
              alt={lightboxItem.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-cover"
            />
            <div className="p-6">
              <h3 className="font-display text-2xl font-semibold text-[#F3EFE6]">
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-[#A7B1C2] mt-1">{lightboxItem.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
