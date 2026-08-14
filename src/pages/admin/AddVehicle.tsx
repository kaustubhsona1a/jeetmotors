import React, { useState, ChangeEvent, FormEvent, useEffect, useRef } from 'react';
import { UploadCloud, X, Plus } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useVehicles } from '../../context/VehicleContext';
import { Vehicle } from '../../data/mockData';
import { uploadImageToStorage, deleteImagesFromStorage } from '../../lib/supabase';

export default function AdminAddVehicle() {
  const { vehicles, addVehicle, updateVehicle } = useVehicles();
  const navigate = useNavigate();
  const { id } = useParams();
  
  const isEditing = Boolean(id);

  // Track images that were uploaded during THIS session but not yet saved
  const sessionUploadedImages = useRef<string[]>([]);
  const formSaved = useRef(false);

  useEffect(() => {
    // Cleanup orphaned uploads on unmount if user leaves without saving
    return () => {
      if (!formSaved.current && sessionUploadedImages.current.length > 0) {
        console.log("Cleaning up unsaved orphaned session images...", sessionUploadedImages.current);
        deleteImagesFromStorage(sessionUploadedImages.current, 'vehicle-images').catch(err => {
          console.warn("Failed to cleanup unsaved orphaned images on unmount", err);
        });
      }
    };
  }, []);

  const [isCompressing, setIsCompressing] = useState(false);

  const [formData, setFormData] = useState({
    make: '',
    model: '',
    variant: '',
    year: new Date().getFullYear(),
    price: '',
    registration: '',
    fuelType: 'Petrol',
    transmission: 'Manual',
    mileage: '',
    ownership: '1st Owner',
    engine: '',
    color: '',
    description: '',
    instagramReel: '',
  });

  const [images, setImages] = useState<string[]>([]);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    setDraggedIdx(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetIdx: number) => {
    e.preventDefault();
    if (draggedIdx === null || draggedIdx === targetIdx) return;
    
    const newImages = [...images];
    const [removed] = newImages.splice(draggedIdx, 1);
    newImages.splice(targetIdx, 0, removed);
    setImages(newImages);
    setDraggedIdx(null);
  };

  const handleDragEnd = () => {
    setDraggedIdx(null);
  };

  useEffect(() => {
    if (isEditing && id) {
      const vehicle = vehicles.find(v => v.id === id);
      if (vehicle) {
        setFormData({
          make: vehicle.make,
          model: vehicle.model,
          variant: vehicle.variant || '',
          year: vehicle.year,
          price: vehicle.price.toString(),
          registration: vehicle.registration || '',
          fuelType: vehicle.fuelType,
          transmission: vehicle.transmission,
          mileage: vehicle.mileage.toString(),
          ownership: vehicle.ownership,
          engine: vehicle.engine || '',
          color: vehicle.color || '',
          description: vehicle.description || '',
          instagramReel: vehicle.instagramReel || '',
        });
        setImages(vehicle.images || []);
      }
    }
  }, [id, isEditing, vehicles]);

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files) as File[];
      setIsCompressing(true);
      try {
        const promises = files.map(file => uploadImageToStorage(file, 'vehicles'));
        const results = await Promise.all(promises);
        
        // Track the freshly uploaded URLs in our session array
        sessionUploadedImages.current.push(...results);
        
        setImages(prev => {
          const newImages = [...prev, ...results];
          if (newImages.length > 20) {
            alert('Maximum 20 images allowed per vehicle.');
            return newImages.slice(0, 20);
          }
          return newImages;
        });
      } catch (err) {
        console.error('Failed to upload images', err);
        alert('Failed to upload some images. Ensure Supabase storage bucket "vehicle-images" exists and RLS allows inserts.');
      } finally {
        setIsCompressing(false);
      }
    }
  };

  const removeImage = async (index: number) => {
    const urlToRemove = images[index];
    setImages(prev => prev.filter((_, i) => i !== index));

    // Try to immediately clean it up from Supabase to prevent orphans
    try {
      if (urlToRemove && typeof urlToRemove === 'string' && urlToRemove.includes('supabase.co')) {
        // Safe check: Only delete if it's NOT an existing image from the original vehicle we are editing
        const isEditingOriginal = isEditing && id && vehicles.find(v => v.id === id)?.images?.includes(urlToRemove);
        
        if (!isEditingOriginal) {
          const { deleteImagesFromStorage } = await import('../../lib/supabase');
          await deleteImagesFromStorage([urlToRemove], 'vehicle-images');
          
          // Remove from session tracking since we already deleted it
          sessionUploadedImages.current = sessionUploadedImages.current.filter(url => url !== urlToRemove);
        }
      }
    } catch (err) {
      console.warn("Failed to cleanup orphaned image:", err);
    }
  };


  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    formSaved.current = true;
    
    if (isEditing && id) {
      updateVehicle(id, {
        make: formData.make,
        model: formData.model,
        variant: formData.variant,
        year: Number(formData.year),
        price: Number(formData.price),
        mileage: Number(formData.mileage),
        fuelType: formData.fuelType as 'Petrol' | 'Diesel' | 'CNG' | 'Electric',
        transmission: formData.transmission as 'Manual' | 'Automatic',
        engine: formData.engine || 'Standard',
        color: formData.color || 'Standard',
        ownership: formData.ownership,
        registration: formData.registration,
        description: formData.description,
        instagramReel: formData.instagramReel,
        images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800'],
      });
    } else {
      const newVehicle: Vehicle = {
        id: 'v' + Date.now().toString(),
        make: formData.make,
        model: formData.model,
        variant: formData.variant,
        year: Number(formData.year),
        price: Number(formData.price),
        mileage: Number(formData.mileage),
        fuelType: formData.fuelType as 'Petrol' | 'Diesel' | 'CNG' | 'Electric',
        transmission: formData.transmission as 'Manual' | 'Automatic',
        engine: formData.engine || 'Standard',
        color: formData.color || 'Standard',
        ownership: formData.ownership,
        registration: formData.registration,
        description: formData.description,
        instagramReel: formData.instagramReel,
        images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800'],
        features: ['Air Conditioning', 'Power Steering'], 
        status: 'Available',
      };
      addVehicle(newVehicle);
    }
    
    navigate('/dealer-management/inventory');
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="cyber-badge mb-2">{isEditing ? 'MODIFY RECORD' : 'NEW ENTRY'}</span>
          <h1 className="cyber-heading text-2xl sm:text-3xl mt-1">{isEditing ? 'Edit Vehicle Details' : 'Add New Showroom Vehicle'}</h1>
          <p className="text-slate-400 text-xs mt-1.5 font-mono uppercase tracking-wider">{isEditing ? 'Update the specifications and media for this listing in the inventory.' : 'Fill in the technical specifications and upload images to publish a new car.'}</p>
        </div>
        <div className="flex gap-2.5 w-full sm:w-auto">
          <Link 
            to="/dealer-management/inventory" 
            className="flex-grow sm:flex-grow-0 text-center px-4 sm:px-5 py-3 bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg text-xs font-bold tracking-widest font-mono uppercase transition-all"
          >
            Cancel
          </Link>
          <button 
            type="submit" 
            className="flex-grow sm:flex-grow-0 text-center px-4 sm:px-6 py-3 bg-[#DC2626] hover:bg-[#B91C1C] text-white border border-red-500/40 rounded-lg text-xs font-bold tracking-widest font-mono uppercase transition-all shadow-[0_0_15px_rgba(220,38,38,0.3)]"
          >
            {isEditing ? 'Save Changes' : 'Publish Vehicle'}
          </button>
        </div>
      </div>

      <div className="cyber-card p-5 sm:p-7 md:p-8 space-y-8 text-slate-300">
        
        {/* Basic Info */}
        <div>
          <h2 className="cyber-heading text-sm text-[#EF4444] mb-6 border-b border-red-900/30 pb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" /> Basic Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Make *</label>
              <input required name="make" value={formData.make} onChange={handleChange} placeholder="e.g. Honda" className="w-full flex h-11 items-center rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-[#EF4444] transition-all font-mono" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Model *</label>
              <input required name="model" value={formData.model} onChange={handleChange} placeholder="e.g. City" className="w-full flex h-11 items-center rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-[#EF4444] transition-all font-mono" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Variant</label>
              <input name="variant" value={formData.variant} onChange={handleChange} placeholder="e.g. ZX CVT" className="w-full flex h-11 items-center rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-[#EF4444] transition-all font-mono" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Manufacturing Year *</label>
              <input required type="number" name="year" value={formData.year} onChange={handleChange} placeholder="2020" className="w-full flex h-11 items-center rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-[#EF4444] transition-all font-mono" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Price (₹) *</label>
              <input required type="number" name="price" value={formData.price} onChange={handleChange} placeholder="1125000" className="w-full flex h-11 items-center rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-[#EF4444] transition-all font-mono" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Registration Number</label>
              <input name="registration" value={formData.registration} onChange={handleChange} placeholder="MH-04-XX-XXXX" className="w-full flex h-11 items-center rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-[#EF4444] transition-all font-mono" />
            </div>
          </div>
        </div>

        {/* Technical Specs */}
        <div>
          <h2 className="cyber-heading text-sm text-[#EF4444] mb-6 border-b border-red-900/30 pb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" /> Technical Specifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Fuel Type</label>
              <select name="fuelType" value={formData.fuelType} onChange={handleChange} className="flex h-11 w-full items-center justify-between rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-2 text-xs text-slate-200 outline-none focus:border-[#EF4444] transition-all font-mono uppercase tracking-wider">
                <option className="bg-[#0D121D] text-white">Petrol</option>
                <option className="bg-[#0D121D] text-white">Diesel</option>
                <option className="bg-[#0D121D] text-white">CNG</option>
                <option className="bg-[#0D121D] text-white">Electric</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Transmission</label>
              <select name="transmission" value={formData.transmission} onChange={handleChange} className="flex h-11 w-full items-center justify-between rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-2 text-xs text-slate-200 outline-none focus:border-[#EF4444] transition-all font-mono uppercase tracking-wider">
                <option className="bg-[#0D121D] text-white">Manual</option>
                <option className="bg-[#0D121D] text-white">Automatic</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Mileage (km) *</label>
              <input required type="number" name="mileage" value={formData.mileage} onChange={handleChange} placeholder="45000" className="w-full flex h-11 items-center rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-[#EF4444] transition-all font-mono" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Ownership</label>
              <select name="ownership" value={formData.ownership} onChange={handleChange} className="flex h-11 w-full items-center justify-between rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-2 text-xs text-slate-200 outline-none focus:border-[#EF4444] transition-all font-mono uppercase tracking-wider">
                <option className="bg-[#0D121D] text-white">1st Owner</option>
                <option className="bg-[#0D121D] text-white">2nd Owner</option>
                <option className="bg-[#0D121D] text-white">3rd+ Owner</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Engine CC</label>
              <input name="engine" value={formData.engine} onChange={handleChange} placeholder="e.g. 1498 cc" className="w-full flex h-11 items-center rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-[#EF4444] transition-all font-mono" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Color</label>
              <input name="color" value={formData.color} onChange={handleChange} placeholder="e.g. Radiant Red" className="w-full flex h-11 items-center rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-[#EF4444] transition-all font-mono" />
            </div>
          </div>
        </div>

        {/* Media */}
        <div>
          <h2 className="cyber-heading text-sm text-[#EF4444] mb-6 border-b border-red-900/30 pb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" /> Vehicle Gallery
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {images.map((img, i) => (
              <div 
                key={`${img}-${i}`} 
                draggable
                onDragStart={(e) => handleDragStart(e, i)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, i)}
                onDragEnd={handleDragEnd}
                className={`relative aspect-video rounded-lg overflow-hidden border ${draggedIdx === i ? 'border-[#EF4444] opacity-50' : 'border-red-900/40'} group cursor-move`}
              >
                <img src={img} alt={`Preview ${i}`} className="w-full h-full object-cover pointer-events-none" />
                <div className="absolute top-2 left-2 bg-[#080C14]/90 text-white text-[8px] font-bold px-1.5 py-0.5 rounded font-mono border border-red-900/40 shadow-sm pointer-events-none">
                  {i === 0 ? 'COVER' : `#${i + 1}`}
                </div>
                <button 
                  type="button" 
                  onClick={(e) => { e.stopPropagation(); removeImage(i); }}
                  className="absolute top-2 right-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-md"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            <label className="border-2 border-dashed border-red-900/50 rounded-lg aspect-video flex flex-col items-center justify-center p-4 text-center bg-[#080C14]/60 hover:bg-red-950/20 text-slate-400 hover:text-white transition-all cursor-pointer font-mono text-xs hover:border-[#EF4444]">
              <UploadCloud className="w-8 h-8 mb-2 text-[#EF4444]" />
              <span className="font-bold uppercase tracking-wider text-[10px]">
                {isCompressing ? 'Uploading...' : 'Add Images'}
              </span>
              <input type="file" multiple accept="image/*" disabled={isCompressing} onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
          <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mt-2">You can select multiple photos to upload. Drag and drop images to reorder them. The first photo is used as the showroom cover.</p>
        </div>

        {/* Instagram Reel Link */}
        <div>
          <h2 className="cyber-heading text-sm text-[#EF4444] mb-4 border-b border-red-900/30 pb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" /> Instagram Reel Link
          </h2>
          <p className="text-slate-400 text-xs font-mono uppercase tracking-wider mb-4 leading-relaxed">Add a highlighted Instagram Reel showcasing this vehicle. This will be prominently shown to customers so they can view interactive social proof directly.</p>
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Instagram Reel URL</label>
            <input 
              name="instagramReel" 
              type="url" 
              value={formData.instagramReel} 
              onChange={handleChange} 
              placeholder="e.g. https://www.instagram.com/reel/C8O7w-pS9f3/" 
              className="w-full flex h-11 items-center rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-[#EF4444] transition-all font-mono" 
            />
          </div>
        </div>

        <div>
          <h2 className="cyber-heading text-sm text-[#EF4444] mb-4 border-b border-red-900/30 pb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" /> Description & Notes
          </h2>
          <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Enter any specific vehicle features, condition details, warranty, or custom service history notes..." className="flex w-full rounded-lg border border-red-900/40 bg-[#0B0F17] px-4 py-3 text-xs text-slate-200 placeholder-slate-600 min-h-[120px] outline-none focus:border-[#EF4444] transition-all font-mono" />
        </div>

      </div>
    </form>
  );
}
