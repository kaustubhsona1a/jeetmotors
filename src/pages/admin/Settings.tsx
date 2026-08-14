import React, { useState } from 'react';
import { useVehicles, sanitizeHeroImage } from '../../context/VehicleContext';
import { UploadCloud, Trash2, Plus, Image as ImageIcon, Link as LinkIcon, AlertCircle, Wifi, WifiOff, Check } from 'lucide-react';
import { uploadImageToStorage, cleanupLegacyImageVariants, supabase } from '../../lib/supabase';

export default function AdminSettings() {
  const { siteConfig, updateSiteConfig } = useVehicles();
  const [success, setSuccess] = useState('');
  const [errorText, setErrorText] = useState('');
  const [isCompressing, setIsCompressing] = useState(false);
  const [isCleaning, setIsCleaning] = useState(false);
  const [supabaseStatus, setSupabaseStatus] = useState<'checking' | 'connected' | 'not_configured' | 'error'>('checking');
  const [supabaseErrorMsg, setSupabaseErrorMsg] = useState('');

  React.useEffect(() => {
    const checkConnection = async () => {
      const url = import.meta.env.VITE_SUPABASE_URL;
      const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
      
      if (!url || !key || url === 'YOUR_SUPABASE_URL' || url === 'https://placeholder.supabase.co' || url.includes('placeholder')) {
        setSupabaseStatus('not_configured');
        return;
      }

      try {
        const { error } = await supabase.from('metadata_versions').select('key').limit(1);
        if (error) {
          setSupabaseStatus('error');
          setSupabaseErrorMsg(error.message || JSON.stringify(error));
        } else {
          setSupabaseStatus('connected');
        }
      } catch (err: any) {
        setSupabaseStatus('error');
        setSupabaseErrorMsg(err?.message || String(err));
      }
    };

    checkConnection();
  }, []);
  
  const handleCleanupLegacyVariants = async () => {
    setIsCleaning(true);
    setErrorText('');
    try {
      const { deletedCount, errors } = await cleanupLegacyImageVariants();
      if (errors.length > 0) {
        console.error('Cleanup encountered errors:', errors);
        setErrorText(`Cleaned ${deletedCount} images but encountered ${errors.length} errors.`);
      } else {
        setSuccess(`Successfully cleaned up ${deletedCount} legacy image variants.`);
      }
      setTimeout(() => setSuccess(''), 5000);
      setTimeout(() => setErrorText(''), 5000);
    } catch (err: any) {
      console.error(err);
      setErrorText('Failed to perform cleanup.');
    } finally {
      setIsCleaning(false);
    }
  };

  
  const [reelUrl, setReelUrl] = useState('');
  const [customAboutUrl, setCustomAboutUrl] = useState('');
  const [customHeroVideoUrl, setCustomHeroVideoUrl] = useState('');
  const [customHeroMobileVideoUrl, setCustomHeroMobileVideoUrl] = useState('');

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, key: 'logo' | 'aboutImage' | 'homeHeroVideo' | 'homeHeroMobileVideo' | 'homeHeroImage' | 'homeHeroMobileImage') => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setIsCompressing(true);
      setErrorText('');
      try {
        const publicUrl = await uploadImageToStorage(file, 'site_settings', 'site_settings');
        
        updateSiteConfig({ [key]: publicUrl });
        const labels: Record<string, string> = {
          logo: 'Logo',
          homeHeroVideo: 'Home Hero Video',
          homeHeroMobileVideo: 'Home Hero Mobile Video',
          homeHeroImage: 'Home Hero Photo',
          homeHeroMobileImage: 'Home Hero Mobile Photo',
          aboutImage: 'About Image'
        };
        const labelText = labels[key] || 'Asset';
        setSuccess(`${labelText} updated successfully!`);
        setTimeout(() => setSuccess(''), 3000);
      } catch (err: any) {
        console.error('Image upload failed', err);
        setErrorText(err.message || 'Failed to process custom asset upload.');
        setTimeout(() => setErrorText(''), 5000);
      } finally {
        setIsCompressing(false);
      }
    }
  };

  const handleSaveUrl = (key: 'aboutImage' | 'homeHeroVideo' | 'homeHeroMobileVideo', url: string) => {
    if (url.trim()) {
      updateSiteConfig({ [key]: url.trim() });
      const labels: Record<string, string> = {
        homeHeroVideo: 'Hero Video URL',
        homeHeroMobileVideo: 'Hero Mobile Video URL',
        aboutImage: 'About Image URL'
      };
      const labelText = labels[key] || 'Asset URL';
      setSuccess(`${labelText} updated successfully!`);
      setTimeout(() => setSuccess(''), 3000);
      if (key === 'homeHeroVideo') setCustomHeroVideoUrl('');
      if (key === 'homeHeroMobileVideo') setCustomHeroMobileVideoUrl('');
      if (key === 'aboutImage') setCustomAboutUrl('');
    }
  };

  const handleDeliveryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setIsCompressing(true);
      setErrorText('');
      try {
        const publicUrl = await uploadImageToStorage(file, 'site_settings', 'site_settings');
        
        const current = siteConfig.clientDeliveries || [];
        updateSiteConfig({ clientDeliveries: [...current, publicUrl] });
        setSuccess('Client delivery photo uploaded successfully!');
        setTimeout(() => setSuccess(''), 3000);
      } catch (err: any) {
        console.error('Delivery photo upload failed', err);
        setErrorText(err.message || 'Failed to process delivery photo.');
        setTimeout(() => setErrorText(''), 5000);
      } finally {
        setIsCompressing(false);
      }
    }
  };

  const handleRemoveDelivery = (index: number) => {
    const current = siteConfig.clientDeliveries || [];
    const updated = current.filter((_, idx) => idx !== index);
    updateSiteConfig({ clientDeliveries: updated });
    setSuccess('Client delivery photo removed!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleAddReelUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (reelUrl.trim()) {
      const current = siteConfig.instagramReels || [];
      updateSiteConfig({ instagramReels: [...current, reelUrl.trim()] });
      setReelUrl('');
      setSuccess('Instagram Reel added!');
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  const handleRemoveReel = (index: number) => {
    const current = siteConfig.instagramReels || [];
    const updated = current.filter((_, idx) => idx !== index);
    updateSiteConfig({ instagramReels: updated });
    setSuccess('Instagram Reel removed!');
    setTimeout(() => setSuccess(''), 3000);
  };


  return (
    <div className="space-y-8 max-w-4xl font-sans text-slate-300">
      <div>
        <span className="cyber-badge mb-2">SYSTEM CONFIG</span>
        <h1 className="cyber-heading text-3xl mt-1">Showroom & Website Settings</h1>
        <p className="text-slate-400 text-xs mt-1.5 font-mono uppercase tracking-wider">Manage brand identity, hero assets, client delivery gallery, and connected social proof media.</p>
      </div>

      {success && (
        <div className="bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 px-5 py-4 rounded-xl text-xs font-bold uppercase tracking-wider font-mono flex items-center shadow-[0_0_15px_rgba(16,185,129,0.15)]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2.5 animate-ping"></span>
          <span>{success}</span>
        </div>
      )}

      {errorText && (
        <div className="bg-red-950/40 border border-red-500/40 text-red-400 px-5 py-4 rounded-xl text-xs font-bold uppercase tracking-wider font-mono flex items-center shadow-[0_0_15px_rgba(239,68,68,0.15)]">
          <span className="w-2 h-2 rounded-full bg-red-500 mr-2.5 animate-pulse"></span>
          <span>{errorText}</span>
        </div>
      )}

      <div className="cyber-card p-5 sm:p-7 md:p-8 space-y-10">
        
        {/* Logo Section */}
        <div>
          <h2 className="cyber-heading text-sm text-[#EF4444] mb-1 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" /> Showroom Brand Logo
          </h2>
          <p className="text-slate-400 text-[10px] uppercase font-mono tracking-wider mb-6">Updates logo displayed inside primary header navigation and footer bars.</p>
          <div className="flex flex-col md:flex-row items-stretch md:items-start gap-6">
            <div className="w-52 h-24 overflow-hidden rounded-lg border border-red-900/40 flex items-center justify-center p-4 bg-[#080C14] shrink-0 shadow-inner">
              <img src={siteConfig.logo} alt="Logo Preview" className="max-h-16 max-w-full object-contain" />
            </div>
            <div className="flex-grow space-y-4">
              <label className="block w-full cursor-pointer bg-[#080C14]/60 border-2 border-dashed border-red-900/40 hover:border-[#EF4444] hover:bg-red-950/15 rounded-lg p-6 transition-all text-center">
                <input type="file" accept="image/*" className="hidden" disabled={isCompressing} onChange={(e) => handleImageUpload(e, 'logo')} />
                <UploadCloud className="w-8 h-8 text-[#EF4444] mx-auto mb-2" />
                <p className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                  {isCompressing ? 'Compacting Logo...' : 'Upload New Logo'}
                </p>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5 uppercase tracking-wider">Supports PNG or SVGs (transparent background recommended)</p>
              </label>
            </div>
          </div>
        </div>

        <hr className="border-red-900/30" />

        {/* Home Hero Background Photo (Desktop) */}
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <h2 className="cyber-heading text-sm text-[#EF4444] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" /> Home Page Hero Backdrop (Desktop)
            </h2>
            <span className="bg-red-950/50 text-[#EF4444] text-[8px] font-bold font-mono px-2 py-0.5 rounded tracking-wider uppercase border border-red-500/30">Desktop</span>
            <span className="bg-[#DC2626] text-white text-[8px] font-bold font-mono px-2 py-0.5 rounded tracking-wider uppercase">Active</span>
          </div>
          <p className="text-slate-400 text-[10px] uppercase font-mono tracking-wider mb-6">High-resolution horizontal showcase image displayed as the desktop homepage background.</p>
          <div className="flex flex-col md:flex-row items-stretch md:items-start gap-6">
            <div className="w-52 aspect-video overflow-hidden rounded-lg border border-red-900/40 bg-[#080C14] shrink-0 relative shadow-sm flex items-center justify-center">
              {siteConfig.homeHeroImage ? (
                <img src={siteConfig.homeHeroImage} className="w-full h-full object-cover" alt="Hero Desktop Backdrop" />
              ) : (
                <div className="text-center p-4">
                  <p className="text-[10px] text-slate-500 font-mono uppercase">No photo configured</p>
                  <p className="text-[8px] text-slate-600 font-mono mt-1">Default dark cyber background will show</p>
                </div>
              )}
            </div>
            <div className="flex-grow space-y-4">
              <label className="block w-full cursor-pointer bg-[#080C14]/60 border-2 border-dashed border-red-900/40 hover:border-[#EF4444] hover:bg-red-950/15 rounded-lg p-6 transition-all text-center">
                <input type="file" accept="image/*" className="hidden" disabled={isCompressing} onChange={(e) => handleImageUpload(e, 'homeHeroImage')} />
                <UploadCloud className="w-8 h-8 text-[#EF4444] mx-auto mb-2" />
                <p className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                  {isCompressing ? 'Uploading Photo...' : 'Upload Showroom Background Photo'}
                </p>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5 uppercase tracking-wider">Supports JPG, PNG format files (uploads directly to cloud storage)</p>
              </label>
            </div>
          </div>
        </div>

        <hr className="border-red-900/30" />

        {/* Home Hero Background Photo (Mobile) */}
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <h2 className="cyber-heading text-sm text-[#EF4444] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" /> Home Page Hero Backdrop (Mobile)
            </h2>
            <span className="bg-red-950/50 text-[#EF4444] text-[8px] font-bold font-mono px-2 py-0.5 rounded tracking-wider uppercase border border-red-500/30">Mobile</span>
            <span className="bg-[#DC2626] text-white text-[8px] font-bold font-mono px-2 py-0.5 rounded tracking-wider uppercase">Active</span>
          </div>
          <p className="text-slate-400 text-[10px] uppercase font-mono tracking-wider mb-6">Optional portrait showcase image optimized for mobile vertical viewports.</p>
          <div className="flex flex-col md:flex-row items-stretch md:items-start gap-6">
            <div className="w-52 h-44 overflow-hidden rounded-lg border border-red-900/40 bg-[#080C14] shrink-0 relative shadow-sm flex items-center justify-center">
              {siteConfig.homeHeroMobileImage ? (
                <img src={siteConfig.homeHeroMobileImage} className="w-full h-full object-cover" alt="Hero Mobile Backdrop" />
              ) : (
                <div className="text-center p-4">
                  <p className="text-[10px] text-slate-500 font-mono uppercase">No mobile photo</p>
                  <p className="text-[8px] text-slate-600 font-mono mt-1">Falls back to Desktop Photo</p>
                </div>
              )}
            </div>
            <div className="flex-grow space-y-4">
              <label className="block w-full cursor-pointer bg-[#080C14]/60 border-2 border-dashed border-red-900/40 hover:border-[#EF4444] hover:bg-red-950/15 rounded-lg p-6 transition-all text-center">
                <input type="file" accept="image/*" className="hidden" disabled={isCompressing} onChange={(e) => handleImageUpload(e, 'homeHeroMobileImage')} />
                <UploadCloud className="w-8 h-8 text-[#EF4444] mx-auto mb-2" />
                <p className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                  {isCompressing ? 'Uploading Mobile Photo...' : 'Upload Mobile Background Photo'}
                </p>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5 uppercase tracking-wider">Supports JPG, PNG format files (uploads directly to cloud storage)</p>
              </label>
            </div>
          </div>
        </div>

        <hr className="border-red-900/30" />

        {/* Client Delivery Photos Manager */}
        <div>
          <h2 className="cyber-heading text-sm text-[#EF4444] mb-1 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" /> Client Delivery Wall of Fame
          </h2>
          <p className="text-slate-400 text-[10px] uppercase font-mono tracking-wider mb-6">Manage delivery celebration photos rendered on the public customer about and trust pages.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Left: Add Delivery Photo Tools */}
            <div className="space-y-6">
              <div className="border border-red-900/40 p-6 rounded-xl bg-[#080C14] shadow-lg">
                <h3 className="text-[10px] font-bold text-slate-300 tracking-widest uppercase mb-4 flex items-center font-mono">
                  <ImageIcon className="w-4 h-4 mr-2 text-[#EF4444]" />
                  Upload Delivery Moment
                </h3>
                <label className="block w-full cursor-pointer bg-[#0B0F17] border border-dashed border-red-900/50 hover:border-[#EF4444] hover:bg-red-950/20 rounded-lg p-6 transition-all text-center">
                  <input type="file" accept="image/*" className="hidden" disabled={isCompressing} onChange={handleDeliveryUpload} />
                  <UploadCloud className="w-7 h-7 text-[#EF4444] mx-auto mb-2" />
                  <p className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                    {isCompressing ? 'Uploading Photo...' : 'Upload Patron Moment'}
                  </p>
                  <p className="text-[9px] text-slate-400 font-mono mt-0.5 uppercase tracking-wider font-semibold">PNG, JPG, JPEG files (Max 5MB)</p>
                </label>
              </div>
            </div>

            {/* Right: Current Grid Preview */}
            <div className="border border-red-900/40 p-6 rounded-xl bg-[#080C14] shadow-lg">
              <h3 className="text-[10px] font-bold text-white tracking-widest uppercase mb-4 font-mono">
                Current Delivery Gallery ({(siteConfig.clientDeliveries || []).length})
              </h3>
              
              {(!siteConfig.clientDeliveries || siteConfig.clientDeliveries.length === 0) ? (
                <div className="text-center py-10 text-slate-500 font-mono text-[10px] uppercase tracking-wider">
                  <AlertCircle className="w-6 h-6 mx-auto mb-2 text-slate-600" />
                  No delivery photos uploaded yet.
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4 max-h-[300px] overflow-y-auto pr-1">
                  {(siteConfig.clientDeliveries || []).map((img, idx) => (
                    <div key={idx} className="group relative rounded-lg overflow-hidden border border-red-900/40 bg-black aspect-[4/3] shadow-inner">
                      <img src={img} alt={`Patron Preview ${idx + 1}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center backdrop-blur-[1px]">
                        <button 
                          onClick={() => handleRemoveDelivery(idx)}
                          className="bg-[#DC2626] hover:bg-[#B91C1C] text-white p-2.5 rounded-lg shadow-md hover:scale-105 transition-all"
                          title="Remove Photograph"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="absolute bottom-1.5 left-1.5 bg-[#080C14]/90 text-[8px] font-bold tracking-widest uppercase text-white px-2 py-0.5 rounded border border-red-900/40 font-mono">
                        #{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

        <hr className="border-red-900/30" />

        {/* Instagram Reels Manager */}
        <div>
          <h2 className="cyber-heading text-sm text-[#EF4444] mb-1 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" /> Connected Instagram Reels Feed
          </h2>
          <p className="text-slate-400 text-[10px] uppercase font-mono tracking-wider mb-6">Link and arrange your Instagram Reels to showcase actual highlight clips on your home and inventory pages.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Left: Add Reel Link */}
            <div className="space-y-6">
              <form onSubmit={handleAddReelUrl} className="border border-red-900/40 p-6 rounded-xl bg-[#080C14] shadow-lg space-y-4">
                <h3 className="text-[10px] font-bold text-slate-300 tracking-widest uppercase flex items-center font-mono">
                  <LinkIcon className="w-4 h-4 mr-2 text-[#EF4444]" />
                  Add Instagram Reel URL
                </h3>
                <div className="text-[10px] text-slate-400 space-y-1 font-mono uppercase bg-[#0B0F17] p-4 rounded-lg border border-red-900/30">
                  <p className="text-white font-bold">Supported Formats:</p>
                  <p>• https://www.instagram.com/reel/C8O7w-pS9f3/</p>
                  <p>• https://www.instagram.com/p/C3_Y2I1S_0r/</p>
                  <p className="text-slate-500 mt-2 text-[9px] normal-case">Linked reels render as fully interactive embedded players on the live website.</p>
                </div>
                <div className="flex gap-2">
                  <input 
                    type="url"
                    value={reelUrl}
                    onChange={(e) => setReelUrl(e.target.value)}
                    placeholder="https://www.instagram.com/reel/..."
                    className="flex-grow text-xs px-4 py-2.5 border border-red-900/40 bg-[#0B0F17] rounded-lg text-white outline-none placeholder-slate-600 focus:border-[#EF4444] transition-all font-mono"
                  />
                  <button 
                    type="submit"
                    className="bg-[#DC2626] hover:bg-[#B91C1C] text-white border border-red-500/40 font-bold px-4 py-2.5 rounded-lg text-xs uppercase tracking-widest font-mono transition-all flex items-center shrink-0 shadow-[0_0_10px_rgba(220,38,38,0.25)]"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" /> Add
                  </button>
                </div>
              </form>
            </div>

            {/* Right: Reels List with ID extraction */}
            <div className="border border-red-900/40 p-6 rounded-xl bg-[#080C14] shadow-lg">
              <h3 className="text-[10px] font-bold text-white tracking-widest uppercase mb-4 font-mono">
                Current Connected Reels ({(siteConfig.instagramReels || []).length})
              </h3>
              
              {(!siteConfig.instagramReels || siteConfig.instagramReels.length === 0) ? (
                <div className="text-center py-10 text-slate-500 font-mono text-[10px] uppercase tracking-wider">
                  <AlertCircle className="w-6 h-6 mx-auto mb-2 text-slate-600" />
                  No Instagram Reels linked yet.
                </div>
              ) : (
                <div className="space-y-3.5 max-h-[350px] overflow-y-auto pr-1">
                  {(siteConfig.instagramReels || []).map((url, idx) => {
                    const match = url.match(/(?:\/p\/|\/reel\/|\/tv\/)([A-Za-z0-9_-]+)/);
                    const reelId = match ? match[1] : null;
                    return (
                      <div key={idx} className="flex items-center gap-4 bg-[#0B0F17] border border-red-900/30 rounded-lg p-3.5 justify-between group">
                        <div className="truncate flex-grow">
                          <p className="text-[8px] font-mono font-bold text-[#EF4444]">REEL #{idx + 1}</p>
                          <p className="text-[11px] font-mono text-slate-300 truncate mt-0.5">{url}</p>
                          {reelId && (
                            <span className="text-[8px] uppercase tracking-wider font-bold bg-red-950/50 border border-red-500/30 text-red-400 px-1.5 py-0.5 rounded mt-1.5 inline-block font-mono">
                              ID: {reelId}
                            </span>
                          )}
                        </div>
                        <button 
                          onClick={() => handleRemoveReel(idx)}
                          className="text-slate-400 hover:text-red-400 hover:bg-red-950/30 p-2 rounded-lg transition-all"
                          title="Remove Reel"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
