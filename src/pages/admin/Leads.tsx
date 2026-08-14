import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useVehicles } from '../../context/VehicleContext';
import { Trash2, PhoneCall, Image as ImageIcon, Download, X } from 'lucide-react';

export default function AdminLeads() {
  const { leads, updateLeadStatus, deleteLead } = useVehicles();
  const [leadToDelete, setLeadToDelete] = useState<any | null>(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <div className="space-y-8">
      <div>
        <span className="cyber-badge mb-2">CRM DISPATCH</span>
        <h1 className="cyber-heading text-3xl mt-1">Lead Management</h1>
        <p className="text-slate-400 text-xs mt-1.5 font-mono uppercase tracking-wider">Track, qualify, and convert customer inquiries and trade-in proposals.</p>
      </div>

      <div className="cyber-card overflow-hidden">
        {leads.length === 0 ? (
          <div className="p-16 text-center text-slate-500 font-mono text-xs uppercase tracking-widest">
            No customer inquiries or valuation leads currently logged.
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#080C14] text-slate-300 text-[10px] uppercase font-bold tracking-widest font-mono border-b border-red-900/30">
                  <tr>
                    <th className="px-6 py-4">Lead Contact</th>
                    <th className="px-6 py-4">Vehicle Interest / Spec</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Logged Date</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-red-900/20 text-slate-300">
                  {leads.map(lead => (
                    <tr key={lead.id} className="hover:bg-red-950/10 transition-colors font-mono">
                      <td className="px-6 py-4">
                        <p className="font-sans font-bold text-white text-sm">{lead.name}</p>
                        <p className="text-[10px] text-slate-400 mt-1">{lead.phone} {lead.email && `• ${lead.email}`}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-slate-200 font-bold whitespace-pre-line font-sans">{lead.car}</div>
                        {lead.images && lead.images.length > 0 && (
                          <div className="flex gap-2 mt-2.5 pt-2 border-t border-red-900/20 flex-wrap">
                            {lead.images.map((img, idx) => (
                              <button 
                                key={idx} 
                                type="button"
                                onClick={() => setActiveImage(img)}
                                className="block h-11 w-11 rounded-lg overflow-hidden border border-red-900/40 hover:border-[#EF4444] transition-colors bg-[#080C14] group"
                              >
                                <img src={img} alt={`Attached doc ${idx + 1}`} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300" />
                              </button>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <select 
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                          className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider border outline-none cursor-pointer bg-[#0B0F17] focus:border-[#EF4444] transition-all ${
                            lead.status === 'New Lead' ? 'border-red-500/50 text-red-400 bg-red-950/30' :
                            lead.status === 'Contacted' ? 'border-slate-700 text-slate-300 bg-slate-900' :
                            lead.status === 'Interested' ? 'border-emerald-500/40 text-emerald-400 bg-emerald-950/20' :
                            lead.status === 'Negotiating' ? 'border-amber-500/40 text-amber-300 bg-amber-950/20' :
                            lead.status === 'Closed/Won' ? 'border-emerald-500/60 text-emerald-300 bg-emerald-950/40' :
                            'border-slate-800 text-slate-500'
                          }`}
                        >
                          <option value="New Lead" className="bg-[#0D121D] text-red-400">New Lead</option>
                          <option value="Contacted" className="bg-[#0D121D] text-slate-300">Contacted</option>
                          <option value="Interested" className="bg-[#0D121D] text-emerald-400">Interested</option>
                          <option value="Negotiating" className="bg-[#0D121D] text-amber-400">Negotiating</option>
                          <option value="Closed/Won" className="bg-[#0D121D] text-emerald-400">Closed / Won</option>
                          <option value="Closed/Lost" className="bg-[#0D121D] text-slate-400">Closed / Lost</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-slate-400">{lead.date}</td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <a 
                          href={`tel:${lead.phone}`} 
                          className="inline-flex items-center gap-1.5 text-[10px] text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 font-semibold font-mono uppercase tracking-wider transition-colors border border-slate-700 hover:border-slate-500 px-3 py-1.5 rounded-md"
                        >
                          <PhoneCall className="w-3 h-3 text-[#EF4444]" /> Call
                        </a>
                        <button 
                          onClick={() => setLeadToDelete(lead)}
                          className="p-1.5 text-slate-400 hover:text-red-400 bg-slate-900/50 hover:bg-red-950/30 border border-slate-800 hover:border-red-500/40 rounded-md transition-all inline-block align-middle"
                          title="Delete Lead"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card Layout */}
            <div className="block md:hidden divide-y divide-red-900/20 font-mono text-xs">
              {leads.map(lead => (
                <div key={lead.id} className="p-4 space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <p className="font-sans font-extrabold text-white text-base">{lead.name}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{lead.phone}</p>
                      {lead.email && <p className="text-[10px] text-slate-500 mt-0.5 lowercase">{lead.email}</p>}
                    </div>
                    <span className="text-[10px] text-slate-500 shrink-0">{lead.date}</span>
                  </div>

                  <div className="bg-[#080C14] border border-red-900/30 rounded-lg p-3">
                    <span className="text-[9px] uppercase tracking-wider text-slate-400 block mb-1 font-bold">Vehicle Interest</span>
                    <span className="text-white font-bold whitespace-pre-line font-sans">{lead.car}</span>
                    {lead.images && lead.images.length > 0 && (
                      <div className="flex gap-2 mt-2 pt-2 border-t border-red-900/20 flex-wrap">
                        {lead.images.map((img, idx) => (
                          <button 
                            key={idx} 
                            type="button"
                            onClick={() => setActiveImage(img)}
                            className="block h-10 w-10 rounded-lg overflow-hidden border border-red-900/40 bg-black shrink-0"
                          >
                            <img src={img} alt={`Attached doc ${idx + 1}`} className="h-full w-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions & Status Dropdown Row */}
                  <div className="flex items-center justify-between gap-3 pt-2">
                    <div className="flex-1 min-w-0">
                      <select 
                        value={lead.status}
                        onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                        className="w-full py-2 px-3 rounded-lg text-[10px] font-bold uppercase tracking-widest border border-red-900/40 outline-none cursor-pointer bg-[#0B0F17] text-white focus:border-[#EF4444] transition-all font-mono"
                      >
                        <option value="New Lead" className="bg-[#0D121D] text-red-400">New Lead</option>
                        <option value="Contacted" className="bg-[#0D121D] text-slate-300">Contacted</option>
                        <option value="Interested" className="bg-[#0D121D] text-emerald-400">Interested</option>
                        <option value="Negotiating" className="bg-[#0D121D] text-amber-400">Negotiating</option>
                        <option value="Closed/Won" className="bg-[#0D121D] text-emerald-400">Closed / Won</option>
                        <option value="Closed/Lost" className="bg-[#0D121D] text-slate-400">Closed / Lost</option>
                      </select>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <a 
                        href={`tel:${lead.phone}`} 
                        className="px-3.5 py-2 bg-[#DC2626] hover:bg-[#B91C1C] border border-red-500/40 text-white rounded-lg text-[10px] font-extrabold uppercase tracking-widest transition-all shadow-[0_0_10px_rgba(220,38,38,0.25)]"
                      >
                        Call
                      </a>
                      <button 
                        onClick={() => setLeadToDelete(lead)}
                        className="p-2 text-slate-400 hover:text-red-400 bg-slate-900 hover:bg-red-950/40 border border-slate-800 hover:border-red-500/40 rounded-lg transition-all"
                        title="Delete Lead"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Confirmation Modal */}
      {leadToDelete && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div 
            onClick={() => setLeadToDelete(null)}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm transition-opacity" 
          />
          
          <div className="bg-[#0D121D] border border-red-900/50 rounded-xl p-6 sm:p-8 max-w-md w-full relative z-10 shadow-[0_0_30px_rgba(0,0,0,0.8)] animate-in fade-in zoom-in-95 duration-200 my-auto">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-red-950/50 border border-red-500/40 flex items-center justify-center text-[#EF4444] mx-auto sm:mx-0">
                <Trash2 className="w-5 h-5" />
              </div>
              
              <div className="text-center sm:text-left space-y-2">
                <h3 className="cyber-heading text-lg text-white">Remove Lead Inquiry</h3>
                <p className="text-xs text-slate-400 font-mono uppercase tracking-wider leading-relaxed">
                  Are you sure you want to permanently delete the lead record for <span className="text-white font-bold font-sans normal-case">{leadToDelete.name}</span>?
                </p>
                <div className="bg-[#080C14] border border-red-900/30 rounded-lg p-3 text-xs text-slate-400 text-left font-mono">
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 block mb-1 font-bold">Vehicle Reference</span>
                  <p className="text-slate-200 font-bold leading-relaxed truncate">{leadToDelete.car}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setLeadToDelete(null)}
                  className="flex-1 px-4 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-bold tracking-widest font-mono uppercase transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteLead(leadToDelete.id);
                    setLeadToDelete(null);
                  }}
                  className="flex-1 px-4 py-3 bg-[#DC2626] hover:bg-[#B91C1C] text-white border border-red-500/40 rounded-lg text-xs font-bold tracking-widest font-mono uppercase transition-all shadow-[0_0_15px_rgba(220,38,38,0.4)]"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Attachment Lightbox Modal */}
      {activeImage && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div 
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-md transition-opacity" 
          />
          
          <div className="bg-[#0D121D] border border-red-900/50 rounded-xl relative z-10 shadow-2xl max-w-3xl w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center px-6 py-4 border-b border-red-900/30 bg-[#080C14]">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#EF4444] font-bold flex items-center gap-2">
                <ImageIcon className="w-4 h-4" /> Attached Document / Vehicle Image
              </span>
              <button 
                onClick={() => setActiveImage(null)}
                className="text-slate-400 hover:text-white font-mono text-[9px] uppercase tracking-widest font-bold border border-slate-700 hover:border-slate-500 py-1.5 px-3 bg-slate-900 rounded-md transition-all flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" /> Close
              </button>
            </div>
            
            <div className="p-4 flex items-center justify-center bg-[#080C14] min-h-[300px] max-h-[70vh] overflow-auto">
              <img 
                src={activeImage} 
                alt="Expanded Attachment" 
                className="max-w-full max-h-[60vh] object-contain rounded-lg select-none shadow-lg border border-red-900/30"
              />
            </div>

            <div className="px-6 py-4 border-t border-red-900/30 bg-[#080C14] text-center flex justify-between items-center">
              <span className="text-[9px] font-mono uppercase tracking-wider text-slate-500">Secure Showroom Repository</span>
              <button 
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = activeImage;
                  link.download = `lead_attachment_${Date.now()}.png`;
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="inline-flex items-center gap-1.5 text-[10px] text-white hover:text-slate-200 bg-[#DC2626] hover:bg-[#B91C1C] border border-red-500/40 font-mono uppercase tracking-widest font-bold transition-all py-1.5 px-3 rounded-md shadow-sm"
              >
                <Download className="w-3.5 h-3.5" /> Download File
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
