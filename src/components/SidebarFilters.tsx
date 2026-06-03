import React from 'react';
import { Category } from '../types';
import { Search, SlidersHorizontal, ToggleLeft, ToggleRight, Radio, Laptop, Gamepad2, Camera, Mic, LayoutGrid } from 'lucide-react';

interface SidebarFiltersProps {
  selectedCategory: Category;
  setSelectedCategory: (category: Category) => void;
  maxPrice: number;
  setMaxPrice: (price: number) => void;
  onlyAvailable: boolean;
  setOnlyAvailable: (avail: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function SidebarFilters({
  selectedCategory,
  setSelectedCategory,
  maxPrice,
  setMaxPrice,
  onlyAvailable,
  setOnlyAvailable,
  searchQuery,
  setSearchQuery,
}: SidebarFiltersProps) {
  
  const categories: { name: Category; icon: React.ReactNode }[] = [
    { name: 'All', icon: <LayoutGrid className="h-4 w-4" /> },
    { name: 'Gaming', icon: <Gamepad2 className="h-4 w-4" /> },
    { name: 'Photography', icon: <Camera className="h-4 w-4" /> },
    { name: 'Audio', icon: <Mic className="h-4 w-4" /> },
    { name: 'Computers', icon: <Laptop className="h-4 w-4" /> },
  ];

  return (
    <aside className="w-full space-y-6 lg:sticky lg:top-20" id="sidebar-filters-container">
      {/* Header section */}
      <div className="flex items-center justify-between border-b border-cyber-border pb-3">
        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="h-4 w-4 text-brand-neon" />
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-white">FILTER_CONTROLLER</h2>
        </div>
        <span className="font-mono text-[9px] text-[#8E9299]">SYS_READY</span>
      </div>

      {/* Query Search */}
      <div className="space-y-2">
        <label className="text-[10px] font-mono uppercase tracking-widest text-[#8E9299]">Search Hardware</label>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-550" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded border border-cyber-border bg-[#121214] py-2 pl-9 pr-4 text-xs text-zinc-100 outline-none font-mono focus:border-brand-neon transition-all placeholder:text-[#8E9299]/60"
            placeholder="Search keywords..."
            id="filter-search-input"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-2">
        <label className="text-[11px] font-mono uppercase tracking-widest text-[#8E9299]">Class Type</label>
        <div className="flex flex-col space-y-1" id="filter-categories-list">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex items-center justify-between rounded px-3 py-1.5 text-xs font-mono transition-all duration-150 ${
                  isSelected
                    ? 'bg-zinc-900 border-l-2 border-brand-neon text-brand-neon font-semibold'
                    : 'text-zinc-400 hover:bg-[#121214] hover:text-zinc-200'
                }`}
                id={`filter-cat-${cat.name}`}
              >
                <div className="flex items-center space-x-2.5">
                  <span className={isSelected ? 'text-brand-neon' : 'text-zinc-500'}>
                    {cat.icon}
                  </span>
                  <span>{cat.name.toUpperCase()}</span>
                </div>
                {isSelected && (
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-neon inline-block animate-pulse"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[11px] font-mono uppercase text-[#8E9299]">
          <span>DAILY RATE CAP</span>
          <span className="text-brand-neon font-bold">${maxPrice}/DAY</span>
        </div>
        <div className="relative px-1">
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full h-1 bg-[#2A2A2E] rounded-full appearance-none cursor-pointer accent-brand-neon focus:outline-none"
            id="filter-price-slider"
          />
        </div>
        <div className="flex justify-between font-mono text-[9px] text-[#8E9299]">
          <span>$10</span>
          <span>$50</span>
          <span>$100</span>
        </div>
      </div>

      {/* Availability Toggle */}
      <div className="flex items-center justify-between border-t border-cyber-border pt-4" id="filter-availability-section">
        <div className="flex flex-col">
          <span className="text-[11px] font-mono uppercase text-zinc-300">ONLY AVAILABLE</span>
          <span className="text-[10px] font-mono text-zinc-500">Hide items currently rented</span>
        </div>
        <button
          onClick={() => setOnlyAvailable(!onlyAvailable)}
          className="text-zinc-400 hover:text-brand-neon transition-colors"
          id="filter-availability-toggle"
        >
          {onlyAvailable ? (
            <ToggleRight className="h-6 w-6 text-brand-neon filter drop-shadow-[0_0_4px_rgba(57,255,20,0.5)]" />
          ) : (
            <ToggleLeft className="h-6 w-6 text-zinc-700" />
          )}
        </button>
      </div>

      {/* Stats micro widget */}
      <div className="rounded border border-cyber-border bg-[#121214] p-3.5 font-mono text-[10px] leading-relaxed text-[#8E9299]">
        <div className="flex items-center space-x-1.5 mb-1 text-zinc-300 font-bold uppercase text-[10px]">
          <Radio className="h-3 w-3 text-brand-neon animate-pulse" />
          <span>ESCROW PROTOCOL</span>
        </div>
        All transactions use safe escrow models. Recurrent liability coverage up to $1,500 activated live per item.
      </div>
    </aside>
  );
}
