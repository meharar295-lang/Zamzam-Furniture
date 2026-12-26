import { MapPin, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SHOWROOM_INFO } from '../data/catalog';
import type { Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onVisitShowroom: () => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onVisitShowroom,
}: ProductDetailModalProps) {
  const [selectedFinishId, setSelectedFinishId] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedFinishId(product.finishes[0]?.id ?? '');
    }
  }, [product]);

  if (!product) return null;

  const activeFinish =
    product.finishes.find((f) => f.id === selectedFinishId) ?? product.finishes[0];
  const fullSku = `${product.skuBase}-${activeFinish?.skuSuffix ?? 'STD'}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#0B1422] border border-[#C9A456]/25 rounded-lg overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Media */}
          <div className="md:col-span-6 relative min-h-[300px] md:min-h-[480px] bg-[#070D17]">
            <ProductVisual
              name={product.name}
              imageUrl={product.imageUrl}
              elevationKind={product.elevationKind}
              sku={fullSku}
              className="w-full h-full"
            />
          </div>

          {/* Details (No price tag, no Add to Bag) */}
          <div className="md:col-span-6 p-6 md:p-8 flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#C9A456] tracking-wider">
                  {fullSku} · {product.category}
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold text-[#F3EFE6] leading-tight">
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close product details"
                onClick={onClose}
                className="w-9 h-9 rounded-md border border-[#C9A456]/20 flex items-center justify-center text-[#A7B1C2] hover:text-[#F3EFE6] hover:border-[#C9A456] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-2 text-xs text-[#A7B1C2]">
              Made to order · Typical lead time: {product.leadTime}
            </p>

            <p className="mt-5 text-sm text-[#C7D0DE] leading-relaxed">
              {product.description}
            </p>

            {/* Finish Selector */}
            <div className="mt-6">
              <p className="text-xs font-medium text-[#A7B1C2] mb-2.5">
                Available Finish: <span className="text-[#F3EFE6]">{activeFinish.label}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.finishes.map((f) => {
                  const selected = f.id === activeFinish.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFinishId(f.id)}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-md border text-xs transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#C9A456] bg-[#111C2E] text-[#F3EFE6]'
                          : 'border-[#C9A456]/20 text-[#A7B1C2] hover:border-[#C9A456]/50'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/25 shrink-0"
                        style={{ backgroundColor: f.swatchHex }}
                      />
                      <span className="whitespace-nowrap">{f.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Specs Table */}
            <dl className="mt-6 pt-5 border-t border-[#C9A456]/12 space-y-2.5 text-xs">
              <div className="flex justify-between gap-4">
                <dt className="text-[#A7B1C2]">Dimensions</dt>
                <dd className="font-mono text-[#F3EFE6] text-right tabular-nums">
                  {product.dimensions}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#A7B1C2]">Materials</dt>
                <dd className="text-[#F3EFE6] text-right max-w-[260px]">
                  {product.materials}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#A7B1C2]">Showroom</dt>
                <dd className="text-[#DFC07D] text-right">{SHOWROOM_INFO.region}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#A7B1C2]">Delivery</dt>
                <dd className="text-[#F3EFE6] text-right">All Pakistan Delivery</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#A7B1C2]">Contact</dt>
                <dd className="font-mono text-[#F3EFE6] text-right tabular-nums">
                  {SHOWROOM_INFO.phoneDisplay}
                </dd>
              </div>
              <div className="pt-2 text-[#A7B1C2] leading-relaxed">{product.craftNote}</div>
            </dl>

            {/* Showroom CTA */}
            <div className="mt-auto pt-6 flex flex-wrap gap-3">
              <a
                href={SHOWROOM_INFO.phoneHref}
                className="flex-1 h-11 px-4 rounded-md bg-[#C9A456] text-[#070D17] text-sm font-semibold hover:bg-[#DFC07D] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>Call {SHOWROOM_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onVisitShowroom();
                }}
                className="h-11 px-4 rounded-md border border-[#C9A456]/35 text-[#F3EFE6] text-sm font-medium hover:border-[#DFC07D] hover:text-[#DFC07D] transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MapPin className="w-4 h-4" />
                <span>{SHOWROOM_INFO.city}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
