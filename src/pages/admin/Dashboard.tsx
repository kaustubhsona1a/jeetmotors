import { Car, TrendingUp, Plus, List, Settings, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useVehicles } from '../../context/VehicleContext';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const { vehicles, leads, migrateLocalStorage } = useVehicles();

  const activeCars = vehicles.filter(v => v.status === 'Available').length;
  const soldCars = vehicles.filter(v => v.status === 'Sold').length;
  const totalCars = vehicles.length;

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <span className="cyber-badge mb-2.5">Console Overview</span>
        <h1 className="cyber-heading text-2xl sm:text-3xl mt-1">
          DEALER DASHBOARD
        </h1>
        <p className="text-slate-400 text-xs mt-1.5 font-mono uppercase tracking-wider">
          Direct management console for showroom vehicle listings and studio site settings.
        </p>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#EF4444] mb-3 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]"></span>
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Upload Car */}
          <Link
            to="/dealer-management/inventory/add"
            className="group cyber-card p-6 flex flex-col justify-between h-full hover:border-[#EF4444] transition-all duration-300"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-red-950/40 border border-red-500/30 flex items-center justify-center mb-5 group-hover:bg-[#DC2626] group-hover:text-white transition-all shadow-[0_0_12px_rgba(220,38,38,0.2)]">
                <Plus className="w-5 h-5 text-[#EF4444] group-hover:text-white transition-colors" />
              </div>
              <h3 className="cyber-heading text-sm sm:text-base tracking-wider mb-1.5">
                UPLOAD CAR
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed font-sans font-light">
                Add a new vehicle with specs, pricing, features, and high-res photos.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-red-900/30 flex items-center text-[10px] font-mono font-bold uppercase tracking-widest text-slate-300 group-hover:text-[#EF4444] transition-colors">
              <span>ADD VEHICLE</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* View Inventory */}
          <Link
            to="/dealer-management/inventory"
            className="group cyber-card p-6 flex flex-col justify-between h-full hover:border-[#EF4444] transition-all duration-300"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-red-950/40 border border-red-500/30 flex items-center justify-center mb-5 group-hover:bg-[#DC2626] group-hover:text-white transition-all shadow-[0_0_12px_rgba(220,38,38,0.2)]">
                <List className="w-5 h-5 text-[#EF4444] group-hover:text-white transition-colors" />
              </div>
              <h3 className="cyber-heading text-sm sm:text-base tracking-wider mb-1.5">
                VIEW INVENTORY
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed font-sans font-light">
                Browse, edit details, modify pricing, update status, or remove vehicles.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-red-900/30 flex items-center text-[10px] font-mono font-bold uppercase tracking-widest text-slate-300 group-hover:text-[#EF4444] transition-colors">
              <span>MANAGE LIST</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Site Settings */}
          <Link
            to="/dealer-management/settings"
            className="group cyber-card p-6 flex flex-col justify-between h-full hover:border-[#EF4444] transition-all duration-300"
          >
            <div>
              <div className="w-10 h-10 rounded-lg bg-red-950/40 border border-red-500/30 flex items-center justify-center mb-5 group-hover:bg-[#DC2626] group-hover:text-white transition-all shadow-[0_0_12px_rgba(220,38,38,0.2)]">
                <Settings className="w-5 h-5 text-[#EF4444] group-hover:text-white transition-colors" />
              </div>
              <h3 className="cyber-heading text-sm sm:text-base tracking-wider mb-1.5">
                SITE SETTINGS
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed font-sans font-light">
                Upload cover photos, mobile hero backdrops, client delivery wall & logo.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-red-900/30 flex items-center text-[10px] font-mono font-bold uppercase tracking-widest text-slate-300 group-hover:text-[#EF4444] transition-colors">
              <span>EDIT SETTINGS</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>

      {/* Inventory Summary */}
      <div>
        <h2 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#EF4444] mb-3 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]"></span>
          Inventory Summary
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="cyber-card p-5 flex items-center">
            <div className="bg-emerald-950/40 w-11 h-11 rounded-lg flex items-center justify-center mr-4 border border-emerald-500/40 shrink-0 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
              <Car className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-[9px] text-slate-400 font-mono uppercase tracking-widest font-bold">Active Vehicles</p>
              <p className="text-2xl font-mono font-bold text-white mt-0.5">{activeCars}</p>
            </div>
          </div>

          <div className="cyber-card p-5 flex items-center">
            <div className="bg-red-950/40 w-11 h-11 rounded-lg flex items-center justify-center mr-4 border border-red-500/40 shrink-0 shadow-[0_0_10px_rgba(220,38,38,0.2)]">
              <TrendingUp className="w-5 h-5 text-[#EF4444]" />
            </div>
            <div>
              <p className="text-[9px] text-slate-400 font-mono uppercase tracking-widest font-bold">Cars Sold</p>
              <p className="text-2xl font-mono font-bold text-white mt-0.5">{soldCars}</p>
            </div>
          </div>

          <div className="cyber-card p-5 flex items-center">
            <div className="bg-slate-900/80 w-11 h-11 rounded-lg flex items-center justify-center mr-4 border border-slate-700/60 shrink-0">
              <CheckCircle2 className="w-5 h-5 text-slate-300" />
            </div>
            <div>
              <p className="text-[9px] text-slate-400 font-mono uppercase tracking-widest font-bold">Total Catalog</p>
              <p className="text-2xl font-mono font-bold text-white mt-0.5">{totalCars}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Leads */}
      <div className="cyber-card overflow-hidden">
        <div className="p-6 border-b border-red-900/30 flex justify-between items-center bg-[#080C14]/60">
          <div>
            <h2 className="cyber-heading text-sm sm:text-base">Recent Leads</h2>
            <p className="text-slate-400 text-[10px] font-mono uppercase tracking-wider mt-0.5">Latest customer inquiries and test drive requests</p>
          </div>
          <Link to="/dealer-management/leads" className="text-[11px] text-[#EF4444] hover:text-white font-semibold font-mono uppercase tracking-wider flex items-center transition-colors">
            View All ({leads.length}) <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>

        <div className="p-0">
          {leads.length === 0 ? (
            <div className="p-8 text-center text-slate-500 font-mono text-xs uppercase tracking-wider">
              No recent leads recorded yet.
            </div>
          ) : (
            <>
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-[#080C14] text-slate-400 text-[10px] uppercase font-bold tracking-widest font-mono border-b border-red-900/30">
                    <tr>
                      <th className="px-6 py-4">Name</th>
                      <th className="px-6 py-4">Phone / Email</th>
                      <th className="px-6 py-4">Vehicle Interest</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-red-900/20 text-slate-300">
                    {leads.slice(0, 4).map(lead => (
                      <tr key={lead.id} className="hover:bg-red-950/20 transition-colors font-mono">
                        <td className="px-6 py-4 font-sans font-bold text-white">{lead.name}</td>
                        <td className="px-6 py-4 text-slate-400">{lead.phone || lead.email || 'N/A'}</td>
                        <td className="px-6 py-4 text-slate-200">{lead.car}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded text-[9px] font-bold uppercase tracking-wider border ${
                            lead.status === 'New Lead' ? 'bg-red-950/60 text-[#EF4444] border-red-500/50' :
                            lead.status === 'Contacted' ? 'bg-amber-950/60 text-amber-400 border-amber-500/50' :
                            lead.status === 'Interested' ? 'bg-emerald-950/60 text-emerald-400 border-emerald-500/50' :
                            lead.status === 'Closed/Won' ? 'bg-emerald-900/80 text-emerald-300 border-emerald-400' :
                            'bg-slate-900 text-slate-400 border-slate-700'
                          }`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-slate-400">{lead.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile View */}
              <div className="block md:hidden divide-y divide-red-900/20 font-mono text-xs">
                {leads.slice(0, 4).map(lead => (
                  <div key={lead.id} className="p-4 flex flex-col space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-sans font-extrabold text-white text-sm">{lead.name}</span>
                      <span className="text-[9px] text-slate-500">{lead.date}</span>
                    </div>
                    <div className="text-slate-300 text-[10px] uppercase tracking-wide truncate">
                      🚘 {lead.car}
                    </div>
                    <div className="pt-1 flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest border ${
                        lead.status === 'New Lead' ? 'bg-red-950/60 text-[#EF4444] border-red-500/50' :
                        lead.status === 'Contacted' ? 'bg-amber-950/60 text-amber-400 border-amber-500/50' :
                        lead.status === 'Interested' ? 'bg-emerald-950/60 text-emerald-400 border-emerald-500/50' :
                        lead.status === 'Closed/Won' ? 'bg-emerald-900/80 text-emerald-300 border-emerald-400' :
                        'bg-slate-900 text-slate-400 border-slate-700'
                      }`}>
                        {lead.status}
                      </span>
                      {lead.phone && <span className="text-[9px] text-slate-400">{lead.phone}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Auxiliary Utilities */}
      <div className="pt-4 border-t border-red-900/30 flex justify-end">
        <button 
          onClick={async () => {
            const updated = await migrateLocalStorage();
            if (updated) {
              alert('Successfully recovered your local vehicle data!');
            } else {
              alert('No local data to migrate or already synced.');
            }
          }}
          className="text-[10px] font-mono text-slate-500 hover:text-[#EF4444] uppercase tracking-widest transition-colors"
        >
          Sync / Recover Local Storage
        </button>
      </div>
    </div>
  );
}


