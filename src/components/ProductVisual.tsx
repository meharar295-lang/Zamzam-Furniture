import { useState } from 'react';
import type { ElevationKind } from '../types';

interface ProductVisualProps {
  name: string;
  imageUrl?: string;
  elevationKind?: ElevationKind;
  sku?: string;
  className?: string;
}

function ElevationArtwork({ kind, sku }: { kind: ElevationKind; sku?: string }) {
  return (
    <div className="w-full h-full bg-[#0C1626] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-4 border border-[#C9A456]/15 rounded-sm pointer-events-none"
      />
      <svg
        viewBox="0 0 400 280"
        className="w-full h-full max-w-[320px] max-h-[220px]"
        role="img"
        aria-label={`Architectural elevation drawing of ${kind}`}
      >
        <line
          x1="48"
          y1="226"
          x2="352"
          y2="226"
          stroke="#C9A456"
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity="0.45"
        />

        {kind === 'coffee-table' && (
          <g>
            <polygon
              points="70,132 330,132 346,148 54,148"
              fill="#172840"
              stroke="#C9A456"
              strokeWidth="2"
            />
            <polygon
              points="96,148 156,148 140,226 112,226"
              fill="#0E1A2D"
              stroke="#C9A456"
              strokeWidth="1.8"
            />
            <polygon
              points="244,148 304,148 288,226 260,226"
              fill="#0E1A2D"
              stroke="#C9A456"
              strokeWidth="1.8"
            />
            <line x1="70" y1="156" x2="330" y2="156" stroke="#DFC07D" strokeWidth="1" opacity="0.5" />
          </g>
        )}

        {kind === 'floor-lamp' && (
          <g>
            <rect
              x="166"
              y="46"
              width="68"
              height="54"
              rx="3"
              fill="#F3EFE6"
              fillOpacity="0.14"
              stroke="#DFC07D"
              strokeWidth="1.8"
            />
            <line x1="184" y1="46" x2="184" y2="100" stroke="#DFC07D" strokeWidth="0.9" opacity="0.5" />
            <line x1="200" y1="46" x2="200" y2="100" stroke="#DFC07D" strokeWidth="0.9" opacity="0.5" />
            <line x1="216" y1="46" x2="216" y2="100" stroke="#DFC07D" strokeWidth="0.9" opacity="0.5" />
            <line x1="200" y1="100" x2="200" y2="196" stroke="#C9A456" strokeWidth="3.5" />
            <rect
              x="176"
              y="196"
              width="48"
              height="30"
              rx="2"
              fill="#172840"
              stroke="#C9A456"
              strokeWidth="1.8"
            />
          </g>
        )}

        {kind === 'console-desk' && (
          <g>
            <rect
              x="72"
              y="110"
              width="256"
              height="42"
              rx="2"
              fill="#172840"
              stroke="#C9A456"
              strokeWidth="2"
            />
            <line x1="158" y1="110" x2="158" y2="152" stroke="#C9A456" strokeWidth="1.4" />
            <line x1="242" y1="110" x2="242" y2="152" stroke="#C9A456" strokeWidth="1.4" />
            <line x1="104" y1="131" x2="126" y2="131" stroke="#DFC07D" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="189" y1="131" x2="211" y2="131" stroke="#DFC07D" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="274" y1="131" x2="296" y2="131" stroke="#DFC07D" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="88" y1="152" x2="80" y2="226" stroke="#C9A456" strokeWidth="4" />
            <line x1="312" y1="152" x2="320" y2="226" stroke="#C9A456" strokeWidth="4" />
            <line x1="84" y1="196" x2="316" y2="196" stroke="#C9A456" strokeWidth="1.6" />
          </g>
        )}

        {kind === 'arch-mirror' && (
          <g>
            <path
              d="M150 226 V112 A50 50 0 0 1 250 112 V226 Z"
              fill="#172840"
              stroke="#C9A456"
              strokeWidth="3"
            />
            <path
              d="M158 220 V113 A42 42 0 0 1 242 113 V220 Z"
              fill="none"
              stroke="#DFC07D"
              strokeWidth="0.9"
              opacity="0.55"
            />
            <line x1="176" y1="174" x2="218" y2="104" stroke="#F3EFE6" strokeWidth="1" opacity="0.22" />
            <line x1="190" y1="186" x2="228" y2="122" stroke="#F3EFE6" strokeWidth="0.8" opacity="0.16" />
          </g>
        )}

        {sku && (
          <text
            x="200"
            y="254"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            letterSpacing="3"
            fill="#A7B1C2"
          >
            {sku} · ELEVATION
          </text>
        )}
      </svg>
    </div>
  );
}

export function ProductVisual({
  name,
  imageUrl,
  elevationKind,
  sku,
  className = '',
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0C1626] ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (elevationKind) {
    return (
      <div className={`relative overflow-hidden bg-[#0C1626] ${className}`}>
        <ElevationArtwork kind={elevationKind} sku={sku} />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#0F1B2E] to-[#070D17] flex items-center justify-center p-6 ${className}`}
    >
      <div className="text-center">
        <p className="font-display text-2xl text-[#DFC07D]">{name}</p>
        {sku && (
          <p className="mt-1 font-mono text-xs text-[#A7B1C2] tracking-widest">{sku}</p>
        )}
      </div>
    </div>
  );
}
