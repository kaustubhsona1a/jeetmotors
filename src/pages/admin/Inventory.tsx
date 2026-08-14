import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { formatPrice, Vehicle } from '../../data/mockData';
import { Search, Plus, Edit, Trash2, AlertTriangle } from 'lucide-react';
import { useVehicles } from '../../context/VehicleContext';

export default function AdminInventory() {
  const { vehicles, updateVehicle, removeVehicle } = useVehicles();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [carToDelete, setCarToDelete] = useState<Vehicle | null>(null);
  
  const filteredVehicles = vehicles.filter(v => {
    const matchesSearch = (v.make + ' ' + v.model + ' ' + (v.registration || '')).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All Statuses' || v.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDeleteConfirm = () => {
    if (carToDelete) {
      removeVehicle(carToDelete.id);
      setCarToDelete(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="cyber-badge mb-2">Showroom Database</span>
          <h1 className="cyber-heading text-2xl sm:text-3xl mt-1">Inventory Management</h1>
          <p className="text-slate-400 text-xs mt-1.5 font-mono uppercase tracking-wider">Manage, edit, and curate all vehicles in your dealership catalog.</p>
        </div>
        <Link 
          to="/dealer-management/inventory/add" 
          className="inline-flex items-center px-6 py-3 bg-[#DC2626] hover:bg-[#B91C1C] text-white border border-red-500/40 rounded-lg text-xs font-bold tracking-widest font-mono uppercase transition-all shadow-[0_0_15px_rgba(220,38,38,0.3)]"
        >
          <Plus className="w-4 h-4 mr-2" /> Add Vehicle
        </Link>
      </div>

      <div className="cyber-card overflow-hidden">
        <div className="p-4 border-b border-red-900/30 flex flex-col md:flex-row gap-4 bg-[#080C14]/60">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#EF4444]" />
            <input 
              type="text" 
              placeholder="Search vehicles by make, model, or registration code..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#0B0F17] border border-red-900/30 rounded-lg text-xs text-white placeholder-slate-500 outline-none focus:border-[#EF4444] transition-all font-mono"
            />
          </div>
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)} 
            className="bg-[#0B0F17] border border-red-900/30 text-slate-300 rounded-lg px-4 py-2.5 text-xs outline-none focus:border-[#EF4444] transition-all font-mono uppercase tracking-wider"
          >
            <option className="bg-[#0D121D] text-white">All Statuses</option>
            <option className="bg-[#0D121D] text-white">Available</option>
            <option className="bg-[#0D121D] text-white">Sold</option>
            <option className="bg-[#0D121D] text-white">Booked</option>
          </select>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#080C14] text-slate-400 text-[10px] uppercase font-bold tracking-widest font-mono border-b border-red-900/30">
              <tr>
                <th className="px-6 py-4">Vehicle</th>
                <th className="px-6 py-4">Reg. No</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-red-900/20 text-slate-300 font-mono">
              {filteredVehicles.map(car => (
                <tr key={car.id} className="hover:bg-red-950/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={car.images?.[0] || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800"} 
                        alt="" 
                        className="w-16 h-12 object-cover rounded-lg border border-red-900/40" 
                      />
                      <div>
                        <p className="font-sans font-bold text-white text-sm">{car.make} {car.model}</p>
                        <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider">{car.year} • {car.fuelType}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-300 font-bold">{car.registration}</td>
                  <td className="px-6 py-4 font-sans font-bold text-[#EF4444] text-sm">{formatPrice(car.price)}</td>
                  <td className="px-6 py-4">
                    <select 
                      value={car.status}
                      onChange={(e) => updateVehicle(car.id, { status: e.target.value as any })}
                      className={`px-3 py-1.5 rounded-md text-[9px] font-bold uppercase tracking-wider border outline-none cursor-pointer bg-[#080C14] focus:border-[#EF4444] transition-all font-mono ${
                        car.status === 'Available' ? 'border-emerald-500/50 text-emerald-400 bg-emerald-950/40' :
                        car.status === 'Sold' ? 'border-red-500/50 text-[#EF4444] bg-red-950/40' :
                        'border-amber-500/50 text-amber-400 bg-amber-950/40'
                      }`}
                    >
                      <option value="Available" className="bg-[#0D121D] text-emerald-400">Available</option>
                      <option value="Booked" className="bg-[#0D121D] text-amber-400">Booked</option>
                      <option value="Sold" className="bg-[#0D121D] text-red-400">Sold</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Link 
                        to={`/dealer-management/inventory/edit/${car.id}`} 
                        className="p-2 text-slate-300 hover:text-white bg-[#0B0F17] hover:bg-slate-800 border border-red-900/30 hover:border-red-500/40 rounded-lg transition-all"
                        title="Edit Vehicle"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                      <button 
                        onClick={() => setCarToDelete(car)} 
                        className="p-2 text-slate-400 hover:text-[#EF4444] bg-[#0B0F17] hover:bg-red-950/40 border border-red-900/30 hover:border-red-500/40 rounded-lg transition-all" 
                        title="Delete Car"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Grid Layout */}
        <div className="block md:hidden divide-y divide-red-900/20">
          {filteredVehicles.map(car => (
            <div key={car.id} className="p-4 flex flex-col space-y-4">
              <div className="flex space-x-4 items-start">
                <img 
                  src={car.images?.[0] || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800"} 
                  alt="" 
                  className="w-20 h-16 object-cover rounded-lg border border-red-900/40 shrink-0" 
                />
                <div className="min-w-0 flex-1">
                  <p className="font-sans font-extrabold text-white text-sm truncate">{car.make} {car.model}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5 font-mono uppercase tracking-wider">{car.year} • {car.fuelType}</p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono text-slate-500">{car.registration || "N/A"}</span>
                    <span className="text-xs font-sans font-bold text-[#EF4444]">{formatPrice(car.price)}</span>
                  </div>
                </div>
              </div>

              {/* Status and Action Buttons row */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-red-900/20">
                <div className="flex-1">
                  <select 
                    value={car.status}
                    onChange={(e) => updateVehicle(car.id, { status: e.target.value as any })}
                    className={`w-full py-2 px-3 rounded-lg text-[10px] font-bold uppercase tracking-widest border outline-none cursor-pointer bg-[#080C14] focus:border-[#EF4444] transition-all font-mono ${
                      car.status === 'Available' ? 'border-emerald-500/50 text-emerald-400 bg-emerald-950/40' :
                      car.status === 'Sold' ? 'border-red-500/50 text-[#EF4444] bg-red-950/40' :
                      'border-amber-500/50 text-amber-400 bg-amber-950/40'
                    }`}
                  >
                    <option value="Available" className="bg-[#0D121D] text-emerald-400">Available</option>
                    <option value="Booked" className="bg-[#0D121D] text-amber-400">Booked</option>
                    <option value="Sold" className="bg-[#0D121D] text-red-400">Sold</option>
                  </select>
                </div>
                <div className="flex items-center space-x-2 shrink-0">
                  <Link 
                    to={`/dealer-management/inventory/edit/${car.id}`} 
                    className="p-2 text-slate-300 hover:text-white bg-[#0B0F17] hover:bg-slate-800 border border-red-900/30 hover:border-red-500/40 rounded-lg transition-all" 
                    title="Edit Car"
                  >
                    <Edit className="w-4.5 h-4.5" />
                  </Link>
                  <button 
                    onClick={() => setCarToDelete(car)} 
                    className="p-2 text-slate-400 hover:text-[#EF4444] bg-[#0B0F17] hover:bg-red-950/40 border border-red-900/30 hover:border-red-500/40 rounded-lg transition-all" 
                    title="Delete Car"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredVehicles.length === 0 && (
          <div className="p-12 text-center text-slate-500 font-mono text-xs uppercase tracking-wider">No vehicles found matching criteria.</div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {carToDelete && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div 
            onClick={() => setCarToDelete(null)}
            className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity" 
          />
          
          <div className="cyber-card p-6 sm:p-8 max-w-md w-full relative z-10 shadow-2xl animate-in fade-in zoom-in-95 duration-200 my-auto">
            <div className="space-y-5">
              <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-500/50 flex items-center justify-center text-[#EF4444] mx-auto sm:mx-0 shadow-[0_0_15px_rgba(220,38,38,0.3)]">
                <AlertTriangle className="w-6 h-6" />
              </div>
              
              <div className="text-center sm:text-left space-y-2">
                <h3 className="cyber-heading text-base sm:text-lg">Confirm Deletion</h3>
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  Are you sure you want to permanently remove this vehicle listing from the catalog?
                </p>
                <div className="bg-[#080C14] border border-red-900/40 rounded-lg p-3 mt-3 text-xs text-slate-400 text-left font-mono">
                  <p className="text-white font-bold font-sans text-sm">{carToDelete.year} {carToDelete.make} {carToDelete.model}</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">{carToDelete.registration || 'Reg: N/A'} • <span className="text-[#EF4444] font-bold">{formatPrice(carToDelete.price)}</span></p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCarToDelete(null)}
                  className="flex-1 px-4 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-bold tracking-widest font-mono uppercase transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDeleteConfirm}
                  className="flex-1 px-4 py-3 bg-[#DC2626] hover:bg-[#B91C1C] text-white rounded-lg text-xs font-bold tracking-widest font-mono uppercase transition-colors shadow-lg shadow-red-900/40 border border-red-500/40"
                >
                  Delete Listing
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
