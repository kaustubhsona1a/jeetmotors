import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data/mockData';
import { Search, Filter, Car, Gauge, Fuel, Cog, Instagram } from 'lucide-react';
import { useVehicles } from '../context/VehicleContext';

export default function Inventory() {
  const { vehicles, loading } = useVehicles();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  
  const BUDGET_OPTIONS = [
    1000000,  // Below 10L
    1500000,  // Under 15L
    2000000,  // Under 20L
    2500000,  // Under 25L
    3000000,  // Under 30L
    3500000,  // Under 35L
    4000500,  // Under 40L
    4500000,  // Under 45L
    5000000,  // Under 50L
    100000000 // 50 Lakh+ / Any
  ];
  const [budgetIndex, setBudgetIndex] = useState(BUDGET_OPTIONS.length - 1);
  const [minYear, setMinYear] = useState<number | null>(null);
  const [selectedOwners, setSelectedOwners] = useState<string[]>([]);
  const [selectedTransmissions, setSelectedTransmissions] = useState<string[]>([]);
  const [maxMileage, setMaxMileage] = useState<number | null>(null);
  const [selectedFuelTypes, setSelectedFuelTypes] = useState<string[]>([]);
  
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const availableYears = useMemo(() => {
    const years = vehicles.map(v => typeof v.year === 'number' ? v.year : Number(v.year)).filter(y => Boolean(y) && !isNaN(y));
    if (years.length === 0) return { min: 2012, max: new Date().getFullYear() };
    return {
      min: Math.min(...years, 2015),
      max: Math.max(...years, new Date().getFullYear())
    };
  }, [vehicles]);

  const filteredCars = useMemo(() => {
    let result = vehicles.filter(car => car.status === 'Available');
    
    // Search filter
    if (searchTerm) {
      result = result.filter(car => 
        car.make.toLowerCase().includes(searchTerm.toLowerCase()) || 
        car.model.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Budget filter
    if (budgetIndex < BUDGET_OPTIONS.length - 1) {
      const currentMaxBudget = BUDGET_OPTIONS[budgetIndex];
      result = result.filter(car => car.price <= currentMaxBudget);
    }

    // Min Year filter
    if (minYear !== null) {
      result = result.filter(car => Number(car.year) >= minYear);
    }

    // Owners filter
    if (selectedOwners.length > 0) {
      result = result.filter(car => {
        if (!car.ownership) return false;
        const carStr = car.ownership.toLowerCase().trim();
        return selectedOwners.some(sel => {
          const selStr = sel.toLowerCase().trim();
          const selShort = selStr.replace(' owner', '').trim();
          const carShort = carStr.replace(' owner', '').trim();
          return carStr === selStr || carShort === selShort || carStr.includes(selShort) || selStr.includes(carShort);
        });
      });
    }

    // Transmission filter
    if (selectedTransmissions.length > 0) {
      result = result.filter(car => selectedTransmissions.includes(car.transmission));
    }

    // Mileage filter
    if (maxMileage !== null) {
      result = result.filter(car => car.mileage <= maxMileage);
    }
    
    // Fuel type filter
    if (selectedFuelTypes.length > 0) {
      result = result.filter(car => selectedFuelTypes.includes(car.fuelType));
    }
    
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'mileage') {
      result.sort((a, b) => a.mileage - b.mileage);
    } else if (sortBy === 'year-newest') {
      result.sort((a, b) => Number(b.year) - Number(a.year));
    } else if (sortBy === 'year-oldest') {
      result.sort((a, b) => Number(a.year) - Number(b.year));
    }
    
    return result;
  }, [vehicles, searchTerm, sortBy, budgetIndex, minYear, selectedOwners, selectedTransmissions, maxMileage, selectedFuelTypes]);

  const toggleOwner = (owner: string) => {
    setSelectedOwners(prev => prev.includes(owner) ? prev.filter(o => o !== owner) : [...prev, owner]);
  };

  const toggleTransmission = (transmission: string) => {
    setSelectedTransmissions(prev => prev.includes(transmission) ? prev.filter(t => t !== transmission) : [...prev, transmission]);
  };

  const toggleFuel = (fuel: string) => {
    setSelectedFuelTypes(prev => prev.includes(fuel) ? prev.filter(f => f !== fuel) : [...prev, fuel]);
  };

  const resetFilters = () => {
    setBudgetIndex(BUDGET_OPTIONS.length - 1);
    setMinYear(null);
    setSelectedOwners([]);
    setSelectedTransmissions([]);
    setMaxMileage(null);
    setSelectedFuelTypes([]);
    setSearchTerm('');
    setSortBy('newest');
  };

  const ALL_OWNERS = ['1st Owner', '2nd Owner', '3rd Owner', '4th+ Owner', '1st', '2nd', '3rd', '4th+']; // Match formats
  const ALL_TRANSMISSIONS = ['Automatic', 'Manual'];
  const ALL_FUELS = ['Petrol', 'Diesel', 'Hybrid', 'Electric', 'CNG'];

  return (
    <div className="min-h-screen bg-transparent text-[#F9FAFB] py-12 font-sans z-10 relative">
      <div className="container mx-auto max-w-7xl px-4">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 cyber-card p-5 sm:p-8">
          <div>
            <h1 className="cyber-heading text-xl sm:text-3xl md:text-4xl uppercase leading-tight">Curated Collection</h1>
            <p className="text-slate-400 mt-2 tracking-widest uppercase text-[10px] font-mono font-bold">Explore <span className="text-[#EF4444] font-bold">{filteredCars.length}</span> Verified Motorcars in <span className="text-white font-semibold">Mumbai</span></p>
          </div>
          
          <div className="w-full md:w-auto font-mono text-xs">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="SEARCH BRAND OR MODEL..." 
                className="w-full pl-11 pr-4 py-3 md:py-3.5 cyber-input text-xs tracking-wider uppercase placeholder:text-slate-500 shadow-inner"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-6 font-mono">
          <button 
            onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
            className="cyber-card flex items-center justify-between w-full p-4 text-white font-bold tracking-wider text-xs uppercase"
          >
            <div className="flex items-center"><Filter className="w-4 h-4 mr-3 text-[#EF4444]" /> Filters and Sort</div>
            <span className="text-[10px] text-slate-400 lowercase">{isMobileFiltersOpen ? 'collapse' : 'expand'}</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Filters Sidebar */}
          <div className={`w-full lg:w-72 flex-shrink-0 ${isMobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="p-6 cyber-card sticky top-28">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-red-900/40">
                <h3 className="cyber-heading flex items-center text-xs font-mono"><Filter className="w-4 h-4 mr-2.5 text-[#EF4444]" /> Filters & Sort</h3>
                <button onClick={resetFilters} className="text-[10px] tracking-widest uppercase text-[#EF4444] hover:text-white transition-colors font-bold font-mono">Reset</button>
              </div>
              
              <div className="space-y-6 text-white">
                {/* Sort By */}
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-slate-400 mb-3 font-bold font-mono border-b border-slate-800 pb-1.5 flex items-center justify-between">
                    <span>Sort By</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-pulse"></span>
                  </h4>
                  <div className="relative">
                    <select 
                      className="w-full bg-[#1E293B] border border-slate-700 text-xs tracking-wider text-white uppercase rounded-xl px-4 py-3 outline-none focus:border-[#DC2626] transition-colors block shadow-inner font-mono cursor-pointer"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      <option value="newest" className="bg-[#111827] text-white">Newest Listings</option>
                      <option value="year-newest" className="bg-[#111827] text-white">Year: Newest First</option>
                      <option value="year-oldest" className="bg-[#111827] text-white">Year: Oldest First</option>
                      <option value="price-low" className="bg-[#111827] text-white">Price: Low to High</option>
                      <option value="price-high" className="bg-[#111827] text-white">Price: High to Low</option>
                      <option value="mileage" className="bg-[#111827] text-white">Mileage: Low to High</option>
                    </select>
                  </div>
                </div>

                {/* Model Year */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-[10px] uppercase tracking-wider text-slate-400 font-bold font-mono">Model Year</h4>
                    <span className="text-[11px] text-[#EF4444] tracking-wider font-bold font-mono">
                      {minYear === null ? 'Any Year' : `${minYear}+`}
                    </span>
                  </div>

                  {/* Year Quick Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {[
                      { label: 'All', val: null },
                      { label: '2018+', val: 2018 },
                      { label: '2020+', val: 2020 },
                      { label: '2022+', val: 2022 },
                      { label: '2023+', val: 2023 },
                    ].map((chip) => {
                      const isActive = minYear === chip.val;
                      return (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() => setMinYear(chip.val)}
                          className={`px-2.5 py-1 text-[10px] font-mono rounded-lg border transition-all ${
                            isActive
                              ? 'bg-[#DC2626] text-white border-[#DC2626] font-bold shadow-md'
                              : 'bg-[#1E293B] text-slate-300 border-slate-700 hover:border-[#DC2626] hover:text-white'
                          }`}
                        >
                          {chip.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Year Slider */}
                  <div className="px-1">
                    <input 
                      type="range" 
                      min={availableYears.min} 
                      max={availableYears.max} 
                      step="1"
                      value={minYear === null ? availableYears.min : minYear} 
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        if (val <= availableYears.min) {
                          setMinYear(null);
                        } else {
                          setMinYear(val);
                        }
                      }}
                      className="w-full accent-[#DC2626] h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] font-mono text-slate-400 mt-1 font-semibold">
                      <span>{availableYears.min}</span>
                      <span>{availableYears.max}</span>
                    </div>
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-[10px] uppercase tracking-wider text-slate-400 font-bold font-mono">Max Budget</h4>
                    <span className="text-[11px] text-[#EF4444] tracking-wider font-bold font-mono">
                      {budgetIndex === 0
                        ? 'Below ₹ 10 Lakh'
                        : budgetIndex === BUDGET_OPTIONS.length - 1
                          ? '50 Lakh+'
                          : `Under ₹ ${(BUDGET_OPTIONS[budgetIndex] / 100000).toFixed(0)} Lakh`}
                    </span>
                  </div>
                  <div className="px-1">
                    <input 
                      type="range" 
                      min="0" 
                      max={BUDGET_OPTIONS.length - 1} 
                      step="1"
                      value={budgetIndex} 
                      onChange={(e) => setBudgetIndex(parseInt(e.target.value))}
                      className="w-full accent-[#DC2626] h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                {/* Owners */}
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-slate-400 mb-3 font-bold font-mono border-b border-slate-800 pb-1.5 flex items-center justify-between">
                    <span>Ownership</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-pulse"></span>
                  </h4>
                  <div className="space-y-2.5">
                    {['1st Owner', '2nd Owner', '3rd Owner'].map(owner => {
                      const isSelected = selectedOwners.includes(owner);
                      return (
                        <label key={owner} className="flex items-center space-x-3 cursor-pointer group">
                          <div className={`relative flex items-center justify-center w-4 h-4 rounded border transition-colors ${isSelected ? 'border-[#DC2626] bg-[#DC2626]' : 'border-slate-700 group-hover:border-[#DC2626]'}`}>
                              <input 
                                type="checkbox" 
                                className="opacity-0 absolute inset-0 cursor-pointer" 
                                checked={isSelected}
                                onChange={() => {
                                  if (isSelected) {
                                    setSelectedOwners(prev => prev.filter(o => o !== owner));
                                  } else {
                                    setSelectedOwners(prev => [...prev, owner]);
                                  }
                                }}
                              />
                              {isSelected ? <div className="w-1.5 h-1.5 bg-white rounded-full"></div> : null}
                          </div>
                          <span className={`text-xs tracking-wide transition-colors ${isSelected ? 'text-white font-semibold' : 'text-slate-300 group-hover:text-white'}`}>{owner}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Transmission */}
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-slate-400 mb-3 font-bold font-mono border-b border-slate-800 pb-1.5 flex items-center justify-between">
                    <span>Transmission</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-pulse"></span>
                  </h4>
                  <div className="space-y-2.5">
                    {ALL_TRANSMISSIONS.map(trans => {
                      const isSelected = selectedTransmissions.includes(trans);
                      return (
                        <label key={trans} className="flex items-center space-x-3 cursor-pointer group">
                          <div className={`relative flex items-center justify-center w-4 h-4 rounded border transition-colors ${isSelected ? 'border-[#DC2626] bg-[#DC2626]' : 'border-slate-700 group-hover:border-[#DC2626]'}`}>
                              <input 
                                type="checkbox" 
                                className="opacity-0 absolute inset-0 cursor-pointer" 
                                checked={isSelected}
                                onChange={() => toggleTransmission(trans)}
                              />
                              {isSelected ? <div className="w-1.5 h-1.5 bg-white rounded-full"></div> : null}
                          </div>
                          <span className={`text-xs tracking-wide transition-colors ${isSelected ? 'text-white font-semibold' : 'text-slate-300 group-hover:text-white'}`}>{trans}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Mileage slider */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-[10px] uppercase tracking-wider text-slate-400 font-bold font-mono">Max Mileage</h4>
                    <span className="text-[11px] text-[#EF4444] tracking-wider font-semibold font-mono">
                      {maxMileage === null ? 'Any' : `${maxMileage.toLocaleString()} KM`}
                    </span>
                  </div>
                  <div className="px-1">
                    <input 
                      type="range" 
                      min="0" 
                      max="300000" 
                      step="5000"
                      value={maxMileage === null ? 300000 : maxMileage} 
                      onChange={(e) => setMaxMileage(parseInt(e.target.value))}
                      className="w-full accent-[#DC2626] h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                {/* Fuel Types */}
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-slate-400 mb-3 font-bold font-mono border-b border-slate-800 pb-1.5 flex items-center justify-between">
                    <span>Fuel Type</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-pulse"></span>
                  </h4>
                  <div className="space-y-2.5">
                    {ALL_FUELS.map(fuel => {
                      const isSelected = selectedFuelTypes.includes(fuel);
                      return (
                        <label key={fuel} className="flex items-center space-x-3 cursor-pointer group">
                          <div className={`relative flex items-center justify-center w-4 h-4 rounded border transition-colors ${isSelected ? 'border-[#DC2626] bg-[#DC2626]' : 'border-slate-700 group-hover:border-[#DC2626]'}`}>
                              <input 
                                type="checkbox" 
                                className="opacity-0 absolute inset-0 cursor-pointer" 
                                checked={isSelected}
                                onChange={() => toggleFuel(fuel)}
                              />
                              {isSelected ? <div className="w-1.5 h-1.5 bg-white rounded-full"></div> : null}
                          </div>
                          <span className={`text-xs tracking-wide transition-colors ${isSelected ? 'text-white font-semibold' : 'text-slate-300 group-hover:text-white'}`}>{fuel}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Listing Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {loading ? (
                [1, 2, 3, 4].map((num) => (
                  <div key={num} className="bg-[#111827]/85 border border-slate-800 rounded-2xl p-6 h-[460px] animate-pulse flex flex-col justify-between shadow-xl">
                    <div className="w-full h-56 bg-slate-800/60 rounded-xl mb-6"></div>
                    <div className="space-y-4 flex-grow">
                      <div className="h-6 w-2/3 bg-slate-800/60 rounded-md"></div>
                      <div className="h-4 w-1/3 bg-slate-800/60 rounded-md"></div>
                      <div className="h-5 w-1/2 bg-slate-800/60 rounded-md mt-4"></div>
                    </div>
                    <div className="h-10 w-full bg-slate-800/60 rounded-xl mt-6"></div>
                  </div>
                ))
              ) : filteredCars.length > 0 ? (
                filteredCars.map((car) => {
                  return (
                    <Link key={car.id} to={`/inventory/${car.id}`} className="group block h-full">
                      <div className="cyber-card flex flex-col h-full overflow-hidden hover:-translate-y-1.5 transition-all duration-300 ease-out">
                        <div className="relative aspect-[4/3] sm:aspect-video md:aspect-auto md:h-64 overflow-hidden bg-[#090C13]">
                          <img src={car.images?.[0] || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800"} alt={`${car.make} ${car.model}`} loading="lazy" className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.05]" />
                          <div className="absolute top-4 left-4 cyber-badge z-10">
                            <span className="cyber-badge-inner">{car.year}</span>
                          </div>
                          {car.instagramReel && (
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                window.open(car.instagramReel, '_blank', 'noopener,noreferrer');
                              }}
                              className="absolute top-4 right-4 bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white px-3 py-1 rounded text-[9px] font-bold tracking-widest font-mono shadow-md transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-1.5 z-10"
                            >
                              <Instagram className="w-3.5 h-3.5" /> WATCH REEL
                            </button>
                          )}
                        </div>
                        <div className="p-6 flex-grow flex flex-col justify-between text-white">
                          <div>
                            <div className="mb-3 text-left">
                              <h3 className="cyber-heading text-lg group-hover:text-[#EF4444] transition-colors mb-1">{car.make} <span className="font-light text-slate-300">{car.model}</span></h3>
                              <p className="text-[10px] tracking-[0.2em] uppercase text-slate-400 font-mono font-semibold">{car.variant}</p>
                            </div>
                            <div className="text-xl font-bold text-left text-[#EF4444] mb-4 pb-4 border-b border-red-900/30 font-serif">{formatPrice(car.price)}</div>
                          </div>
                          
                          <div>
                            <div className="flex flex-wrap justify-start gap-x-4 gap-y-2 text-xs font-semibold text-slate-300 mb-5 font-sans">
                              <div className="flex items-center"><Gauge className="w-3.5 h-3.5 mr-1 text-[#EF4444]" /> {car.mileage.toLocaleString()} KM</div>
                              <div className="flex items-center"><Fuel className="w-3.5 h-3.5 mr-1 text-[#EF4444]" /> {car.fuelType}</div>
                              <div className="flex items-center"><Cog className="w-3.5 h-3.5 mr-1 text-[#EF4444]" /> {car.transmission}</div>
                            </div>
                            
                            <div className="w-full uppercase tracking-widest text-white text-[10px] font-bold text-center py-2.5 bg-red-950/40 border border-red-900/60 group-hover:bg-[#DC2626] transition-all duration-300 rounded font-mono shadow-md">
                              Explore Specs & Registry ↗
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })
              ) : (
                <div className="col-span-full border border-slate-800 bg-[#111827]/85 backdrop-blur-md rounded-2xl py-16 px-6 text-center font-mono uppercase text-xs tracking-widest text-slate-400 shadow-xl">
                  No matching luxury vehicles found in the active showroom inventory.
                </div>
              )}
            </div>
            
            {filteredCars.length > 0 && (
              <div className="mt-16 flex justify-center border-t border-slate-800 pt-12">
                 <div className="flex items-center space-x-4">
                     <button className="px-5 py-2.5 border border-slate-800 rounded-xl text-slate-500 text-xs tracking-wider uppercase disabled:opacity-50 transition-colors font-bold font-mono" disabled>Previous</button>
                     <span className="text-slate-400 text-xs tracking-widest font-mono">1 / 1</span>
                     <button className="px-5 py-2.5 border border-slate-800 rounded-xl text-slate-500 text-xs tracking-wider uppercase disabled:opacity-50 transition-colors font-bold font-mono" disabled>Next</button>
                 </div>
              </div>
            )}
            
            {filteredCars.length === 0 && (
              <div className="text-center py-20 border border-slate-800 bg-[#111827]/85 rounded-2xl flex flex-col items-center shadow-xl">
                <div className="w-16 h-16 border border-slate-700 bg-[#1E293B] rounded-2xl flex items-center justify-center mb-4">
                  <Car className="w-6 h-6 text-[#EF4444]" />
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-1">No Motorcars Found</h3>
                <p className="text-slate-400 uppercase tracking-widest text-[9px] font-mono font-bold">Please refine your filter limits</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
