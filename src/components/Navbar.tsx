import React from 'react';
import { User } from '../types';
import { Cpu, LogOut, Compass, LayoutDashboard, Terminal } from 'lucide-react';

interface NavbarProps {
  activeTab: 'discover' | 'dashboard' | 'auth';
  setActiveTab: (tab: 'discover' | 'dashboard' | 'auth') => void;
  currentUser: User | null;
  onLogout: () => void;
  onAuthModeSet?: (mode: 'login' | 'signup') => void;
}

export default function Navbar({ activeTab, setActiveTab, currentUser, onLogout, onAuthModeSet }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-cyber-border bg-[#121214]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <div 
          onClick={() => setActiveTab('discover')}
          className="flex cursor-pointer items-center space-x-3 group"
          id="navbar-logo"
        >
          <div className="relative flex h-6 w-6 rotate-45 items-center justify-center rounded bg-brand-neon transition-transform group-hover:scale-110 shadow-[0_0_8px_rgba(57,255,20,0.4)]">
            <div className="h-2.5 w-2.5 bg-black rounded-sm"></div>
          </div>
          <span className="font-mono text-lg font-extrabold tracking-tighter text-white">
            EQUIP<span className="text-brand-neon">SHARE</span>
          </span>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 sm:space-x-3" id="navbar-navigation">
          <button
            onClick={() => setActiveTab('discover')}
            className={`flex items-center space-x-1.5 px-3 py-1 text-xs font-mono tracking-wider uppercase transition-all duration-200 border-b-2 ${
              activeTab === 'discover'
                ? 'border-brand-neon text-brand-neon font-bold'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
            id="tab-discover-btn"
          >
            <Compass className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">MARKETPLACE</span>
            <span className="inline sm:hidden">Market</span>
          </button>

          {currentUser && (
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center space-x-1.5 px-3 py-1 text-xs font-mono tracking-wider uppercase transition-all duration-200 border-b-2 ${
                activeTab === 'dashboard'
                  ? 'border-brand-neon text-brand-neon font-bold'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
              id="tab-dashboard-btn"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">DASHBOARD</span>
              <span className="inline sm:hidden">Dashboard</span>
            </button>
          )}
        </nav>

        {/* User Session Info / Authentication buttons */}
        <div className="flex items-center space-x-3" id="navbar-user-section">
          {currentUser ? (
            <div className="flex items-center space-x-3">
              <div className="hidden flex-col items-end text-right md:flex select-none">
                <span className="text-[9px] font-mono text-[#8E9299]">OPERATOR:</span>
                <span className="text-xs font-bold text-white uppercase">{currentUser.username}</span>
              </div>
              <div className="relative h-8 w-8 overflow-hidden rounded-full border border-cyber-border">
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.username} 
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <button
                onClick={onLogout}
                className="flex items-center justify-center rounded-lg border border-cyber-border bg-[#121214] p-1.5 text-zinc-400 transition-colors hover:border-red-500/50 hover:text-red-400 cursor-pointer"
                title="Disconnect terminal"
                id="navbar-logout-btn"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  if (onAuthModeSet) onAuthModeSet('login');
                  setActiveTab('auth');
                }}
                className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider rounded-lg border transition-all duration-200 cursor-pointer ${
                  activeTab === 'auth'
                    ? 'border-brand-neon text-brand-neon bg-brand-neon/5'
                    : 'border-cyber-border text-zinc-400 hover:border-brand-neon hover:text-brand-neon'
                }`}
                id="navbar-login-btn"
              >
                Log In
              </button>
              <button
                onClick={() => {
                  if (onAuthModeSet) onAuthModeSet('signup');
                  setActiveTab('auth');
                }}
                className="px-3 py-1.5 font-mono text-xs uppercase tracking-wider rounded-lg border border-brand-neon bg-brand-neon text-black hover:bg-black hover:text-brand-neon transition-all duration-200 cursor-pointer font-bold"
                id="navbar-signup-btn"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
