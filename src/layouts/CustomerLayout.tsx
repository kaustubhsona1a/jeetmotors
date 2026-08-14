import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Twitter, Menu, X, Star, Upload, Image, Check, ChevronRight } from 'lucide-react';
import React, { useState } from 'react';
import { useVehicles, sanitizeHeroImage } from '../context/VehicleContext';
import { useAuth } from '../context/AuthContext';

let globalVideoFinished = false;

export default function CustomerLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [notification, setNotification] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  
  const { siteConfig } = useVehicles();
  const { loginAsDealer } = useAuth();
  const isHomePage = location.pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const desktopVideoRef = React.useRef<HTMLVideoElement>(null);
  const mobileVideoRef = React.useRef<HTMLVideoElement>(null);
  const hasPlayedRef = React.useRef(false);
  const [isFading, setIsFading] = React.useState(false);

  const handleVideoEnded = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    globalVideoFinished = true;
    setIsFading(false);
    video.pause();
  };

  const handleLoadedMetadata = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (globalVideoFinished && video.duration && !isNaN(video.duration)) {
      video.currentTime = video.duration;
    }
  };

  React.useEffect(() => {
    if (isHomePage) {
      if (globalVideoFinished) {
        if (desktopVideoRef.current && !isNaN(desktopVideoRef.current.duration)) {
          desktopVideoRef.current.pause();
          desktopVideoRef.current.currentTime = desktopVideoRef.current.duration;
        }
        if (mobileVideoRef.current && !isNaN(mobileVideoRef.current.duration)) {
          mobileVideoRef.current.pause();
          mobileVideoRef.current.currentTime = mobileVideoRef.current.duration;
        }
        return;
      }

      if (scrollY > 5) {
        if (!hasPlayedRef.current) {
          hasPlayedRef.current = true;
          desktopVideoRef.current?.play().catch(() => {});
          mobileVideoRef.current?.play().catch(() => {});
        }
      }
    }
  }, [scrollY, isHomePage]);

  // Multi-tap tracker for dealer console access on Safari, iOS & all mobile/desktop devices
  const tapCountRef = React.useRef(0);
  const lastTapTimeRef = React.useRef(0);
  const resetTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const handleSecretLogin = () => {
    // Optional haptic pulse on devices that support vibration API
    try {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate([40, 60, 80]);
      }
    } catch {
      // Ignore vibration error on unsupported platforms
    }

    loginAsDealer();
    setNotification('Dealer session unlocked. Redirecting to showroom console...');
    setTimeout(() => {
      navigate('/dealer-management');
      setNotification('');
    }, 1200);
  };

  const handleSecretTap = (e?: React.SyntheticEvent) => {
    const now = Date.now();
    const timeSinceLast = now - lastTapTimeRef.current;

    // Deduplicate touch event followed immediately by synthetic click (< 80ms)
    if (timeSinceLast < 80 && timeSinceLast > 0) {
      return;
    }

    lastTapTimeRef.current = now;

    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }

    if (timeSinceLast < 1100 && timeSinceLast > 0) {
      tapCountRef.current += 1;
    } else {
      tapCountRef.current = 1;
    }

    if (tapCountRef.current >= 3) {
      tapCountRef.current = 0;
      handleSecretLogin();
    } else {
      resetTimerRef.current = setTimeout(() => {
        tapCountRef.current = 0;
      }, 1100);
    }
  };

  const handleCopyrightClick = (e: React.MouseEvent) => {
    if (e.detail >= 3) {
      handleSecretLogin();
      return;
    }
    handleSecretTap(e);
  };

  const handleCopyrightTouch = (e: React.TouchEvent) => {
    handleSecretTap(e);
  };

  const showVideo = false;
  const showMobileVideo = false;

  return (
    <div className="min-h-screen flex flex-col font-sans text-[#F9FAFB] relative bg-[#0B0F17]">
      {/* Dynamic secret greeting/bypass notification */}
      {notification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[10000] bg-[#DC2626] text-white font-semibold text-xs tracking-widest uppercase font-mono px-8 py-5 rounded-full shadow-2xl border border-red-400 flex items-center space-x-3 transition-all animate-bounce">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span>{notification}</span>
        </div>
      )}

      {/* Global Background - Deep Obsidian Dark & Crimson Theme */}
      <div className="fixed top-0 bottom-0 left-0 right-0 z-0 bg-[#0B0F17] overflow-hidden pointer-events-none">
        {/* Desktop Showcase Backdrop */}
        {showVideo ? (
          <video 
            ref={desktopVideoRef}
            src={siteConfig.homeHeroVideo}
            className={`hidden md:block absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-in-out ${
              isHomePage 
                ? (isFading ? 'opacity-0' : (isScrolled ? 'opacity-35 blur-[8px] scale-105' : 'opacity-100 blur-none scale-100')) 
                : 'opacity-30 blur-[8px] scale-105'
            }`}
            muted
            playsInline
            onEnded={handleVideoEnded}
            onLoadedMetadata={handleLoadedMetadata}
          />
        ) : (
          siteConfig.homeHeroImage && (
            <img 
              src={siteConfig.homeHeroImage}
              alt="Showroom Desktop Backdrop"
              className={`hidden md:block absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-in-out ${
                isHomePage 
                  ? (isFading ? 'opacity-0' : (isScrolled ? 'opacity-35 blur-[8px] scale-105' : 'opacity-100 blur-none scale-100')) 
                  : 'opacity-30 blur-[8px] scale-105'
              }`}
            />
          )
        )}
        
        {/* Mobile-specific Showcase Backdrop */}
        {showMobileVideo ? (
          <video 
            ref={mobileVideoRef}
            src={siteConfig.homeHeroMobileVideo || siteConfig.homeHeroVideo}
            className={`block md:hidden absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-in-out ${
              isHomePage 
                ? (isFading ? 'opacity-0' : (isScrolled ? 'opacity-35 blur-[8px] scale-105' : 'opacity-100 blur-none scale-100')) 
                : 'opacity-30 blur-[8px] scale-105'
            }`}
            muted
            playsInline
            onEnded={handleVideoEnded}
            onLoadedMetadata={handleLoadedMetadata}
          />
        ) : (
          (siteConfig.homeHeroMobileImage || siteConfig.homeHeroImage) && (
            <img 
              src={siteConfig.homeHeroMobileImage || siteConfig.homeHeroImage}
              alt="Showroom Mobile Backdrop"
              className={`block md:hidden absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-in-out ${
                isHomePage 
                  ? (isFading ? 'opacity-0' : (isScrolled ? 'opacity-35 blur-[8px] scale-105' : 'opacity-100 blur-none scale-100')) 
                  : 'opacity-30 blur-[8px] scale-105'
              }`}
            />
          )
        )}
        
        {/* Dynamic clean overlay: transparent on hero section so image is clearly visible as it is; darkened & blurred on scroll or on other pages */}
        <div className={`absolute inset-0 transition-all duration-700 ${
          isHomePage 
            ? (isScrolled ? 'bg-[#0B0F17]/85 backdrop-blur-md' : 'bg-transparent') 
            : 'bg-[#0B0F17]/85 backdrop-blur-md'
        }`} />

         {/* Dynamic red glow pools for a rich dark luxury ambiance */}
        <div className={`absolute top-[-15%] left-[-10%] w-[65vw] h-[65vw] bg-[#DC2626]/12 rounded-full blur-[140px] transition-opacity duration-700 z-2 ${
          isHomePage ? (isScrolled ? 'opacity-90' : 'opacity-20') : 'opacity-50'
        }`}></div>
        <div className={`absolute bottom-[-15%] right-[-10%] w-[65vw] h-[65vw] bg-[#EF4444]/10 rounded-full blur-[140px] transition-opacity duration-700 z-2 ${
          isHomePage ? (isScrolled ? 'opacity-90' : 'opacity-20') : 'opacity-40'
        }`}></div>
      </div>

      <div className="relative z-10 flex flex-col flex-grow min-h-screen">
        {/* Main Navbar - Premium Translucent Dark Dealership Navbar */}
        <nav className={`sticky top-0 z-50 border-b transition-all duration-300 text-white ${
          isScrolled 
            ? 'bg-[#0B0F17]/85 backdrop-blur-md border-white/10 shadow-2xl py-3.5' 
            : 'bg-[#0B0F17]/70 backdrop-blur-md border-white/10 shadow-lg py-4.5'
        }`}>
          {/* SVG Gradients for Social Icons */}
          <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true" width="0" height="0">
            <defs>
              <linearGradient id="instagram-gradient" x1="100%" y1="100%" x2="0%" y2="0%">
                <stop stopColor="#FCAF45" offset="0%" />
                <stop stopColor="#E1306C" offset="40%" />
                <stop stopColor="#C13584" offset="70%" />
                <stop stopColor="#833AB4" offset="100%" />
              </linearGradient>
            </defs>
          </svg>

          <div className="container mx-auto max-w-7xl px-4 flex justify-between items-center">
            
            {/* Left Side: Branding Text & Logo Only */}
            <Link to="/" className="flex items-center shrink-0 select-none">
              {siteConfig.logo ? (
                <img src={siteConfig.logo} alt="JEET MOTORS VASHI" className="h-10 sm:h-12 md:h-14 lg:h-16 w-auto max-w-[220px] object-contain transition-all duration-300 drop-shadow-md" />
              ) : (
                <div className="flex flex-col">
                  <span className="font-serif text-lg sm:text-xl font-black tracking-widest text-[#EF4444] uppercase drop-shadow-sm">JEET MOTORS VASHI</span>
                  <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase">PREMIUM DEALERSHIP</span>
                </div>
              )}
            </Link>

            {/* Right/Middle Side: Desktop Navigation & Social Actions */}
            <div className="flex items-center space-x-3 sm:space-x-4 md:space-x-6">
              
              {/* Desktop Contact & Socials */}
              <div className="hidden md:flex items-center space-x-4">
                <a href="tel:+919152331313" className="flex items-center text-xs font-semibold tracking-wider transition-colors duration-300 font-mono text-slate-200 hover:text-white">
                  <Phone className="w-4 h-4 text-white mr-2" />
                  <span>+91 91523 31313</span>
                </a>
              <div className="flex items-center space-x-4 border-l pl-4 border-white/10">
                <a href="https://www.instagram.com/jeetmotorsvashi/" target="_blank" rel="noreferrer" className="hover:scale-110 active:scale-95 transition-all duration-300" title="Instagram">
                   <Instagram className="w-4 h-4 transition-transform duration-300" style={{ stroke: 'url(#instagram-gradient)' }} />
                </a>
                <a href="https://wa.me/919152331313" target="_blank" rel="noreferrer" className="hover:scale-110 active:scale-95 transition-all duration-300" title="WhatsApp Assistant">
                   <MessageCircle className="w-4 h-4 transition-transform duration-300" style={{ stroke: '#25D366', fill: 'rgba(37, 211, 102, 0.15)' }} />
                </a>
                <a href="https://www.google.com/maps/search/?api=1&query=JEET+MOTORS+VASHI+Vashi" target="_blank" rel="noreferrer" className="flex items-center hover:scale-105 active:scale-95 transition-all duration-300 text-slate-300 hover:text-white" title="Vashi Showroom">
                  <MapPin className="w-4 h-4 text-white transition-transform duration-300" />
                  <span className="hidden lg:inline text-[9px] tracking-wider uppercase font-mono pl-1.5 font-bold text-white">Vashi, Navi Mumbai</span>
                </a>
              </div>
            </div>

            {/* Mobile Contact & Socials */}
            <div className="flex md:hidden items-center space-x-3.5 pr-2 border-r border-white/10">
              <a href="tel:+919152331313" className="text-white hover:text-slate-300 transition-all duration-300" title="Call Us">
                <Phone className="w-5 h-5 text-white" />
              </a>
              <a href="https://www.instagram.com/jeetmotorsvashi/" target="_blank" rel="noreferrer" className="hover:scale-110 transition-all duration-300" title="Instagram">
                <Instagram className="w-5 h-5" style={{ stroke: 'url(#instagram-gradient)' }} />
              </a>
              <a href="https://wa.me/919152331313" target="_blank" rel="noreferrer" className="hover:scale-110 transition-all duration-300" title="WhatsApp Chat">
                <MessageCircle className="w-5 h-5" style={{ stroke: '#25D366', fill: 'rgba(37, 211, 102, 0.15)' }} />
              </a>
              <a href="https://www.google.com/maps/search/?api=1&query=JEET+MOTORS+VASHI+Vashi" target="_blank" rel="noreferrer" className="hover:scale-110 transition-all duration-300" title="Google Maps Showroom Location">
                <MapPin className="w-5 h-5 text-white" />
              </a>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8 text-[11px] font-bold tracking-widest uppercase font-serif">
              <Link to="/" className={`transition-all duration-300 ${
                location.pathname === '/' 
                  ? 'text-[#EF4444] font-extrabold border-b-2 border-[#DC2626] pb-1' 
                  : 'text-slate-300 hover:text-[#EF4444] pb-1'
              }`}>Home</Link>
              <Link to="/inventory" className={`transition-all duration-300 ${
                location.pathname.startsWith('/inventory') 
                  ? 'text-[#EF4444] font-extrabold border-b-2 border-[#DC2626] pb-1' 
                  : 'text-slate-300 hover:text-[#EF4444] pb-1'
              }`}>Showroom</Link>
              <Link to="/sell" className={`transition-all duration-300 ${
                location.pathname === '/sell' 
                  ? 'text-[#EF4444] font-extrabold border-b-2 border-[#DC2626] pb-1' 
                  : 'text-slate-300 hover:text-[#EF4444] pb-1'
              }`}>Sell Your Car</Link>
              <Link to="/about" className={`transition-all duration-300 ${
                location.pathname === '/about' 
                  ? 'text-[#EF4444] font-extrabold border-b-2 border-[#DC2626] pb-1' 
                  : 'text-slate-300 hover:text-[#EF4444] pb-1'
              }`}>About</Link>
              <a href="#contact" className="text-slate-300 hover:text-[#EF4444] transition-all duration-300 pb-1">Contact</a>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden p-1.5 transition-colors duration-300 focus:outline-none text-white hover:text-[#EF4444]" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#0B0F17]/95 backdrop-blur-xl border-b border-white/10 px-6 py-8 flex flex-col space-y-6 font-semibold tracking-widest uppercase font-mono shadow-2xl text-white">
            <Link to="/" onClick={closeMenu} className="text-slate-200 hover:text-[#EF4444] transition-colors">Home</Link>
            <Link to="/inventory" onClick={closeMenu} className="text-slate-200 hover:text-[#EF4444] transition-colors">Showroom</Link>
            <Link to="/sell" onClick={closeMenu} className="text-slate-200 hover:text-[#EF4444] transition-colors">Sell Your Car</Link>
            <Link to="/about" onClick={closeMenu} className="text-slate-200 hover:text-[#EF4444] transition-colors">About</Link>
            <a href="#contact" onClick={closeMenu} className="text-slate-200 hover:text-[#EF4444] transition-colors">Contact Us</a>
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer - Deep Red & Charcoal Theme */}
      <footer id="contact" className="bg-[#18080A] border-t border-[#DC2626]/30 text-slate-300 pt-24 pb-12 px-4 mt-20 relative overflow-hidden">
        {/* Ambient Subtle background red pulse */}
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#DC2626]/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-16 relative z-10 text-slate-300">
          <div className="space-y-6 md:col-span-1">
            <div 
              onClick={handleCopyrightClick}
              onTouchEnd={handleCopyrightTouch}
              role="button"
              tabIndex={0}
              title="JEET MOTORS VASHI"
              className="flex items-center inline-flex mb-4 secret-tap-trigger select-none cursor-pointer group"
            >
              {siteConfig.logo ? (
                <img 
                  src={siteConfig.logo} 
                  alt="JEET MOTORS VASHI" 
                  className="h-10 w-auto object-contain mr-3 max-w-[180px]" 
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}
                />
              ) : null}
              <div className={`${siteConfig.logo ? 'hidden' : 'flex'} flex-col items-start nv-logo-text`}>
                <h1 className="text-xl font-serif tracking-widest leading-none font-black uppercase text-white group-hover:text-red-400 transition-colors">
                  JEET MOTORS VASHI
                </h1>
                <p className="text-[9px] uppercase tracking-[0.4em] text-red-400 font-mono mt-1.5 font-bold">PREMIUM DEALERSHIP</p>
              </div>
            </div>
            <p className="text-sm tracking-wide leading-relaxed text-slate-300 font-light">
              Quality Vehicles. Honest Deals. Complete Peace Of Mind.<br/>
              JEET MOTORS VASHI is a premium pre-owned car dealership dedicated to providing quality inspected vehicles, transparent transactions and a hassle-free buying experience in Vashi.
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-white font-serif tracking-wider text-xs font-semibold uppercase border-b border-red-900/60 pb-2">Quick Links</h3>
            <ul className="space-y-3.5 text-xs tracking-widest uppercase font-semibold font-mono text-slate-300">
              <li><Link to="/inventory" className="hover:text-white transition-colors duration-300">Browse Collection</Link></li>
              <li><Link to="/sell" className="hover:text-white transition-colors duration-300">Sell Your Car</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors duration-300">About Us</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-white font-serif tracking-wider text-xs font-semibold uppercase border-b border-red-900/60 pb-2">Support Info</h3>
            <ul className="space-y-4 text-sm tracking-wide text-slate-300 font-light">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-[#EF4444] mr-3 shrink-0 mt-1" />
                <a href="https://www.google.com/maps/search/?api=1&query=JEET+MOTORS+VASHI+Vashi" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-300 leading-relaxed font-light text-slate-300">
                  Sector 19D, Vashi, Navi Mumbai, Maharashtra 400703
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-[#EF4444] mr-3 shrink-0" />
                <a href="tel:+919152331313" className="hover:text-white transition-colors duration-300 font-mono">+91 91523 31313</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-[#EF4444] mr-3 shrink-0" />
                <a href="mailto:jeetmotorsvashi@gmail.com" className="hover:text-white transition-colors duration-300 font-mono font-bold">jeetmotorsvashi@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="container mx-auto max-w-7xl mt-20 pt-8 border-t border-red-950 text-[10px] tracking-widest uppercase text-slate-400 flex flex-col md:flex-row justify-between items-center font-mono font-semibold">
          <p 
            onClick={handleCopyrightClick}
            onTouchEnd={handleCopyrightTouch}
            role="button"
            tabIndex={0}
            aria-label="Dealer Console Access / Copyright"
            className="select-none text-slate-400 cursor-pointer secret-tap-trigger hover:text-white outline-none active:text-white transition-colors py-2 px-1 inline-block -my-2"
          >
            &copy; 2019 JEET MOTORS VASHI. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-slate-400">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white flex items-center">Terms</a>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}
