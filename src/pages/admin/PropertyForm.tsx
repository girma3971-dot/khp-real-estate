import React, { useState, useRef } from 'react';
import { useProperties } from '../../context/PropertyContext';
import { useNavigate } from 'react-router-dom';
import { Property } from '../../types';
import { UploadCloud, Trash2 } from 'lucide-react';

export default function PropertyForm() {
  const { addProperty } = useProperties();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<Partial<Property>>({
    title: '',
    description: '',
    priceMonthly: 300000,
    currency: 'UGX',
    neighborhood: 'Kololo',
    propertyType: 'Apartment',
    bedrooms: 1,
    bathrooms: 1,
    squareMeters: 50,
    imageUrls: [],
    amenities: [],
    isAvailable: true,
    isFeatured: false
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          imageUrls: [...(prev.imageUrls || []), reader.result as string]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (indexToRemove: number) => {
    setFormData(prev => ({
      ...prev,
      imageUrls: prev.imageUrls?.filter((_, index) => index !== indexToRemove)
    }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'number') {
      setFormData(prev => ({ ...prev, [name]: Number(value) }));
    } else if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.priceMonthly) {
      alert("Title and Price are required.");
      return;
    }

    const newProperty: Property = {
      ...formData as Omit<Property, 'id' | 'createdAt'>,
      id: `prop-${Date.now()}`,
      createdAt: new Date().toISOString()
    };

    addProperty(newProperty);
    // Note: Here is where you would normally call Supabase DB insert 
    // e.g. supabase.from('properties').insert([newProperty])
    
    navigate('/admin/properties');
  };

  // Note: Here is where you would hook up Supabase Storage for real file uploads
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white shadow sm:rounded-lg border border-slate-100">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-slate-900 mb-6">Add New Property</h3>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* Title & Description */}
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
              <div className="sm:col-span-6">
                <label className="block text-sm font-medium text-slate-700">Property Title</label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] block w-full sm:text-sm border-slate-300 rounded-md border p-2"
                  />
                </div>
              </div>

              <div className="sm:col-span-6">
                <label className="block text-sm font-medium text-slate-700">Description</label>
                <div className="mt-1">
                  <textarea
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] block w-full sm:text-sm border-slate-300 rounded-md border p-2 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6 pt-5 border-t border-slate-200">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700">Monthly Price</label>
                <div className="mt-1">
                  <input
                    type="number"
                    name="priceMonthly"
                    required
                    min={0}
                    value={formData.priceMonthly}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] block w-full sm:text-sm border-slate-300 rounded-md border p-2"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700">Currency</label>
                <div className="mt-1">
                  <select
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] block w-full sm:text-sm border-slate-300 rounded-md border p-2 bg-white"
                  >
                    <option value="USD">USD</option>
                    <option value="UGX">UGX</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700">Size (m&sup2;)</label>
                <div className="mt-1">
                  <input
                    type="number"
                    name="squareMeters"
                    min={0}
                    value={formData.squareMeters}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] block w-full sm:text-sm border-slate-300 rounded-md border p-2"
                  />
                </div>
              </div>
              
              <div className="sm:col-span-3">
                <label className="block text-sm font-medium text-slate-700">Bedrooms</label>
                <div className="mt-1">
                  <input
                    type="number"
                    name="bedrooms"
                    min={0}
                    value={formData.bedrooms}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] block w-full sm:text-sm border-slate-300 rounded-md border p-2"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label className="block text-sm font-medium text-slate-700">Bathrooms</label>
                <div className="mt-1">
                  <input
                    type="number"
                    name="bathrooms"
                    min={0}
                    step={0.5}
                    value={formData.bathrooms}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] block w-full sm:text-sm border-slate-300 rounded-md border p-2"
                  />
                </div>
              </div>
            </div>

            {/* Categorization */}
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6 pt-5 border-t border-slate-200">
              <div className="sm:col-span-3">
                <label className="block text-sm font-medium text-slate-700">Neighborhood</label>
                <div className="mt-1">
                  <select
                    name="neighborhood"
                    value={formData.neighborhood}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] block w-full sm:text-sm border-slate-300 rounded-md border p-2 bg-white"
                  >
                    <option value="Kololo">Kololo</option>
                    <option value="Naguru">Naguru</option>
                    <option value="Nakasero">Nakasero</option>
                    <option value="Munyonyo">Munyonyo</option>
                    <option value="Bugolobi">Bugolobi</option>
                    <option value="Muyenga">Muyenga</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label className="block text-sm font-medium text-slate-700">Property Type</label>
                <div className="mt-1">
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-[var(--color-accent)] focus:border-[var(--color-accent)] block w-full sm:text-sm border-slate-300 rounded-md border p-2 bg-white"
                  >
                    <option value="Apartment">Apartment</option>
                    <option value="House">House</option>
                    <option value="Townhouse">Townhouse</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Commercial">Commercial Building</option>
                    <option value="Office">Office Space</option>
                    <option value="Retail">Retail Shop</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Image Upload Area */}
            <div className="pt-5 border-t border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-2">Property Images</label>
              <div 
                className="w-full flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="space-y-1 text-center">
                  <UploadCloud className="mx-auto h-12 w-12 text-slate-400" />
                  <div className="flex text-sm text-slate-600 justify-center">
                    <span className="relative cursor-pointer bg-transparent rounded-md font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-[var(--color-accent)]">
                      <span>Upload files</span>
                      <input 
                        id="file-upload" 
                        name="file-upload" 
                        type="file" 
                        className="sr-only" 
                        multiple 
                        accept="image/*"
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                      />
                    </span>
                    <p className="pl-1">or click to browse</p>
                  </div>
                  <p className="text-xs text-slate-500">PNG, JPG, GIF up to 5MB</p>
                </div>
              </div>
              
              {formData.imageUrls && formData.imageUrls.length > 0 && (
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {formData.imageUrls.map((url, idx) => (
                    <div key={idx} className="relative rounded-md overflow-hidden aspect-video border border-slate-200 shadow-sm group">
                      <img src={url} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                      <button 
                        type="button" 
                        onClick={() => removeImage(idx)}
                        className="absolute top-2 right-2 bg-red-600/90 text-white p-1.5 rounded-md hover:bg-red-700 focus:outline-none opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md"
                        title="Remove image"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Toggles */}
            <div className="pt-5 border-t border-slate-200 space-y-4">
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="isAvailable"
                    name="isAvailable"
                    type="checkbox"
                    checked={formData.isAvailable}
                    onChange={handleChange}
                    className="focus:ring-[var(--color-accent)] h-4 w-4 text-[var(--color-accent)] border-slate-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="isAvailable" className="font-medium text-slate-700">Available to Rent</label>
                  <p className="text-slate-500">Uncheck if the property is off-market or currently rented.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="isFeatured"
                    name="isFeatured"
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={handleChange}
                    className="focus:ring-[var(--color-accent)] h-4 w-4 text-[var(--color-accent)] border-slate-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="isFeatured" className="font-medium text-slate-700">Featured Property</label>
                  <p className="text-slate-500">Featured properties appear at the top of the search results.</p>
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="pt-5 flex justify-end gap-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => navigate('/admin/properties')}
                className="bg-white py-2 px-4 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)] transition-colors cursor-pointer"
              >
                Save Property
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
