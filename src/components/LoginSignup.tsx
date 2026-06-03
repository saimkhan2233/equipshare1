import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { ShieldCheck, Cpu, Terminal, KeyRound, Mail, UserPlus, AlertCircle } from 'lucide-react';

interface LoginSignupProps {
  onLoginSuccess: (user: User) => void;
  preferredMode?: 'login' | 'signup';
}

export default function LoginSignup({ onLoginSuccess, preferredMode }: LoginSignupProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('agent@antigraw.net');
  const [fullName, setFullName] = useState('Neo Operator');
  const [password, setPassword] = useState('cybersecurePASS');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (preferredMode) {
      setIsLogin(preferredMode === 'login');
    }
  }, [preferredMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password || (!isLogin && !fullName)) {
      setError('Error: Please fill in all required fields.');
      return;
    }

    if (password.length < 5) {
      setError('Error: Password must be at least 5 characters long.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const emailPrefix = email.split('@')[0];
      const name = isLogin ? (emailPrefix === 'agent' ? 'Neo Operator' : emailPrefix) : fullName;
      
      const mockUser: User = {
        email,
        username: name,
        avatar: `https://images.unsplash.com/photo-${isLogin ? '1535713875002-d1d0cf377fde' : '1494790108377-be9c29b29330'}?auto=format&fit=crop&q=80&h=150&w=150`,
        bio: 'Tech enthusiast & hardware owner on EquipShare.',
        balance: 450.0
      };
      
      onLoginSuccess(mockUser);
    }, 1000);
  };

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] items-stretch bg-black" id="auth-page">
      {/* Left Column: Branding / Visual Column */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-black p-12 border-r border-cyber-border lg:flex">
        {/* Futuristic grid background effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
        
        {/* Subtle green overlay light glow */}
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-neon opacity-10 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex items-center space-x-2">
          <Terminal className="h-5 w-5 text-brand-neon filter drop-shadow-[0_0_5px_rgba(57,255,20,0.5)]" />
          <span className="font-mono text-[10px] tracking-widest text-[#8E9299] uppercase">EQUIPSHARE SECURITY TERMINAL</span>
        </div>

        {/* Core Description Statement */}
        <div className="relative z-10 my-auto max-w-lg space-y-5">
          <div className="inline-flex items-center space-x-2 rounded border border-brand-neon/30 bg-brand-neon/10 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-brand-neon">
            <Cpu className="h-3 w-3 animate-pulse" />
            Equipment Pool Hub
          </div>
          <h1 className="font-mono text-3xl font-extrabold tracking-tight text-white uppercase leading-tight">
            Deploy Hardware <br />
            <span className="text-brand-neon">In Seconds.</span>
          </h1>
          <p className="font-sans text-xs text-zinc-400 leading-relaxed">
            Instantly browse or share technical equipment with other operators. Register game consoles, premium cameras, GPU power, or professional kits instantly under a secure blockchain ledger.
          </p>

          <div className="pt-5 border-t border-cyber-border grid grid-cols-2 gap-4 font-mono text-[11px]">
            <div className="p-3 bg-[#121214] border border-cyber-border rounded-xl">
              <span className="block text-[#8E9299] text-[9px] uppercase tracking-wider mb-0.5">Coverage Lock</span>
              <span className="text-white font-semibold">100% Secure Protection</span>
            </div>
            <div className="p-3 bg-[#121214] border border-cyber-border rounded-xl">
              <span className="block text-[#8E9299] text-[9px] uppercase tracking-wider mb-0.5">Verification</span>
              <span className="text-brand-neon font-semibold flex items-center">
                <ShieldCheck className="h-3.5 w-3.5 mr-1" />
                Active Diagnostics
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-10 font-mono text-[10px] text-[#8E9299]">
          EQUIPSHARE MARKET INTERFACE PROTOCOL
        </div>
      </div>

      {/* Right Column: Form Terminal */}
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 sm:p-12 md:p-20 bg-black relative">
        <div className="mx-auto w-full max-w-md space-y-6">
          
          <div className="space-y-1.5 text-left">
            <h2 className="font-mono text-2xl font-bold tracking-tight text-white uppercase text-left">
              {isLogin ? 'Sign In to Your Account' : 'Create Your Account'}
            </h2>
            <div className="h-0.5 w-12 bg-brand-neon"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" id="auth-form">
            {error && (
              <div 
                className="flex items-start space-x-2 rounded-xl border border-red-900/60 bg-red-955/20 p-3 text-xs text-red-400 font-mono"
                id="auth-error-display"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {!isLogin && (
              <div className="space-y-1">
                <label className="block text-[10px] font-mono uppercase tracking-widest text-[#8E9299]">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-lg border border-cyber-border bg-black py-2 px-3.5 text-xs text-white outline-none font-sans focus:border-brand-neon focus:ring-1 focus:ring-brand-neon/30 transition-all placeholder:text-zinc-700"
                  placeholder="Neo Operator"
                  disabled={isLoading}
                  id="auth-username-input"
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase tracking-widest text-[#8E9299]">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-650" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-cyber-border bg-black py-2 pl-9 pr-4 text-xs text-white outline-none font-mono focus:border-brand-neon focus:ring-1 focus:ring-brand-neon/30 transition-all placeholder:text-zinc-700"
                  placeholder="name@equipshare.com"
                  disabled={isLoading}
                  id="auth-email-input"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase tracking-widest text-[#8E9299]">Password</label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-650" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-cyber-border bg-black py-2 pl-9 pr-4 text-xs text-white outline-none font-mono focus:border-brand-neon focus:ring-1 focus:ring-brand-neon/30 transition-all placeholder:text-zinc-800"
                  placeholder="••••••••••••"
                  disabled={isLoading}
                  id="auth-password-input"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-brand-neon px-4 py-2.5 text-xs font-mono uppercase font-bold tracking-widest text-black transition-all duration-300 hover:shadow-[0_0_15px_rgba(57,255,20,0.4)] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer mt-2"
              id="auth-submit-btn"
            >
              {isLoading ? (
                <span className="flex items-center justify-center space-x-1.5">
                  <span className="h-1 w-1 animate-bounce bg-black rounded-full"></span>
                  <span className="h-1 w-1 animate-bounce delay-100 bg-black rounded-full"></span>
                  <span className="h-1 w-1 animate-bounce delay-200 bg-black rounded-full"></span>
                  <span className="tracking-wider text-[10px]">Processing...</span>
                </span>
              ) : (
                isLogin ? 'Sign In' : 'Create Account'
              )}
            </button>
          </form>

          {/* Toggle Block */}
          <div className="pt-4 border-t border-cyber-border flex justify-between items-center text-[10px] text-zinc-400 font-mono" id="auth-toggle-panel">
            <span>{isLogin ? "No account yet?" : "Already have an account?"}</span>
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              disabled={isLoading}
              className="font-bold text-brand-neon hover:underline cursor-pointer flex items-center space-x-1 uppercase tracking-wider"
              id="auth-toggle-btn"
            >
              <UserPlus className="h-3.5 w-3.5 mr-1" />
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
