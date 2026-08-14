import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, CarFront, Users, Settings, LogOut, Search, User as UserIcon, KeyRound, ShieldAlert, ArrowLeft, Menu, X } from 'lucide-react';
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useVehicles, sanitizeHeroImage } from '../context/VehicleContext';
import { supabase } from '../lib/supabase';

export default function AdminLayout() {
  const location = useLocation();
  const { isAdmin, logout, user, loading: authLoading } = useAuth();
  const { siteConfig } = useVehicles();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }
      
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'INVALID CREDENTIALS. PLEASE TRY AGAIN.');
    } finally {
      setLoading(false);
    }
  };

  const navItems = [
    { name: 'Dashboard', path: '/dealer-management', icon: LayoutDashboard },
    { name: 'Inventory', path: '/dealer-management/inventory', icon: CarFront },
    { name: 'Leads', path: '/dealer-management/leads', icon: Users },
    { name: 'Site Settings', path: '/dealer-management/settings', icon: Settings },
  ];

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0B0F17] flex flex-col items-center justify-center text-white font-sans relative">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-transparent border-t-[#EF4444] border-r-[#EF4444] mb-4"></div>
        <p className="text-xs uppercase tracking-widest font-mono text-slate-400 font-bold animate-pulse">Verifying Security Credentials...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#0B0F17] flex flex-col items-center justify-center text-white font-sans relative px-4 overflow-hidden">
        {/* Subtle Ambient Red Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="w-full max-w-md cyber-card p-8 sm:p-10 text-center relative z-10">
          <Link to="/" className="inline-flex flex-col items-center mb-8 group">
            {siteConfig.logo ? (
              <img src={siteConfig.logo} alt="JEET MOTORS VASHI" className="h-14 w-auto object-contain mb-3 drop-shadow-[0_0_12px_rgba(220,38,38,0.4)]" />
            ) : (
              <div className="w-14 h-14 bg-slate-950 border border-red-900/40 rounded-xl flex items-center justify-center mb-3 shadow-[0_0_15px_rgba(220,38,38,0.25)]">
                <CarFront className="w-7 h-7 text-[#EF4444]" />
              </div>
            )}
            <h1 className="cyber-heading text-lg sm:text-xl block text-center">
              JEET MOTORS VASHI
            </h1>
            <span className="cyber-badge mt-2 text-[8px] tracking-[0.25em]">DEALER PORTAL LOCK</span>
          </Link>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-2 text-left">
              <label htmlFor="dealer-email" className="block text-[10px] tracking-widest uppercase text-slate-400 font-mono font-bold">Admin Email</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#EF4444]" />
                <input 
                  id="dealer-email"
                  type="email" 
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  className="w-full pl-12 pr-4 py-3.5 bg-[#080C14] border border-red-900/40 rounded-lg text-left text-sm font-semibold tracking-wider text-white placeholder:text-slate-600 focus:outline-none focus:border-[#EF4444] focus:ring-1 focus:ring-[#EF4444] transition-all font-mono"
                  placeholder="jeetmotorsvashi@gmail.com"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2 text-left">
              <label htmlFor="dealer-password" className="block text-[10px] tracking-widest uppercase text-slate-400 font-mono font-bold">Password</label>
              <div className="relative">
                <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#EF4444]" />
                <input 
                  id="dealer-password"
                  type="password" 
                  value={password}
                  onChange={e => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  className="w-full pl-12 pr-4 py-3.5 bg-[#080C14] border border-red-900/40 rounded-lg text-left text-sm font-semibold tracking-wider text-white placeholder:text-slate-600 focus:outline-none focus:border-[#EF4444] focus:ring-1 focus:ring-[#EF4444] transition-all font-mono"
                  placeholder="Enter admin passcode..."
                  required
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-950/40 border border-red-500/40 text-red-400 text-[10px] tracking-wider uppercase font-semibold py-3 px-3 rounded-lg flex items-center justify-center font-mono mt-2">
                <ShieldAlert className="w-4 h-4 mr-2 shrink-0 text-[#EF4444]" />
                <span>{error}</span>
              </div>
            )}

            <button 
              disabled={loading} 
              type="submit" 
              className="w-full mt-4 bg-[#DC2626] hover:bg-[#B91C1C] active:scale-[0.98] disabled:opacity-50 text-white py-3.5 rounded-lg uppercase tracking-widest text-xs font-bold transition-all duration-300 font-mono shadow-[0_0_20px_rgba(220,38,38,0.4)] border border-red-500/40"
            >
              {loading ? 'Authenticating Terminal...' : 'Unlock Terminal'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-red-900/30 flex justify-between items-center text-[10px] tracking-widest uppercase font-semibold font-mono text-slate-500">
            <Link to="/" className="hover:text-[#EF4444] flex items-center transition-colors"><ArrowLeft className="w-3 h-3 mr-1" /> Return Home</Link>
            <span className="text-slate-600">Auth v3.0</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F17] text-[#F9FAFB] flex relative overflow-hidden font-sans">
      {/* Screen Backdrop Overlay for mobile when sidebar is open */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar - sliding on mobile, static on desktop */}
      <aside className={`fixed lg:static inset-y-0 left-0 w-64 bg-[#0D121D] text-white flex-shrink-0 flex flex-col border-r border-red-900/30 z-50 lg:z-10 transition-transform duration-300 ease-out transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-red-900/30 bg-[#0A0E17]">
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="bg-[#DC2626] p-1.5 rounded-lg text-white shadow-[0_0_10px_rgba(220,38,38,0.4)] border border-red-400/40">
              <CarFront className="w-5 h-5" />
            </div>
            <div className="flex flex-col items-start leading-none">
              <span className="cyber-heading text-xs tracking-wider leading-none">JEET MOTORS</span>
              <span className="font-mono text-[8px] tracking-[0.3em] font-bold text-[#EF4444] mt-0.5">DEALER VASHI</span>
            </div>
          </Link>
          {/* Close button for mobile */}
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto w-full py-4">
          <div className="px-4 space-y-1">
            <p className="px-3 text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-3 font-mono">Control Center</p>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || (item.path !== '/dealer-management' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center space-x-3 px-3.5 py-3 rounded-lg transition-all font-mono text-xs tracking-wider uppercase font-semibold border ${
                    isActive 
                      ? 'bg-[#DC2626]/20 border-red-500/60 text-white shadow-[0_0_15px_rgba(220,38,38,0.25)]' 
                      : 'border-transparent text-slate-400 hover:bg-slate-900/80 hover:text-white hover:border-red-900/30'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#EF4444]' : 'text-slate-400'}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="p-4 border-t border-red-900/30 bg-[#0A0E17]">
          <div className="flex items-center p-3 rounded-lg bg-[#080C14] border border-red-900/30 mb-2">
            {user && (user.user_metadata?.avatar_url || user.photoURL) ? (
              <img src={user.user_metadata?.avatar_url || user.photoURL} alt="Admin avatar" className="w-8 h-8 rounded-full mr-3 flex-shrink-0 object-cover border border-red-500/40" />
            ) : (
              <div className="w-8 h-8 rounded bg-[#DC2626] flex items-center justify-center text-xs font-bold text-white mr-3 flex-shrink-0 font-mono shadow-[0_0_8px_rgba(220,38,38,0.4)]">
                {(user?.user_metadata?.full_name || user?.displayName) ? (user.user_metadata?.full_name || user.displayName)[0].toUpperCase() : 'J'}
              </div>
            )}
            <div className="leading-tight overflow-hidden">
              <p className="text-xs font-semibold truncate text-white" title={user?.user_metadata?.full_name || user?.displayName || user?.email?.split('@')[0] || "Jeet Motors Partner"}>
                {user?.user_metadata?.full_name || user?.displayName || user?.email?.split('@')[0] || "Jeet Motors Partner"}
              </p>
              <p className="text-[9px] text-[#EF4444] font-mono uppercase tracking-wider font-bold mt-0.5 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                ACTIVE TERMINAL
              </p>
            </div>
          </div>
          <button 
            onClick={() => logout()} 
            className="flex items-center justify-center w-full space-x-2 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-red-950/40 hover:text-red-400 hover:border-red-900/40 border border-transparent transition-all text-xs uppercase tracking-wider font-mono"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock Session</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden z-10 relative bg-[#0B0F17]">
        {/* Top Header */}
        <header className="h-16 bg-[#0D121D]/90 backdrop-blur-md border-b border-red-900/30 flex items-center justify-between px-4 md:px-8 flex-shrink-0 gap-4">
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            {/* Hamburger Button for mobile */}
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900 transition-colors focus:outline-none shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            {/* Search Input - responsive width */}
            <div className="hidden sm:flex items-center text-slate-400 bg-[#080C14] px-3.5 py-2 rounded-lg w-full max-w-xs md:max-w-sm border border-red-900/30 focus-within:border-[#EF4444] transition-colors">
              <Search className="w-4 h-4 mr-2.5 text-[#EF4444] shrink-0" />
              <input 
                type="text" 
                placeholder="Search inventory, leads, specs..." 
                className="bg-transparent border-none outline-none text-xs w-full placeholder:text-slate-600 text-white font-mono"
              />
            </div>
            {/* Minimal Mobile Header brand */}
            <div className="sm:hidden flex flex-col items-start leading-none pointer-events-none">
              <span className="cyber-heading text-xs tracking-wider">JEET MOTORS</span>
              <span className="font-mono text-[7px] tracking-[0.2em] font-bold text-[#EF4444] mt-0.5">VASHI</span>
            </div>
          </div>
          <div className="flex items-center space-x-3 shrink-0">
            <Link 
              to="/" 
              className="text-[10px] sm:text-xs text-[#EF4444] border border-[#DC2626]/60 hover:bg-[#DC2626] hover:text-white px-3.5 py-1.5 rounded-lg font-mono font-bold tracking-wider uppercase transition-all shadow-[0_0_10px_rgba(220,38,38,0.2)]"
            >
              Website ↗
            </Link>
          </div>
        </header>

        {/* Scrollable Content with responsive padding */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8 bg-[#0B0F17]">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
