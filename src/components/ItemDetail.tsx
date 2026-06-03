import React, { useState } from 'react';
import { GearItem, User } from '../types';
import { ArrowLeft, Calendar, ShieldCheck, Heart, UserCheck, Star, Users, Briefcase } from 'lucide-react';

interface ItemDetailProps {
  item: GearItem;
  onBack: () => void;
  onRent: (item: GearItem, days: number) => void;
  currentUser: User | null;
}

export default function ItemDetail({ item, onBack, onRent, currentUser }: ItemDetailProps) {
  const [days, setDays] = useState(3);
  const [isFavorite, setIsFavorite] = useState(false);
  const [transactionComplete, setTransactionComplete] = useState(false);

  const { title, description, specs, imageUrl, category, dailyPrice, isAvailable, ownerName, ownerRating, ownerAvatar } = item;

  // Calculators
  const leaseCost = dailyPrice * days;
  const platformFee = 5; // Flat escrow and matching node fee
  const totalCost = leaseCost + platformFee;

  const isOwner = currentUser?.username === ownerName;

  const handleRentClick = () => {
    if (!isAvailable || isOwner) return;
    onRent(item, days);
    setTransactionComplete(true);
  };

  return (
    <div className="space-y-5" id="item-detail-container">
      {/* Return Path Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 font-mono text-xs uppercase tracking-wider text-zinc-400 transition-colors hover:text-brand-neon"
          id="detail-back-btn"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>BACK_TO_MARKET_HUB</span>
        </button>
        <span className="font-mono text-[9px] text-[#8E9299]">SECURE_TUNNEL_ACTIVE // ID_{item.id.toUpperCase()}</span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left Column: High quality visual and descriptions (8 Columns) */}
        <div className="lg:col-span-8 space-y-5" id="detail-left-column">
          
          {/* Main Visual box */}
          <div className="relative overflow-hidden rounded-xl border border-cyber-border bg-[#121214] aspect-video w-full">
            <img
              src={imageUrl}
              alt={title}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Float badge for category */}
            <div className="absolute left-4 top-4 rounded-lg bg-[#0b0b0c]/90 border border-cyber-border px-3 py-1 font-mono text-xs uppercase tracking-wider text-brand-neon">
              {category}
            </div>
            {/* Favorite selector */}
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-cyber-border bg-[#0b0b0c]/95 text-zinc-400 hover:border-brand-neon hover:text-brand-neon transition-colors"
              id="detail-favorite-btn"
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-brand-neon text-brand-neon' : ''}`} />
            </button>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0c] via-transparent to-transparent"></div>
          </div>

          {/* Details header and description */}
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-brand-neon tracking-widest uppercase">HARDWARE RESOURCE SPECIFICATION</span>
              <h1 className="font-mono text-xl sm:text-2xl font-extrabold text-white tracking-tight">{title}</h1>
            </div>

            <p className="font-sans text-xs text-zinc-300 leading-relaxed max-w-3xl">
              {description}
            </p>
          </div>

          {/* Specs & Hardware Breakdown */}
          <div className="space-y-3 border-t border-cyber-border pt-5">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">INTEGRATED SPECIFICATIONS</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3" id="detail-specs-grid">
              {specs.map((spec, idx) => (
                <div 
                  key={idx}
                  className="flex items-start space-x-3 rounded-xl border border-cyber-border bg-[#121214] p-3.5 card-shadow"
                >
                  <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 rounded-full bg-brand-neon"></span>
                  <span className="font-mono text-xs text-zinc-300 leading-normal">{spec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Safety Disclaimer */}
          <div className="p-4 rounded-xl border border-cyber-border bg-[#121214]/50 font-mono text-[10px] leading-relaxed text-[#8E9299] flex items-start space-x-3">
            <ShieldCheck className="h-4 w-4 text-brand-neon shrink-0 mt-0.5" />
            <div>
              <span className="block font-bold text-zinc-300 uppercase mb-0.5">TRUSTED LEDGER PROMPT</span>
              Leasable gear matches precise checksum specifications. Verification process automatically monitors checkout and check-in return cycles with built-in asset coverage recursively.
            </div>
          </div>
        </div>

        {/* Right Column: Sticky action card (4 Columns) */}
        <div className="lg:col-span-4 lg:sticky lg:top-20" id="detail-right-column">
          <div className="rounded-xl border border-cyber-border bg-[#121214] p-5 space-y-5 card-shadow">
            
            {/* Header Pricing Status */}
            <div className="flex items-center justify-between border-b border-cyber-border pb-3.5">
              <div className="flex flex-col">
                <span className="font-mono text-[9px] text-[#8E9299] uppercase">DAILY RATE</span>
                <span className="font-mono text-xl font-bold text-white">${dailyPrice} <span className="text-[10px] font-sans font-normal text-zinc-400">/ day</span></span>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-mono text-[9px] text-[#8E9299] uppercase">HOST STATUS</span>
                {isAvailable ? (
                  <span className="inline-flex items-center text-brand-neon text-xs font-mono font-bold uppercase mt-1">
                    <span className="h-1 w-1 bg-brand-neon mr-1 rounded-full animate-pulse inline-block"></span>
                    ONLINE
                  </span>
                ) : (
                  <span className="text-zinc-500 text-xs font-mono font-semibold uppercase mt-1">ALLOCATED</span>
                )}
              </div>
            </div>

            {/* Owner Section */}
            <div className="space-y-3.5">
              <span className="block text-[10px] font-mono uppercase tracking-widest text-[#8E9299]">HARDWARE HOST</span>
              <div className="flex items-center justify-between p-3 rounded-lg border border-cyber-border bg-zinc-950">
                <div className="flex items-center space-x-3">
                  <div className="relative h-8 w-8 overflow-hidden rounded-full border border-cyber-border">
                    <img src={ownerAvatar} alt={ownerName} className="h-full w-full object-cover" referrerpolicy="no-referrer" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white font-mono">@{ownerName}</span>
                    <span className="text-[9px] text-[#8E9299] uppercase flex items-center mt-0.5">
                      <UserCheck className="h-3 w-3 text-brand-neon mr-1" />
                      LENDER
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex items-center text-zinc-300 font-mono text-xs">
                    <Star className="h-3 w-3 text-amber-500 fill-amber-500 mr-1" />
                    <span>{ownerRating}</span>
                  </div>
                  <span className="text-[9px] font-mono text-zinc-600 block mt-0.5">14+ Gigs</span>
                </div>
              </div>
            </div>

            {/* Duration selector card action */}
            {isAvailable && !isOwner && (
              <div className="space-y-3.5">
                <label className="block text-[10px] font-mono uppercase tracking-widest text-[#8E9299]">Lease Duration</label>
                <div className="grid grid-cols-4 gap-2 items-center">
                  <button 
                    onClick={() => setDays(Math.max(1, days - 1))}
                    className="flex h-8 items-center justify-center rounded border border-cyber-border bg-zinc-950 font-semibold text-zinc-300 hover:text-brand-neon hover:border-brand-neon active:scale-95 transition-all outline-none"
                  >
                    -
                  </button>
                  <div className="col-span-2 flex h-8 items-center justify-center rounded border border-cyber-border bg-zinc-900/60 font-mono text-xs text-white">
                    <Calendar className="h-3.5 w-3.5 mr-2 text-zinc-550" />
                    <span>{days} {days === 1 ? 'Day' : 'Days'}</span>
                  </div>
                  <button 
                    onClick={() => setDays(Math.min(30, days + 1))}
                    className="flex h-8 items-center justify-center rounded border border-cyber-border bg-zinc-950 font-semibold text-zinc-300 hover:text-brand-neon hover:border-brand-neon active:scale-95 transition-all outline-none"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Simple Ledger Breakdown */}
            <div className="space-y-1.5 border-t border-cyber-border pt-4 font-mono text-[11px]">
              <div className="flex justify-between text-[#8E9299]">
                <span>Calculation:</span>
                <span>{days} days × ${dailyPrice}</span>
              </div>
              <div className="flex justify-between text-[#8E9299] pb-2 border-b border-cyber-border">
                <span>Subtotal item fee:</span>
                <span className="text-white">${leaseCost}.00</span>
              </div>
              <div className="flex justify-between text-[#8E9299] pt-1">
                <span>Safe matching escrow:</span>
                <span className="text-zinc-400">${platformFee}.00</span>
              </div>
              <div className="flex justify-between pt-2 text-xs font-bold">
                <span className="text-zinc-200 uppercase">TOTAL OUTFLOWS:</span>
                <span className="text-brand-neon filter drop-shadow-[0_0_6px_rgba(57,255,20,0.3)]">${totalCost}.00</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-2">
              {isOwner ? (
                <div className="w-full rounded border border-cyber-border bg-[#0b0b0c] py-3 font-mono text-[10px] text-center text-zinc-500 uppercase">
                  ⭐ Your original listing
                </div>
              ) : !isAvailable ? (
                <div className="w-full rounded border border-cyber-border bg-[#0b0b0c] py-3 font-mono text-[10px] text-center text-zinc-550 uppercase">
                  🔒 Allocated hardware
                </div>
              ) : (
                <button
                  onClick={handleRentClick}
                  className="w-full relative flex items-center justify-center space-x-2 rounded-lg bg-brand-neon py-3 text-xs font-mono font-bold uppercase tracking-wider text-zinc-950 transition-all duration-300 hover:shadow-[0_0_20px_rgba(57,255,20,0.4)] active:scale-98 cursor-pointer"
                  id="detail-rent-submit-btn"
                >
                  <Briefcase className="h-4 w-4" />
                  <span>DECRYPT & LEASE INSTANCE</span>
                </button>
              )}
            </div>

            {/* Safety metrics block */}
            <div className="grid grid-cols-2 gap-2 text-center" id="detail-metrics-panel">
              <div className="rounded p-2 bg-[#0b0b0c] border border-cyber-border">
                <span className="block text-[8px] font-mono text-zinc-650 uppercase tracking-widest">INSURANCE</span>
                <span className="font-mono text-[9px] text-zinc-400 font-bold">NODE-SECURE INC</span>
              </div>
              <div className="rounded p-2 bg-[#0b0b0c] border border-cyber-border">
                <span className="block text-[8px] font-mono text-zinc-655 uppercase tracking-widest">ESCROW SECURE</span>
                <span className="font-mono text-[9px] text-zinc-400 font-bold">2048 BIT LEVEL</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
