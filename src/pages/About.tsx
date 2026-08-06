import { Star, X, ChevronLeft, ChevronRight, Maximize2, MapPin, ShieldCheck, Sparkles, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useVehicles } from '../context/VehicleContext';
import { MOCK_REVIEWS } from '../data/mockData';
import React, { useState } from 'react';
import { CyberButton } from '../components/CyberButton';

export default function About() {
  const { siteConfig } = useVehicles();
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const deliveries = siteConfig.clientDeliveries || [];

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (deliveries.length === 0) return;
    setActivePhotoIndex((prev) => (prev !== null ? (prev + 1) % deliveries.length : 0));
  };

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (deliveries.length === 0) return;
    setActivePhotoIndex((prev) => (prev !== null ? (prev - 1 + deliveries.length) % deliveries.length : 0));
  };

  return (
    <div className="bg-transparent text-white font-sans min-h-screen">
      {/* Client Deliveries Section */}
      <section className="pt-28 pb-20 bg-transparent relative z-10">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-16 animate-fade-in cyber-card p-6 sm:p-10">
            <span className="cyber-badge mb-3">MOMENTS OF JOY</span>
            <h2 className="cyber-heading text-2xl sm:text-4xl md:text-5xl mt-1 mb-4">
              MEMORIES <span className="text-[#EF4444]">ON</span> THE <span className="text-white">ROAD</span>
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed font-light">
              Real, candid snapshots of happy keys and vehicle handovers outside our Vashi Showroom. Feel the trust we've built, one smile at a time!
            </p>
          </div>

          {/* Modern Cinematic Photo Wall */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-2">
            {deliveries.map((img, i) => {
              const captions = [
                "🔑 Milestone Handover",
                "✨ Premium Acquisition",
                "🚗 Driving Dream Home",
                "🌟 Exceptional Delivery",
                "❤️ Bespoke Client Celebration",
                "🔥 Pure Motoring Passion"
              ];

              const currentCaption = captions[i % captions.length];

              return (
                <div 
                  key={i} 
                  id={`patron-card-${i}`}
                  onClick={() => setActivePhotoIndex(i)}
                  className="group relative cyber-card p-4 hover:border-[#DC2626] transition-all duration-300 ease-out cursor-pointer flex flex-col justify-between"
                >
                  {/* Photo Canvas Frame with Zoom Effect */}
                  <div className="relative overflow-hidden rounded bg-slate-950 aspect-[4/3] w-full border border-red-900/30">
                    <img 
                      src={img} 
                      alt={`Client Delivery ${i + 1}`} 
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out"
                      onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800" }}
                    />
                    
                    {/* Minimal styled DELIVERED badge */}
                    <div className="absolute top-3 right-3 bg-[#DC2626] text-white font-mono text-[9px] font-bold tracking-wider uppercase px-2.5 py-1 rounded shadow-sm select-none border border-red-500/40">
                      ✓ DELIVERED
                    </div>
                  </div>

                  {/* Sleek Metadata & Caption */}
                  <div className="pt-4 px-1 flex flex-col justify-between flex-grow">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 font-semibold tracking-widest uppercase block mb-1">
                        PATRON ARCHIVE #{i + 1}
                      </span>
                      <p className="font-mono text-white text-xs sm:text-sm font-bold tracking-wide select-none uppercase">
                        {currentCaption}
                      </p>
                    </div>

                    {/* Modern Clean Tag Footer */}
                    <div className="mt-4 pt-3 border-t border-red-900/40 flex justify-between items-center text-[10px] font-mono text-slate-400 select-none">
                      <span>ESTD. 2019</span>
                      <span className="text-[#EF4444] font-bold">VASHI, NAVI MUMBAI</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* Modern Cinematic Lightbox Modal */}
      {activePhotoIndex !== null && (
        <div 
          id="patron-lightbox-backdrop"
          onClick={() => setActivePhotoIndex(null)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 backdrop-blur-xl animate-fade-in p-4 md:p-8"
        >
          {/* Top Control Bar */}
          <div className="absolute top-5 inset-x-0 px-6 flex justify-between items-center text-zinc-400 font-mono text-xs z-10 max-w-7xl mx-auto">
            <div>
              <span className="text-white font-bold">JEET MOTORS VASHI</span>
              <span className="mx-2 font-light">|</span>
              <span>PATRON ARCHIVE {activePhotoIndex + 1} OF {deliveries.length}</span>
            </div>
            
            <button 
              onClick={() => setActivePhotoIndex(null)}
              className="p-3 bg-zinc-900 border border-white/5 rounded-full text-zinc-400 hover:text-white hover:border-white transition-all flex items-center justify-center cursor-pointer shadow-lg hover:scale-105"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Visual Centerpiece */}
          <div className="relative w-full max-w-5xl aspect-[16/10] md:max-h-[70vh] flex items-center justify-center group/lightbox my-auto">
            <button
              onClick={handlePrevPhoto}
              className="absolute left-4 p-4 rounded-2xl bg-black/60 border border-white/10 hover:border-white hover:bg-black/90 text-white transition-all transform -translate-x-12 opacity-0 group-hover/lightbox:translate-x-0 group-hover/lightbox:opacity-100 z-20 cursor-pointer hidden md:flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img 
              src={deliveries[activePhotoIndex]} 
              alt="Immersive Celebration"
              onClick={(e) => e.stopPropagation()}
              className="w-full h-full max-h-[70vh] object-contain rounded-2xl border border-white/5 shadow-2xl animate-scale-up"
              onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format=crop&q=80&w=800" }}
            />

            <button
              onClick={handleNextPhoto}
              className="absolute right-4 p-4 rounded-2xl bg-black/60 border border-white/10 hover:border-white hover:bg-black/90 text-white transition-all transform translate-x-12 opacity-0 group-hover/lightbox:translate-x-0 group-hover/lightbox:opacity-100 z-20 cursor-pointer hidden md:flex items-center justify-center"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Fast-Tapper Overlay controls */}
          <div className="flex md:hidden gap-6 mt-4 z-10">
            <button
               onClick={handlePrevPhoto}
               className="px-6 py-3 rounded-xl bg-zinc-900 border border-white/5 text-white text-xs font-mono font-bold uppercase tracking-wider"
            >
              PREV ARCHIVE
            </button>
            <button
               onClick={handleNextPhoto}
               className="px-6 py-3 rounded-xl bg-zinc-900 border border-white/5 text-white text-xs font-mono font-bold uppercase tracking-wider"
            >
              NEXT ARCHIVE
            </button>
          </div>

          {/* Informational Footer */}
          <div className="mt-6 text-center max-w-xl z-10 px-4">
            <p className="text-[#EF4444] font-mono text-[10px] tracking-[0.3em] uppercase font-bold">VASHI NAVI MUMBAI DELIVERIES</p>
            <h4 className="text-white font-serif text-xl font-bold mt-1">Acquisition Milestone Celebration</h4>
            <p className="text-zinc-400 text-xs mt-2 font-light leading-relaxed">
              Every photograph is a direct capture of an esteemed patron receiving delivery of their handpicked, verified vehicle from JEET MOTORS VASHI in Sector 19D, Vashi, Navi Mumbai.
            </p>
          </div>
        </div>
      )}

      {/* Our Heritage & Core Pillars Section */}
      <section className="py-20 bg-transparent border-t border-red-900/40 relative z-10">
        <div className="container mx-auto max-w-7xl px-4">
          {/* Main Story Header */}
          <div className="mb-14 animate-fade-in text-center lg:text-left max-w-3xl">
            <span className="cyber-badge mb-3">OUR FOUNDING STORY</span>
            <h2 className="cyber-heading text-2xl sm:text-4xl md:text-5xl mt-1 uppercase">
              REDEFINING THE <span className="text-[#EF4444]">AUTOMOBILE</span> JOURNEY
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-10 text-left animate-fade-in">
              <div className="border-l-4 border-[#DC2626] pl-6 md:pl-8 space-y-4">
                <p className="text-lg md:text-xl text-white font-serif leading-relaxed italic font-medium">
                  "JEET MOTORS VASHI was established in 2019 with one clear vision—to make buying a car an experience people genuinely enjoy and trust."
                </p>
              </div>

              <div className="space-y-6 text-slate-300 font-light text-base md:text-lg leading-relaxed">
                <p>
                  Having worked closely with leading automobile brands, we realized that customers deserved better. Better prices than conventional showrooms, shorter waiting periods, honest guidance, and a process that felt effortless from start to finish.
                </p>
                <p className="font-serif text-white text-lg tracking-wide italic py-2">
                  That's how JEET MOTORS VASHI began.
                </p>
                <p>
                  Over the years, we've had the privilege of helping hundreds of customers drive home their new cars with confidence. As our journey grew, so did our commitment. Today, alongside new cars, we also specialize in carefully selected pre-owned vehicles that meet the same standards we'd expect for ourselves. Every car is thoroughly inspected, impeccably maintained, and chosen for its quality, reliability, and value.
                </p>
                <p>
                  To us, a car is never just a transaction. It's someone's first car, a family upgrade, a lifelong dream, or the beginning of a new chapter. We believe those moments deserve honesty, attention to detail, and an experience that feels personal.
                </p>
              </div>

              {/* Bold Closing Philosophy Banner */}
              <div className="cyber-card p-8 relative overflow-hidden">
                <div className="relative z-10 space-y-3">
                  <span className="font-mono text-[10px] text-[#EF4444] font-bold uppercase tracking-wider block">OUR FOCUS</span>
                  <p className="text-slate-300 font-light text-base leading-relaxed">
                    From your first conversation with us to the moment we hand over the keys, our focus remains the same—to make the entire journey smooth, transparent, and memorable.
                  </p>
                  <p className="text-white font-serif text-xl md:text-2xl font-bold tracking-tight pt-2">
                    At JEET MOTORS VASHI, we're not here to sell you a car. We're here to help you find the right one.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Panel: Founders & Pillars Grid */}
            <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-32">
              {/* Pillars Box */}
              <div className="cyber-card p-8 space-y-6">
                <h3 className="cyber-heading text-sm sm:text-base border-b border-red-900/40 pb-4">
                  The JEET MOTORS VASHI Standard
                </h3>

                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded bg-slate-950 border border-red-900/40 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4 text-[#EF4444]" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-xs uppercase tracking-wider font-mono">Elite Network</h4>
                      <p className="text-slate-300 text-xs font-light mt-1 leading-relaxed">
                        Extensive industry connections and insider knowledge to secure exceptional pricing and swift delivery.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded bg-slate-950 border border-red-900/40 flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-[#EF4444]" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-xs uppercase tracking-wider font-mono">Careful Curation</h4>
                      <p className="text-slate-300 text-xs font-light mt-1 leading-relaxed">
                        Pre-owned cars vetted to the same rigorous standards we would expect for our personal vehicles.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-transparent border-t border-red-900/40 font-sans relative z-10">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-14">
            <span className="cyber-badge mb-3">Unbiased Endorsements</span>
            <h2 className="cyber-heading text-2xl sm:text-3xl md:text-4xl mt-1 mb-3">Google Business Ratings</h2>
            <p className="text-slate-400 text-xs max-w-2xl mx-auto tracking-widest font-mono text-[10px] uppercase font-bold">
              Direct verification from our esteemed client community across Navi Mumbai.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_REVIEWS.map((review, i) => {
              return (
                <div key={i} className="cyber-card p-6 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex gap-1">
                        {[...Array(review.rating)].map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-current text-amber-500" />
                        ))}
                      </div>
                    </div>
                    <p className="text-slate-300 text-xs sm:text-sm font-light italic leading-relaxed mb-6">"{review.text}"</p>
                  </div>
                  <div className="flex items-center pt-4 border-t border-red-900/40 gap-4 font-mono">
                    <div className="w-9 h-9 rounded flex items-center justify-center font-bold text-sm border border-red-900/50 bg-slate-950 text-[#EF4444]">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-xs uppercase tracking-wider">{review.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">{review.date}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 flex justify-center">
            <a 
              href="https://share.google/lolTXlsqZR1EaCrGJ" 
              target="_blank" 
              rel="noreferrer"
              className="group flex items-center justify-between gap-6 px-8 py-4 bg-[#DC2626] hover:bg-[#B91C1C] text-white rounded-full text-xs font-bold tracking-[0.2em] uppercase font-mono transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-md max-w-md w-full sm:w-auto"
            >
              <div className="flex items-center gap-3">
                <Star className="w-4 h-4 fill-current text-white" />
                <span>Write or View Google Reviews</span>
              </div>
              <span className="text-sm font-light transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </a>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-transparent text-left border-t border-red-900/40 relative z-10 animate-fade-in overflow-hidden">
        <div className="container mx-auto max-w-4xl px-6 relative z-10">
          <span className="cyber-badge mb-3">Visit Our Showroom</span>
          <h2 className="cyber-heading text-2xl md:text-3xl mt-1 mb-4">Experience Ultimate Procurement</h2>
          <p className="text-slate-300 mb-8 font-light tracking-wide text-base">We welcome you to our Vashi showroom to inspect our pristine stock in person.</p>
          <div className="flex flex-wrap gap-4 justify-start">
            <CyberButton to="/inventory" size="md" variant="primary">
              Browse Collection
            </CyberButton>
            <CyberButton href="/#contact" size="md" variant="secondary">
              Contact Our Team
            </CyberButton>
          </div>
        </div>
      </section>
    </div>
  );
}

