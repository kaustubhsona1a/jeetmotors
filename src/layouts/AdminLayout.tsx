import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, CarFront, Users, Settings, LogOut, Search, User as UserIcon, KeyRound, ShieldAlert, ArrowLeft, Menu, X } from 'lucide-react';
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useVehicles, sanitizeHeroImage } from '../context/VehicleContext';
import { supabase } from '../lib/supabase';

export default function AdminLayout() {
  const location = useLocation();
  const { isAdmin, logout, user, loading: authLoading } = useAuth();
  const { siteConfig, metrics } = useVehicles();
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
      const { data, error } = await supabase.auth.signInWithPassword({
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
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center text-[#111827] font-sans relative">
        <div className="animate-spin rounded-full h-9 w-9 border-b-2 border-[#DC2626] mb-4"></div>
        <p className="text-xs uppercase tracking-widest font-mono text-[#6B7280] font-bold animate-pulse">Verifying Security Credentials...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center text-[#111827] font-sans relative px-4">
        
        <div className="w-full max-w-md bg-white border border-[#E5E7EB] rounded-3xl p-10 shadow-xl relative overflow-hidden text-center z-10">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#DC2626] to-transparent"></div>
          
          <Link to="/" className="inline-flex flex-col items-center mb-8 group">
            {siteConfig.logo ? (
              <img src={siteConfig.logo} alt="JEET MOTORS VASHI" className="h-14 w-auto object-contain mb-3" />
            ) : (
              <div className="w-14 h-14 bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl flex items-center justify-center mb-3">
                <CarFront className="w-6 h-6 text-[#DC2626]" />
              </div>
            )}
            <h1 className="text-xl font-serif text-[#111827] tracking-widest leading-none font-bold uppercase block text-center">
              JEET MOTORS VASHI
            </h1>
            <p className="text-[8px] uppercase tracking-[0.45em] text-[#DC2626] font-mono mt-1.5 font-semibold">Dealer Portal Lock</p>
          </Link>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-2 text-left">
              <label htmlFor="dealer-email" className="block text-[10px] tracking-widest uppercase text-[#6B7280] font-mono font-bold">Admin Email</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#DC2626]" />
                <input 
                  id="dealer-email"
                  type="email" 
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  className="w-full pl-12 pr-4 py-3.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-left text-sm font-semibold tracking-wider text-[#111827] placeholder:text-[#6B7280]/50 focus:outline-none focus:border-[#DC2626] transition-all"
                  placeholder="jeetmotorsvashi@gmail.com"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2 text-left">
              <label htmlFor="dealer-password" className="block text-[10px] tracking-widest uppercase text-[#6B7280] font-mono font-bold">Password</label>
              <div className="relative">
                <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#DC2626]" />
                <input 
                  id="dealer-password"
                  type="password" 
                  value={password}
                  onChange={e => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  className="w-full pl-12 pr-4 py-3.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl text-left text-sm font-semibold tracking-wider text-[#111827] placeholder:text-[#6B7280]/50 focus:outline-none focus:border-[#DC2626] transition-all"
                  placeholder="Enter admin passcode..."
                  required
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-600 text-[10px] tracking-wider uppercase font-semibold py-2.5 px-3 rounded-lg flex items-center justify-center font-mono mt-2">
                <ShieldAlert className="w-4 h-4 mr-2 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button disabled={loading} type="submit" className="w-full mt-4 bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-50 text-white py-4 rounded-xl uppercase tracking-widest text-xs font-bold transition-all duration-300 font-mono shadow-md">
              {loading ? 'Authenticating...' : 'Unlock Terminal'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-[#E5E7EB] flex justify-between items-center text-[10px] tracking-widest uppercase font-semibold font-mono text-[#6B7280]">
            <Link to="/" className="hover:text-[#DC2626] flex items-center transition-colors"><ArrowLeft className="w-3 h-3 mr-1" /> Return Home</Link>
            <span>Auth v3.0</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827] flex relative overflow-hidden font-sans">
      {/* Screen Backdrop Overlay for mobile when sidebar is open */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar - sliding on mobile, static on desktop */}
      <aside className={`fixed lg:static inset-y-0 left-0 w-64 bg-white text-[#111827] flex-shrink-0 flex flex-col border-r border-[#E5E7EB] z-50 lg:z-10 transition-transform duration-300 ease-out transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-[#E5E7EB]">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-[#DC2626] p-1.5 rounded-lg text-white">
              <CarFront className="w-5 h-5" />
            </div>
            <div className="flex flex-col items-start leading-none">
              <span className="font-serif text-sm tracking-widest text-[#111827] font-bold uppercase leading-none">JEET MOTORS</span>
              <span className="font-mono text-[8px] tracking-[0.3em] font-bold text-[#DC2626] mt-0.5">VASHI</span>
            </div>
          </Link>
          {/* Close button for mobile */}
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 text-[#6B7280] hover:text-[#111827] hover:bg-[#F8FAFC] rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto w-full">
          <div className="p-4 flex-grow space-y-1">
            <p className="px-4 text-[9px] font-bold text-[#6B7280] uppercase tracking-widest mb-4 mt-2 font-mono">Menu</p>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || (item.path !== '/dealer-management' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-mono text-xs tracking-wider uppercase font-semibold ${
                    isActive 
                      ? 'bg-[#DC2626] text-white' 
                      : 'text-[#4B5563] hover:bg-[#F8FAFC] hover:text-[#111827]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : ''}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="p-4 border-t border-[#E5E7EB] bg-[#F8FAFC]">
          <div className="flex items-center p-4 pb-2">
            {user && (user.user_metadata?.avatar_url || user.photoURL) ? (
              <img src={user.user_metadata?.avatar_url || user.photoURL} alt="Admin avatar" className="w-8 h-8 rounded-full mr-3 flex-shrink-0 object-cover border border-[#E5E7EB]" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#DC2626] flex items-center justify-center text-sm font-bold text-white mr-3 flex-shrink-0 font-mono">
                {(user?.user_metadata?.full_name || user?.displayName) ? (user.user_metadata?.full_name || user.displayName)[0].toUpperCase() : 'J'}
              </div>
            )}
            <div className="leading-tight overflow-hidden">
              <p className="text-xs font-semibold truncate text-[#111827]" title={user?.user_metadata?.full_name || user?.displayName || user?.email?.split('@')[0] || "Jeet Motors Partner"}>
                {user?.user_metadata?.full_name || user?.displayName || user?.email?.split('@')[0] || "Jeet Motors Partner"}
              </p>
              <p className="text-[10px] text-[#DC2626] font-mono uppercase tracking-wider font-bold">
                ● SUPABASE READY
              </p>
            </div>
          </div>
          <button onClick={() => logout()} className="flex items-center w-full space-x-3 px-4 py-3 rounded-xl text-[#6B7280] hover:bg-red-500/10 hover:text-red-600 mt-1 transition-colors text-left text-xs uppercase tracking-wider font-mono">
            <LogOut className="w-4 h-4" />
            <span>Lock Session</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden z-10 relative">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-[#E5E7EB] flex items-center justify-between px-4 md:px-8 flex-shrink-0 gap-4">
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            {/* Hamburger Button for mobile */}
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-[#6B7280] hover:text-[#111827] rounded-lg hover:bg-[#F8FAFC] transition-colors focus:outline-none shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            {/* Search Input - responsive width */}
            <div className="hidden sm:flex items-center text-[#6B7280] bg-[#F8FAFC] px-3 py-1.5 rounded-lg w-full max-w-xs md:max-w-sm border border-[#E5E7EB]">
              <Search className="w-4 h-4 mr-2 text-[#DC2626] shrink-0" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-transparent border-none outline-none text-xs w-full placeholder:text-[#6B7280] text-[#111827]"
              />
            </div>
            {/* Minimal Mobile Header brand */}
            <div className="sm:hidden flex flex-col items-start leading-none pointer-events-none">
              <span className="font-serif text-[11px] tracking-widest text-[#111827] font-bold uppercase">JEET MOTORS</span>
              <span className="font-mono text-[7px] tracking-[0.2em] font-bold text-[#DC2626] mt-0.5">VASHI</span>
            </div>
          </div>
          <div className="flex items-center space-x-3 shrink-0">
            <Link to="/" className="text-[10px] sm:text-xs text-[#DC2626] border border-[#DC2626] hover:bg-[#DC2626] hover:text-white px-3 py-1.5 rounded-lg font-mono font-bold tracking-wider uppercase transition-colors">
              Website ↗
            </Link>
          </div>
        </header>

        {/* Scrollable Content with responsive padding */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8 bg-[#F8FAFC]">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
