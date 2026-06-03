import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LoginSignup from './components/LoginSignup';
import SidebarFilters from './components/SidebarFilters';
import MarketplaceGrid from './components/MarketplaceGrid';
import ItemDetail from './components/ItemDetail';
import Dashboard from './components/Dashboard';

import { GearItem, User, Rental, Category } from './types';
import { INITIAL_GEAR_ITEMS } from './data';
import { Sparkles, Terminal, ShieldAlert } from 'lucide-react';

export default function App() {
  // Navigation & routing
  const [activeTab, setActiveTab] = useState<'discover' | 'dashboard' | 'auth'>('discover');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [selectedItem, setSelectedItem] = useState<GearItem | null>(null);

  // Core global state mirroring our mock database
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [gearItems, setGearItems] = useState<GearItem[]>([]);
  const [rentals, setRentals] = useState<Rental[]>([]);

  // Filter state for Discover Hub
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [maxPrice, setMaxPrice] = useState<number>(85);
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 1. Initial State Hydrator
  useEffect(() => {
    // Gear listings
    const savedGear = localStorage.getItem('equipshare_gear');
    if (savedGear) {
      setGearItems(JSON.parse(savedGear));
    } else {
      setGearItems(INITIAL_GEAR_ITEMS);
      localStorage.setItem('equipshare_gear', JSON.stringify(INITIAL_GEAR_ITEMS));
    }

    // Active rentals
    const savedRentals = localStorage.getItem('equipshare_rentals');
    if (savedRentals) {
      setRentals(JSON.parse(savedRentals));
    }

    // Active session
    const savedUser = localStorage.getItem('equipshare_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setCurrentUser(parsedUser);
    }
    setActiveTab('discover');
  }, []);

  // 2. Session handlers
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('equipshare_user', JSON.stringify(user));
    setActiveTab('discover');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedItem(null);
    localStorage.removeItem('equipshare_user');
    setActiveTab('discover');
  };

  // 3. Gear List mutations (as simulation engine)
  const handleAddListing = (newItem: Omit<GearItem, 'id' | 'ownerName' | 'ownerRating' | 'ownerAvatar'>) => {
    if (!currentUser) return;

    const formattedItem: GearItem = {
      ...newItem,
      id: `gear-${Date.now()}`,
      ownerName: currentUser.username,
      ownerRating: 4.8,
      ownerAvatar: currentUser.avatar
    };

    const updatedList = [formattedItem, ...gearItems];
    setGearItems(updatedList);
    localStorage.setItem('equipshare_gear', JSON.stringify(updatedList));
  };

  const handleToggleListingAvailability = (itemId: string) => {
    const updatedList = gearItems.map((item) => {
      if (item.id === itemId) {
        return { ...item, isAvailable: !item.isAvailable };
      }
      return item;
    });

    setGearItems(updatedList);
    localStorage.setItem('equipshare_gear', JSON.stringify(updatedList));

    // If active selected item is being updated, mirror details state
    if (selectedItem && selectedItem.id === itemId) {
      setSelectedItem(prev => prev ? { ...prev, isAvailable: !prev.isAvailable } : null);
    }
  };

  // 4. Rent transaction logic
  const handleRentItem = (item: GearItem, days: number) => {
    if (!currentUser) {
      alert("AUTHORIZATION REQUIRED: Please sign in or create an account to lease this hardware node.");
      setAuthMode('login');
      setActiveTab('auth');
      return;
    }

    const leaseCost = item.dailyPrice * days;
    const totalCost = leaseCost + 5; // Flat processing fee

    // Check balance bounds
    const currentBalance = currentUser.balance || 0;
    if (currentBalance < totalCost) {
      alert(`SECURITY LOCK: Insufficient terminal currency. Minimum required is $${totalCost.toFixed(2)}`);
      return;
    }

    // Deduct user wallet balance
    const updatedUser: User = {
      ...currentUser,
      balance: currentBalance - totalCost
    };
    setCurrentUser(updatedUser);
    localStorage.setItem('equipshare_user', JSON.stringify(updatedUser));

    // Create a Rental record
    const newRental: Rental = {
      id: `rental-${Date.now()}`,
      itemId: item.id,
      itemTitle: item.title,
      itemImageUrl: item.imageUrl,
      dailyPrice: item.dailyPrice,
      startDate: new Date().toLocaleDateString(),
      totalDays: days,
      totalCost,
      status: 'active',
      daysRemaining: days * 24 // hours countdown
    };

    const updatedRentals = [newRental, ...rentals];
    setRentals(updatedRentals);
    localStorage.setItem('equipshare_rentals', JSON.stringify(updatedRentals));

    // Lock item availability out in global marketplace listings
    const updatedGearList = gearItems.map((g) => {
      if (g.id === item.id) {
        return { ...g, isAvailable: false };
      }
      return g;
    });
    setGearItems(updatedGearList);
    localStorage.setItem('equipshare_gear', JSON.stringify(updatedGearList));

    // Auto update state on current selected detailed item
    setSelectedItem(prev => prev ? { ...prev, isAvailable: false } : null);
    
    // Redirect cleanly to dashboard to overview rental countdown
    setActiveTab('dashboard');
  };

  // 5. Termination / return lease logic
  const handleReturnRental = (rentalId: string, itemId: string) => {
    // Set status of rental to completed
    const updatedRentals = rentals.map((r) => {
      if (r.id === rentalId) {
        return { ...r, status: 'completed' as const, daysRemaining: 0 };
      }
      return r;
    }).filter(r => r.id !== rentalId); // Splicing active list immediately for crisp responsiveness

    setRentals(updatedRentals);
    localStorage.setItem('equipshare_rentals', JSON.stringify(updatedRentals));

    // Re-enable item availability broadcast in global listings
    const updatedGear = gearItems.map((g) => {
      if (g.id === itemId) {
        return { ...g, isAvailable: true };
      }
      return g;
    });
    setGearItems(updatedGear);
    localStorage.setItem('equipshare_gear', JSON.stringify(updatedGear));

    // Update selected details if viewing
    if (selectedItem && selectedItem.id === itemId) {
      setSelectedItem(prev => prev ? { ...prev, isAvailable: true } : null);
    }
  };

  // 6. Grid Filters derivation
  const filteredGearItems = gearItems.filter((item) => {
    // Category check
    if (selectedCategory !== 'All' && item.category !== selectedCategory) {
      return false;
    }
    // Price match cap
    if (item.dailyPrice > maxPrice) {
      return false;
    }
    // Availability toggle
    if (onlyAvailable && !item.isAvailable) {
      return false;
    }
    // Keyword Search query match
    if (searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(query);
      const matchDesc = item.description.toLowerCase().includes(query);
      const matchCategory = item.category.toLowerCase().includes(query);
      if (!matchTitle && !matchDesc && !matchCategory) {
        return false;
      }
    }
    return true;
  });

  // Nav dispatcher wrapper safely resetting detail states on tab clicks
  const handleNavClick = (tab: 'discover' | 'dashboard' | 'auth') => {
    setSelectedItem(null); // Clear active detail sheet when moving between tabs
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-zinc-350 select-none">
      {/* Upper Navigation node client */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={handleNavClick} 
        currentUser={currentUser} 
        onLogout={handleLogout} 
        onAuthModeSet={setAuthMode}
      />

      {/* Main app body transitions */}
      <main className="flex-1 w-full">
        {activeTab === 'auth' && (
          <LoginSignup onLoginSuccess={handleLogin} preferredMode={authMode} />
        )}

        {activeTab === 'discover' && (
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8" id="discover-hub-workspace">
            {selectedItem ? (
              /* High fidelity Detailed specification selector */
              <div className="animate-fade-in">
                <ItemDetail 
                  item={selectedItem} 
                  onBack={() => setSelectedItem(null)} 
                  onRent={handleRentItem}
                  currentUser={currentUser}
                />
              </div>
            ) : (
              /* Two column browse grid layout */
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start" id="discover-columns-parent">
                {/* Left Column Sidebar (3 Columns width) */}
                <div className="lg:col-span-3 lg:border-r lg:border-cyber-border lg:pr-6" id="discover-sidebar">
                  <SidebarFilters
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                    maxPrice={maxPrice}
                    setMaxPrice={setMaxPrice}
                    onlyAvailable={onlyAvailable}
                    setOnlyAvailable={setOnlyAvailable}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                  />
                </div>

                {/* Right Column Browse (9 Columns width) */}
                <div className="lg:col-span-9 space-y-5" id="discover-grid-container">
                  {/* Neon dynamic welcome marquee banner details */}
                  <div className="relative overflow-hidden rounded-xl border border-cyber-border bg-[#121214] p-5 shadow-[0_0_15px_rgba(57,255,20,0.03)]">
                    <div className="absolute right-4 bottom-0 h-20 w-20 bg-brand-neon/10 blur-2xl pointer-events-none"></div>
                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="font-mono text-[9px] text-brand-neon tracking-widest uppercase">DISCOVER_HUB // ACTIVE CORES</span>
                        <h2 className="font-mono text-base font-bold text-white uppercase tracking-tight">READY FOR LEASING ENGINES</h2>
                        <p className="text-xs text-zinc-400">Lease high-performance GPU rigs, DJI cinematic devices, or virtual reality goggles instantly.</p>
                      </div>
                      <div className="flex select-none items-center space-x-2 rounded bg-zinc-950 px-3 py-1.5 border border-cyber-border text-[10px] font-mono text-zinc-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-neon animate-pulse"></span>
                        <span>{filteredGearItems.filter(g=>g.isAvailable).length} NODES LIVE</span>
                      </div>
                    </div>
                  </div>

                  {/* Cards container list */}
                  <div className="animate-fade-in-up">
                    <MarketplaceGrid 
                      items={filteredGearItems} 
                      onItemClick={(item) => setSelectedItem(item)} 
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {currentUser && activeTab === 'dashboard' && (
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8" id="dashboard-workspace">
            {/* Header diagnostics */}
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-cyber-border pb-4 mb-6 gap-3">
              <div>
                <span className="font-mono text-[9px] text-brand-neon tracking-widest uppercase">OPERATING NODE DESK</span>
                <h2 className="font-mono text-lg font-bold text-white tracking-tight uppercase">SYSTEM_CONTROL_CENTER</h2>
              </div>
              <div className="flex items-center space-x-1.5 font-mono text-xs text-zinc-500">
                <Terminal className="h-3.5 w-3.5 text-zinc-650" />
                <span>OP_ID:</span>
                <span className="text-zinc-450 font-semibold">{currentUser.username}</span>
              </div>
            </div>

            <Dashboard
              currentUser={currentUser}
              rentals={rentals}
              allGearItems={gearItems}
              onAddListing={handleAddListing}
              onReturnRental={handleReturnRental}
              onToggleListingAvailability={handleToggleListingAvailability}
            />
          </div>
        )}
      </main>

      {/* Cyberpunk minimal edge footer strip */}
      <footer className="border-t border-cyber-border bg-[#121214]/50 py-3.5 font-mono text-[9px] text-[#8E9299]">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between px-4 sm:px-6 gap-2 text-center sm:text-left">
          <span>EQUIPSHARE.LEASING_MARKET_NODE • SECURED INTERFACE PROTOCOL</span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-neon animate-pulse inline-block"></span>
            PING: 14ms (EST) • SECURE LINK ACTIVE
          </span>
        </div>
      </footer>
    </div>
  );
}
