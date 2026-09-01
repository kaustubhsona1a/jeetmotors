import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Banknote, FileText, Star, MapPin, Phone, Car, Gauge, Fuel, Cog, Settings2, Compass, ExternalLink, Instagram, Video, ChevronDown } from 'lucide-react';
import { formatPrice, MOCK_REVIEWS } from '../data/mockData';
import { useVehicles } from '../context/VehicleContext';
import { Helmet } from 'react-helmet-async';
import { CyberButton } from '../components/CyberButton';

const CARD_THEMES = [
  {
    glow: "hover:border-white/50 hover:shadow-lg hover:shadow-white/5",
    textHover: "group-hover:text-white",
    price: "text-white",
    badge: "text-white border-white/20 bg-white/10 shadow-sm backdrop-blur-md",
    btn: "group-hover:border-white group-hover:text-zinc-950 group-hover:bg-white group-hover:shadow-sm",
    icon: "text-white",
    border: "border-white/10 hover:border-white/30"
  },
  {
    glow: "hover:border-zinc-300/50 hover:shadow-lg hover:shadow-zinc-300/5",
    textHover: "group-hover:text-zinc-200",
    price: "text-white",
    badge: "text-zinc-300 border-zinc-300/20 bg-white/10 shadow-sm backdrop-blur-md",
    btn: "group-hover:border-zinc-300 group-hover:text-zinc-950 group-hover:bg-zinc-200 group-hover:shadow-sm",
    icon: "text-zinc-300",
    border: "border-white/10 hover:border-zinc-300/30"
  },
  {
    glow: "hover:border-zinc-400/50 hover:shadow-lg hover:shadow-zinc-400/5",
    textHover: "group-hover:text-zinc-300",
    price: "text-white",
    badge: "text-zinc-400 border-zinc-400/20 bg-white/10 shadow-sm backdrop-blur-md",
    btn: "group-hover:border-zinc-400 group-hover:text-zinc-950 group-hover:bg-zinc-300 group-hover:shadow-sm",
    icon: "text-zinc-400",
    border: "border-white/10 hover:border-zinc-400/30"
  },
  {
    glow: "hover:border-zinc-500/50 hover:shadow-lg hover:shadow-zinc-500/5",
    textHover: "group-hover:text-zinc-400",
    price: "text-white",
    badge: "text-zinc-500 border-zinc-500/20 bg-white/10 shadow-sm backdrop-blur-md",
    btn: "group-hover:border-zinc-500 group-hover:text-zinc-950 group-hover:bg-zinc-400 group-hover:shadow-sm",
    icon: "text-zinc-500",
    border: "border-white/10 hover:border-zinc-500/30"
  }
];

export default function Home() {
  const { vehicles, siteConfig, loading } = useVehicles();
  const featuredCars = vehicles.filter(v => v.status === 'Available').slice(0, 3);
  
  const siteUrl = "https://instagram.com/jeetmotorsvashi";
  const defaultDesc = "JEET MOTORS VASHI | Explore premium pre-owned vehicles at Vashi's premier dealership. Quality inventory, transparent pricing and a trustworthy buying experience.";

  return (
    <div className="flex flex-col min-h-screen bg-transparent text-[#F9FAFB] font-sans">
      <Helmet>
        <title>JEET MOTORS VASHI | Premium Pre-Owned Cars Vashi, Navi Mumbai</title>
        <meta name="description" content={defaultDesc} />
        <meta property="og:title" content="JEET MOTORS VASHI | Premium Pre-Owned Cars Vashi, Navi Mumbai" />
        <meta property="og:description" content={defaultDesc} />
        <meta property="og:image" content={siteConfig.homeHeroImage || '/jmlaptop.png'} />
        <meta property="og:url" content={siteUrl} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      {/* Hero Space - Styled with quick action buttons using Dark & Crimson dealership style */}
      <section className="relative min-h-[80svh] min-h-[80vh] sm:min-h-[85vh] lg:min-h-[88vh] flex flex-col items-start justify-end pb-12 sm:pb-24 lg:pb-32 overflow-hidden px-6 sm:px-12 z-20 pb-[calc(3rem+env(safe-area-inset-bottom,0px))]">
        <div className="max-w-7xl mx-auto flex flex-col items-start justify-center w-full">
          
          <div className="relative z-30 flex flex-wrap items-center justify-start gap-3 sm:gap-4 w-full pl-8 sm:pl-20 md:pl-32 mt-10 sm:mt-16">
            <CyberButton to="/inventory" size="md" variant="primary">
              Explore Collection
            </CyberButton>

            <CyberButton to="/sell" size="md" variant="secondary">
              Sell Your Car
            </CyberButton>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="pt-20 pb-12 sm:py-16 bg-transparent relative z-10">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-left max-w-3xl mb-8 sm:mb-12">
            <span className="cyber-badge mb-3">Certified Quality Standards</span>
            <h2 className="cyber-heading text-2xl sm:text-3xl mt-1">Uncompromising Assurance</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: ShieldCheck, title: "Rigorous Checks", desc: "Multi-point mechanical, structural, and aesthetic certification on every vehicle." },
              { icon: Banknote, title: "Transparent Pricing", desc: "Upfront, fair market pricing with zero hidden fees or sales pressure." },
              { icon: Car, title: "Custom Financing", desc: "Tailored auto loan packages from leading premium banking partners." },
              { icon: FileText, title: "Pristine Transfer", desc: "Complete hassle-free management of RTO transfers and ownership paperwork." }
            ].map((feature, i) => (
              <div key={i} className="group cyber-card p-5 flex flex-col items-start text-left">
                <div className="w-10 h-10 bg-slate-950 border border-red-900/60 group-hover:border-[#DC2626] transition-all duration-300 flex items-center justify-center mb-4 rounded-lg shadow-inner">
                  <feature.icon className="w-5 h-5 text-[#EF4444]" />
                </div>
                <h3 className="text-xs font-bold tracking-widest text-white mb-2 uppercase font-mono">{feature.title}</h3>
                <p className="text-slate-300 text-xs leading-relaxed font-light">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="pt-4 sm:pt-8 pb-16 sm:pb-24 bg-transparent animate-fade-in relative z-10">
         <div className="container mx-auto max-w-7xl px-4">
           <div className="text-left mb-10 sm:mb-16">
             <span className="cyber-badge mb-3">Client Endorsements</span>
             <h2 className="cyber-heading text-2xl sm:text-3xl mt-1">Client Testimonials</h2>
             <div className="w-16 sm:w-24 h-[2px] bg-[#DC2626] mt-3 sm:mt-4"></div>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
             {MOCK_REVIEWS.map((review) => {
              return (
                <div key={review.id} className="cyber-card p-5 sm:p-8 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex mb-3 sm:mb-6 space-x-1">
                      {[...Array(review.rating)].map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current text-amber-400" />
                      ))}
                    </div>
                    <p className="text-slate-300 italic text-xs sm:text-sm md:text-base leading-relaxed mb-4 sm:mb-8 flex-grow">"{review.text}"</p>
                  </div>
                  <div className="border-t border-slate-800 pt-3.5 sm:pt-5 flex justify-between items-center font-mono">
                    <div>
                      <p className="font-sans font-bold text-white uppercase tracking-wider text-xs mb-1">{review.name}</p>
                      <p className="text-[10px] text-slate-400 tracking-wider">{review.date}</p>
                    </div>
                    <span className="text-[9px] sm:text-[10px] bg-[#DC2626]/20 text-[#EF4444] font-bold px-2 py-0.5 rounded border border-[#DC2626]/40 font-mono">Verified</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 sm:mt-16 flex justify-center">
            <a 
              href="https://share.google/lolTXlsqZR1EaCrGJ" 
              target="_blank" 
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 sm:gap-6 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#DC2626] hover:bg-[#B91C1C] text-white rounded-full text-[11px] sm:text-xs font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase font-mono transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-xl max-w-md w-full sm:w-auto"
            >
              <div className="flex items-center gap-2.5 sm:gap-3">
                <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current text-white" />
                <span>Write or View Google Reviews</span>
              </div>
              <span className="text-sm font-light transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </a>
          </div>

        </div>
      </section>

      {/* Instagram Reels Showcase Section */}
      {siteConfig.instagramReels && siteConfig.instagramReels.length > 0 && (
        <section className="py-20 bg-transparent relative z-10 border-t border-red-900/40">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <span className="cyber-badge mb-3">Social Showcase</span>
              <h2 className="cyber-heading text-2xl sm:text-3xl mt-1">Featured Instagram Highlights</h2>
              <p className="text-slate-300 text-xs mt-3 uppercase tracking-wider font-mono">
                Interactive video reels direct from our linked{" "}
                <a 
                  href="https://www.instagram.com/jeetmotorsvashi/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-[#EF4444] underline hover:text-white transition-all font-bold"
                >
                  @jeetmotorsvashi
                </a>{" "}
                channel
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center items-stretch">
              {siteConfig.instagramReels.map((url, idx) => {
                const match = url.match(/(?:\/p\/|\/reel\/|\/tv\/)([A-Za-z0-9_-]+)/);
                const reelId = match ? match[1] : null;
                
                if (!reelId) return null;

                return (
                  <div key={idx} className="cyber-card p-4 flex flex-col justify-between">
                    <div className="relative w-full aspect-[9/16] rounded overflow-hidden bg-[#0B0F17] border border-red-900/30">
                      <iframe 
                        src={`https://www.instagram.com/reel/${reelId}/embed`}
                        className="absolute inset-0 w-full h-full border-0 rounded"
                        allowtransparency="true"
                        allow="encrypted-media"
                        scrolling="no"
                      />
                    </div>
                    <div className="mt-4 pt-3 border-t border-red-900/40 flex items-center justify-between font-mono text-[9px] text-slate-400 uppercase tracking-widest px-1">
                      <span className="flex items-center gap-1.5"><Video className="w-3.5 h-3.5 text-[#EF4444]" /> Reel #{idx + 1}</span>
                      <a href={url} target="_blank" rel="noreferrer" className="text-[#EF4444] hover:text-white flex items-center gap-1 font-bold transition-colors">
                        PLAY ON APP <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-20 flex flex-col justify-center items-center bg-transparent border-t border-red-900/40 relative overflow-hidden z-10">
        <div className="w-full max-w-4xl flex flex-col justify-center px-6 text-center relative z-10">
          <span className="cyber-badge mb-3">Our Showroom</span>
          <h2 className="cyber-heading text-2xl sm:text-4xl md:text-5xl mt-1 mb-12">Visit Us In-Person</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            <div className="cyber-card p-8 flex flex-col items-center text-center text-white">
              <div className="bg-[#DC2626]/20 p-4 rounded-full mb-5 border border-[#DC2626]/40">
                <MapPin className="w-7 h-7 text-[#EF4444]" />
              </div>
              <h3 className="cyber-heading text-xs uppercase mb-3 text-[#EF4444]">Showroom Address</h3>
              <p className="text-slate-300 text-sm leading-relaxed tracking-wide font-light">
                Sector 19D, Vashi,<br/>
                Navi Mumbai, Maharashtra 400703
              </p>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=JEET+MOTORS+VASHI+Vashi" 
                target="_blank" 
                rel="noreferrer" 
                className="mt-6 text-[#EF4444] hover:text-white text-xs tracking-widest uppercase font-mono border-b border-[#DC2626] pb-1 transition-all inline-flex items-center gap-2 font-bold"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            
            <div className="cyber-card p-8 flex flex-col items-center text-center text-white">
              <div className="bg-[#DC2626]/20 p-4 rounded-full mb-5 border border-[#DC2626]/40">
                <Phone className="w-7 h-7 text-[#EF4444]" />
              </div>
              <h3 className="cyber-heading text-xs uppercase mb-3 text-[#EF4444]">Contact Us</h3>
              <a href="tel:+919152331313" className="text-white text-xl sm:text-2xl tracking-wide hover:text-[#EF4444] transition-all font-mono font-bold my-auto">+91 91523 31313</a>
              <a 
                href="tel:+919152331313" 
                className="mt-6 text-[#EF4444] hover:text-white text-xs tracking-widest uppercase font-mono border-b border-[#DC2626] pb-1 transition-all font-bold"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
