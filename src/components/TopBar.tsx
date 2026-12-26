import { MapPin, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND_CREST } from '../data/catalog';

interface TopBarProps {
  onScrollToSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'collection', label: 'Collection' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'craftsmanship', label: 'Craftsmanship' },
];

export function TopBar({ onScrollToSection }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleJump = (id: string) => {
    onScrollToSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070D17]/95 backdrop-blur-md border-b border-[#C9A456]/15">
      <div className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => handleJump('hero')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A456]/60 rounded"
        >
          <img
            src={BRAND_CREST}
            alt="Zamzam Furniture crest"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-sm object-cover object-top"
          />
          <span className="font-display text-2xl font-semibold tracking-wide text-[#F3EFE6] whitespace-nowrap shrink-0">
            Zamzam Furniture
          </span>
        </button>

        {/* Zone 2: Clean single-line section links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJump(item.id)}
              className="relative py-1 text-[#A7B1C2] hover:text-[#F3EFE6] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A456]/60 rounded"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleJump('showroom')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#C9A456] text-[#070D17] text-sm font-semibold hover:bg-[#DFC07D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3EFE6]/70"
          >
            <MapPin className="w-4 h-4 shrink-0" />
            <span>Visit Kasur</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#C9A456]/25 text-[#F3EFE6] hover:bg-[#111C2E] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down nav */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#C9A456]/15 bg-[#0B1422] px-6 py-4 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJump(item.id)}
              className="text-left py-3 px-3 rounded-md text-sm font-medium text-[#A7B1C2] hover:bg-[#111C2E]/60 hover:text-[#F3EFE6] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
