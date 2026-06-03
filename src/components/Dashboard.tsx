import React, { useState } from 'react';
import { User, GearItem, Rental, Category } from '../types';
import { PlusCircle, Wallet, Sparkles, TrendingUp, MonitorCheck, RotateCcw, Image, AlertCircle, ShoppingBag, FolderGit } from 'lucide-react';

interface DashboardProps {
  currentUser: User | null;
  rentals: Rental[];
  allGearItems: GearItem[];
  onAddListing: (newItem: Omit<GearItem, 'id' | 'ownerName' | 'ownerRating' | 'ownerAvatar'>) => void;
  onReturnRental: (rentalId: string, itemId: string) => void;
  onToggleListingAvailability: (itemId: string) => void;
}

export default function Dashboard({
  currentUser,
  rentals,
  allGearItems,
  onAddListing,
  onReturnRental,
  onToggleListingAvailability
}: DashboardProps) {
  
  // Local form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Exclude<Category, 'All'>>('Gaming');
  const [dailyPrice, setDailyPrice] = useState(15);
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [specsInput, setSpecsInput] = useState('');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  // Preset Image Options to help user fill form instantly
  const presetImages = [
    { name: 'Mouse', url: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=400', cat: 'Gaming' },
    { name: 'Keypad', url: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=400', cat: 'Gaming' },
    { name: 'Headphones', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400', cat: 'Audio' },
    { name: 'SBC Board', url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400', cat: 'Computers' }
  ];

  // Derive Renter metrics:
  const activeRentals = rentals.filter(r => r.status === 'active');
  const spentAggregator = rentals.reduce((accum, curr) => accum + curr.totalCost, 0);

  // Derive Lender metrics (all gear listed by this current user):
  const userListings = allGearItems.filter(item => item.ownerName === currentUser?.username);
  
  // Calculate simulated earnings. Rented items of this owner accumulate imaginary earnings
  const rentedOutCount = userListings.filter(item => !item.isAvailable).length;
  const simulatedEarnings = userListings.reduce((accum, curr) => {
    // Generate a fun simulated earning metrics
    return accum + (curr.isAvailable ? 45 : 180);
  }, 0);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess(false);

    if (!title || !description || !dailyPrice) {
      setFormError('SUBMIT_ERROR: Gear title, daily fee and descriptions are required.');
      return;
    }

    if (dailyPrice <= 0) {
      setFormError('SUBMIT_ERROR: dailyPrice parameter must be larger than zero.');
      return;
    }

    // Default image if empty
    const finalImageUrl = imageUrl.trim() || 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600';

    // Parse specs
    const specsArray = specsInput
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const fallbackSpecs = [
      'Original factory package components',
      'Universal voltage power support adapter',
      'P2P Verified performance grade structure'
    ];

    onAddListing({
      title,
      category,
      dailyPrice: Number(dailyPrice),
      description,
      imageUrl: finalImageUrl,
      specs: specsArray.length > 0 ? specsArray : fallbackSpecs,
      isAvailable: true
    });

    // Clear Form fields
    setTitle('');
    setDescription('');
    setImageUrl('');
    setSpecsInput('');
    setFormSuccess(true);
    
    setTimeout(() => {
      setFormSuccess(false);
    }, 3000);
  };

  return (
    <div className="space-y-6" id="dashboard-container">
      
      {/* Dashboard Headline metrics widgets */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3" id="dashboard-mains-stats">
        {/* Wallet balance */}
        <div className="flex items-center space-x-4 rounded-xl border border-cyber-border bg-[#121214] p-4 card-shadow">
          <div className="flex h-10 w-10 items-center justify-center rounded-md border border-brand-neon/20 bg-brand-neon/10">
            <Wallet className="h-5 w-5 text-brand-neon" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-[9px] text-[#8E9299] uppercase tracking-widest">ESCROW_CREDIT</span>
            <span className="text-base font-bold text-white tracking-tight">${currentUser?.balance?.toFixed(2) || '0.00'}</span>
          </div>
        </div>

        {/* Total Spent */}
        <div className="flex items-center space-x-4 rounded-xl border border-cyber-border bg-[#121214] p-4 card-shadow">
          <div className="flex h-10 w-10 items-center justify-center rounded-md border border-cyber-border bg-zinc-900">
            <ShoppingBag className="h-4.5 w-4.5 text-zinc-400" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-[9px] text-[#8E9299] uppercase tracking-widest">OUTBOUND_BORROW</span>
            <span className="text-base font-bold text-white tracking-tight">${spentAggregator}.00</span>
          </div>
        </div>

        {/* Total Listed Earnings */}
        <div className="flex items-center space-x-4 rounded-xl border border-cyber-border bg-[#121214] p-4 card-shadow">
          <div className="flex h-10 w-10 items-center justify-center rounded-md border border-brand-neon/20 bg-brand-neon/10">
            <TrendingUp className="h-4.5 w-4.5 text-brand-neon" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-[9px] text-[#8E9299] uppercase tracking-widest">POOL_YIELD_EARNT</span>
            <span className="text-base font-bold text-zinc-200 tracking-tight">${simulatedEarnings}.00</span>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start" id="dashboard-grid">
        
        {/* COLUMN 1: Renter Stats (4 Columns) */}
        <div className="lg:col-span-4 space-y-4" id="renter-stats-column">
          <div className="border-b border-cyber-border pb-2.5">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">Active Leases</h3>
            <p className="font-mono text-[9px] text-[#8E9299]">Hardware items linked to your terminal</p>
          </div>

          <div className="space-y-3" id="active-rentals-deck">
            {activeRentals.length === 0 ? (
              <div className="rounded-xl border border-dashed border-cyber-border bg-[#121214]/40 p-6 text-center text-zinc-550">
                <FolderGit className="h-6 w-6 text-zinc-650 mx-auto mb-2" />
                <span className="block font-mono text-[10px] uppercase text-zinc-350">No active hardware leases</span>
                <p className="font-sans text-[10px] text-zinc-500 mt-1">Navigate to Discover and bind active gear items.</p>
              </div>
            ) : (
              activeRentals.map((rental) => (
                <div 
                  key={rental.id}
                  className="rounded-xl border border-cyber-border bg-[#121214] p-4 space-y-3.5 card-shadow"
                  id={`rental-${rental.id}`}
                >
                  <div className="flex items-center space-x-3">
                    <img 
                      src={rental.itemImageUrl} 
                      alt={rental.itemTitle} 
                      className="h-10 w-10 object-cover rounded border border-cyber-border"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="block font-mono text-[9px] text-brand-neon uppercase tracking-widest">LEASED</span>
                      <h4 className="font-mono text-xs font-bold text-white truncate">{rental.itemTitle}</h4>
                    </div>
                  </div>

                  {/* Operational diagnostics countdown */}
                  <div className="space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between text-zinc-500 text-[9px]">
                      <span>LEASE COUNTDOWN:</span>
                      <span className="text-brand-neon font-bold">{rental.daysRemaining} HOURS</span>
                    </div>
                    {/* Simulated visual progress meter bar */}
                    <div className="w-full h-1 bg-zinc-950 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-brand-neon rounded-full" 
                        style={{ width: `${(rental.daysRemaining / 72) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-[#8E9299] pt-0.5">
                      <span>Rate: ${rental.dailyPrice}/day</span>
                      <span className="text-white font-semibold">Cost: ${rental.totalCost}.00</span>
                    </div>
                  </div>

                  {/* Quick return logic simulation */}
                  <button
                    onClick={() => onReturnRental(rental.id, rental.itemId)}
                    className="w-full flex items-center justify-center space-x-1.5 rounded-lg border border-cyber-border bg-zinc-950 px-3 py-1.5 text-[10px] font-mono uppercase text-zinc-300 hover:border-brand-neon/40 hover:text-brand-neon hover:bg-[#121214] transition-all cursor-pointer"
                    id={`return-btn-${rental.id}`}
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Terminate lease & Return</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* COLUMN 2: Lender Stats (4 Columns) */}
        <div className="lg:col-span-4 space-y-4" id="lender-stats-column">
          <div className="border-b border-cyber-border pb-2.5">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">Your Pool Assets</h3>
            <p className="font-mono text-[9px] text-[#8E9299]">Live diagnostics of your hardware pool</p>
          </div>

          <div className="space-y-3" id="listed-rentals-deck">
            {userListings.length === 0 ? (
              <div className="rounded-xl border border-dashed border-cyber-border bg-[#121214]/40 p-6 text-center text-zinc-550">
                <MonitorCheck className="h-6 w-6 text-zinc-650 mx-auto mb-2" />
                <span className="block font-mono text-[10px] uppercase text-zinc-350">No listed device hosts</span>
                <p className="font-sans text-[10px] text-zinc-500 mt-1">Use the input panel to register equipment pools.</p>
              </div>
            ) : (
              userListings.map((item) => (
                <div 
                  key={item.id}
                  className="rounded-xl border border-cyber-border bg-[#121214] p-4 space-y-3.5 card-shadow"
                  id={`listing-${item.id}`}
                >
                  <div className="flex items-center space-x-3">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="h-9 w-9 object-cover rounded border border-cyber-border"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[8px] uppercase tracking-wider text-[#8E9299]">{item.category}</span>
                        <span className="font-mono text-xs text-brand-neon font-bold">${item.dailyPrice}/d</span>
                      </div>
                      <h4 className="font-mono text-xs font-bold text-white truncate">{item.title}</h4>
                    </div>
                  </div>

                  {/* Operation Toggles */}
                  <div className="flex items-center justify-between border-t border-cyber-border pt-3 text-xs font-mono">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase text-[#8E9299]">STATUS:</span>
                      {item.isAvailable ? (
                        <span className="text-brand-neon font-bold text-[9px] uppercase mt-0.5">● BROADCASTING</span>
                      ) : (
                        <span className="text-amber-500 font-bold text-[9px] uppercase mt-0.5">■ LEASE_ENGAGED</span>
                      )}
                    </div>
                    {/* Simulator switch to toggle availability online/offline */}
                    <button
                      onClick={() => onToggleListingAvailability(item.id)}
                      className="rounded border border-cyber-border bg-zinc-950 px-2 py-0.5 text-[9px] text-[#8E9299] hover:text-brand-neon hover:border-brand-neon transition-all"
                      id={`toggle-avail-${item.id}`}
                    >
                      {item.isAvailable ? 'Go offline' : 'Go online'}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* COLUMN 3: Add New Item Form (4 Columns) */}
        <div className="lg:col-span-4 space-y-4" id="listings-form-column">
          <div className="border-b border-cyber-border pb-2.5">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">HARDWIRE NODE REGISTER</h3>
            <p className="font-mono text-[9px] text-[#8E9299]">Inject hardware instances into the pool library</p>
          </div>

          <form onSubmit={handleFormSubmit} className="rounded-xl border border-cyber-border bg-[#121214] p-4.5 space-y-3.5 card-shadow" id="listing-new-form">
            {formError && (
              <div className="flex items-start space-x-2 rounded border border-red-900/40 bg-red-950/10 p-2.5 text-xs text-red-400 font-mono">
                <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            {formSuccess && (
              <div className="flex items-start space-x-2 rounded border border-brand-neon/30 bg-brand-neon/5 p-2.5 text-xs text-brand-neon font-mono">
                <MonitorCheck className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>HARDWARE INSTANCE REGISTERED ONLINE.</span>
              </div>
            )}

            {/* Title */}
            <div className="space-y-1">
              <label className="block text-[9px] font-mono uppercase tracking-widest text-[#8E9299]">Device Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded border border-cyber-border bg-zinc-950 py-1.5 px-3 text-xs text-zinc-150 outline-none font-sans focus:border-brand-neon transition-all"
                placeholder="Razer DeathAdder Mouse"
                id="form-title-input"
              />
            </div>

            {/* Category and Price row */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-[9px] font-mono uppercase tracking-widest text-[#8E9299]">Category Class</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Exclude<Category, 'All'>)}
                  className="w-full rounded border border-cyber-border bg-zinc-950 py-1.5 px-2 text-xs text-zinc-300 outline-none font-mono focus:border-brand-neon transition-all"
                  id="form-category-select"
                >
                  <option value="Gaming">Gaming</option>
                  <option value="Photography">Photography</option>
                  <option value="Audio">Audio</option>
                  <option value="Computers">Computers</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-[9px] font-mono uppercase tracking-widest text-[#8E9299]">Daily Price ($)</label>
                <input
                  type="number"
                  value={dailyPrice}
                  onChange={(e) => setDailyPrice(Number(e.target.value))}
                  className="w-full rounded border border-cyber-border bg-zinc-950 py-1.5 px-2.5 text-xs text-zinc-200 outline-none font-mono focus:border-brand-neon transition-all"
                  placeholder="15"
                  id="form-price-input"
                />
              </div>
            </div>

            {/* Optional Image URL and presets */}
            <div className="space-y-1.5">
              <label className="block text-[9px] font-mono uppercase tracking-widest text-[#8E9299]">Image Asset URL (Click Presets)</label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full rounded border border-cyber-border bg-zinc-950 py-1.5 px-3 text-[11px] text-zinc-300 outline-none font-sans focus:border-brand-neon transition-all placeholder:text-zinc-700"
                placeholder="https://images.unsplash.com/photo..."
                id="form-image-input"
              />
              
              {/* Presets Grid */}
              <div className="grid grid-cols-4 gap-1 pt-0.5">
                {presetImages.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                       setImageUrl(p.url);
                       setCategory(p.cat as Exclude<Category, 'All'>);
                    }}
                    className={`rounded border border-cyber-border bg-zinc-950 py-1 font-mono text-[8px] uppercase hover:border-brand-neon hover:text-brand-neon hover:bg-[#121214] transition-all truncate px-0.5 ${imageUrl === p.url ? 'border-brand-neon text-brand-neon bg-brand-neon/10 font-bold' : 'text-zinc-450'}`}
                    title={p.name}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Specifications */}
            <div className="space-y-1">
              <div className="flex justify-between">
                <label className="block text-[9px] font-mono uppercase tracking-widest text-[#8E9299]">Specifications</label>
                <span className="text-[8px] font-mono text-zinc-650">NEWLINE_SPLIT</span>
              </div>
              <textarea
                value={specsInput}
                onChange={(e) => setSpecsInput(e.target.value)}
                rows={1}
                className="w-full rounded border border-cyber-border bg-zinc-950 py-1.5 px-3 text-xs text-zinc-200 outline-none font-mono focus:border-brand-neon transition-all placeholder:text-zinc-700"
                placeholder="2.4Ghz super speed sensor&#10;Up to 80 hrs operations"
                id="form-specs-input"
              />
            </div>

            {/* Description Body */}
            <div className="space-y-1">
              <label className="block text-[9px] font-mono uppercase tracking-widest text-[#8E9299]">Operator Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full rounded border border-cyber-border bg-zinc-950 py-1.5 px-3 text-xs text-zinc-200 outline-none font-sans focus:border-brand-neon transition-all placeholder:text-zinc-700"
                placeholder="Pristine condition, used for coding sessions only..."
                id="form-description-input"
              />
            </div>

            {/* Action submit button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-1.5 rounded-lg bg-brand-neon py-2 text-xs font-mono font-bold uppercase tracking-widest text-zinc-950 hover:shadow-[0_0_12px_rgba(57,255,20,0.3)] transition-all cursor-pointer"
              id="form-submit-btn"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>Broadcast Node Listing</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
