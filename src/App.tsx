import { useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ProductDetailModal } from './components/ProductDetailModal';
import { StorefrontHome } from './components/StorefrontHome';
import { TopBar } from './components/TopBar';
import { BRAND_CREST, SHOWROOM_INFO } from './data/catalog';
import type { Product } from './types';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#070D17] text-[#F3EFE6]">
        <TopBar onScrollToSection={handleScrollToSection} />

        <main className="flex-1 w-full">
          <StorefrontHome
            onSelectProduct={setSelectedProduct}
            onScrollToSection={handleScrollToSection}
          />
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-[#C9A456]/15 bg-[#070D17]">
          <div className="max-w-[1280px] mx-auto px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_CREST}
                alt="Zamzam Furniture crest"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-sm object-cover object-top"
              />
              <div>
                <p className="font-display text-xl font-semibold text-[#F3EFE6]">
                  Zamzam Furniture
                </p>
                <p className="text-xs text-[#A7B1C2]">
                  {SHOWROOM_INFO.shortRegion} · Est. 1998
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#A7B1C2]">
              <button
                type="button"
                onClick={() => handleScrollToSection('hero')}
                className="hover:text-[#F3EFE6] transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleScrollToSection('collection')}
                className="hover:text-[#F3EFE6] transition-colors cursor-pointer"
              >
                Collection
              </button>
              <button
                type="button"
                onClick={() => handleScrollToSection('gallery')}
                className="hover:text-[#F3EFE6] transition-colors cursor-pointer"
              >
                Gallery
              </button>
              <button
                type="button"
                onClick={() => handleScrollToSection('showroom')}
                className="hover:text-[#F3EFE6] transition-colors cursor-pointer"
              >
                Kasur Showroom
              </button>
              <a
                href={SHOWROOM_INFO.phoneHref}
                className="font-mono text-[#DFC07D] hover:text-[#F3EFE6] transition-colors tabular-nums"
              >
                {SHOWROOM_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true">·</span>
              <span>© {new Date().getFullYear()} Zamzam Furniture</span>
            </div>
          </div>
        </footer>

        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onVisitShowroom={() => handleScrollToSection('showroom')}
        />
      </div>
    </ErrorBoundary>
  );
}
