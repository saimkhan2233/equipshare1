import React from 'react';
import { GearItem } from '../types';
import { Shield, Sparkles, User, Star } from 'lucide-react';

interface MarketplaceGridProps {
  items: GearItem[];
  onItemClick: (item: GearItem) => void;
}

export default function MarketplaceGrid({ items, onItemClick }: MarketplaceGridProps) {
  if (items.length === 0) {
    return (
      <div 
        className="flex flex-col items-center justify-center rounded-lg border border-zinc-900 bg-zinc-950/40 p-16 text-center"
        id="marketplace-empty-state"
      >
        <div className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/65">
          <Shield className="h-6 w-6 text-zinc-550 animate-pulse" />
        </div>
        <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">SYSTEM_DIAGNOSTICS_READOUT</span>
        <h3 className="mt-2 font-display text-lg font-bold text-white uppercase">No hardware nodes match filters</h3>
        <p className="mx-auto mt-1 max-w-md font-sans text-xs text-zinc-400">
          Try adjusting your price range caps, toggle open the rented items, or input alternative class keyword parameters.
        </p>
      </div>
    );
  }

  return (
    <div 
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3" 
      id="marketplace-grid"
    >
      {items.map((item) => {
        const { id, title, category, dailyPrice, imageUrl, isAvailable, ownerName, ownerRating } = item;
        return (
          <div
            key={id}
            onClick={() => onItemClick(item)}
            className={`group relative card-shadow cursor-pointer overflow-hidden rounded-xl border border-cyber-border bg-[#121214] transition-all duration-300 ${
              isAvailable ? 'border-l-4 border-l-brand-neon' : ''
            }`}
            id={`gear-card-${id}`}
          >
            {/* Float badge for price */}
            <div className="absolute left-3 top-3 z-10 rounded bg-[#0b0b0c]/90 border border-cyber-border px-2.5 py-1 font-mono text-xs font-bold text-brand-neon shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
              ${dailyPrice}<span className="text-[10px] text-zinc-400 font-normal">/day</span>
            </div>

            {/* Float badge for category */}
            <div className="absolute right-3 top-3 z-10 rounded bg-[#0b0b0c]/90 border border-cyber-border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-zinc-400">
              {category}
            </div>

            {/* Image Box */}
            <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
              <img
                src={imageUrl}
                alt={title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent"></div>
            </div>

            {/* Card Content info */}
            <div className="p-4 space-y-3.5">
              <div className="space-y-1">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#8E9299]">NODE_{id.toUpperCase()}</span>
                <h3 className="font-mono text-sm font-bold text-white group-hover:text-brand-neon transition-colors truncate">
                  {title}
                </h3>
              </div>

              {/* Status Section */}
              <div className="flex items-center justify-between border-t border-cyber-border pt-3 text-xs">
                {/* Renter detail */}
                <div className="flex items-center space-x-1.5 font-mono text-[10px] text-zinc-400">
                  <User className="h-3 w-3 text-zinc-500" />
                  <span className="truncate max-w-[80px]">{ownerName}</span>
                  <span className="text-zinc-700">•</span>
                  <div className="flex items-center text-zinc-300">
                    <Star className="h-2.5 w-2.5 text-amber-400 fill-amber-400 mr-0.5" />
                    <span>{ownerRating}</span>
                  </div>
                </div>

                {/* Available Badge */}
                {isAvailable ? (
                  <span className="inline-flex items-center space-x-1 rounded bg-brand-neon/15 border border-brand-neon/40 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-brand-neon filter drop-shadow-[0_0_2px_rgba(57,255,20,0.1)]">
                    <span className="h-1 w-1 bg-brand-neon rounded-full animate-pulse"></span>
                    <span>AVAILABLE</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded bg-zinc-900 border border-cyber-border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-550">
                    RENTED
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
