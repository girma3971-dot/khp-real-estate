import React, { useState, useEffect } from 'react';
import { useProperties } from '../../context/PropertyContext';
import PropertyCard from '../../components/PropertyCard';
import { Search, MapPin, Building2, Wallet } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export default function Rentals() {
  const { properties } = useProperties();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [filterNeighborhood, setFilterNeighborhood] = useState(searchParams.get('neighborhood') || 'All');
  const [filterType, setFilterType] = useState(searchParams.get('type') || 'All');
  const [filterBudget, setFilterBudget] = useState(searchParams.get('budget') || 'All');

  // Update URL purely as a reflection of state, without forcing reload
  useEffect(() => {
    const params = new URLSearchParams();
    if (filterNeighborhood !== 'All') params.set('neighborhood', filterNeighborhood);
    if (filterType !== 'All') params.set('type', filterType);
    if (filterBudget !== 'All') params.set('budget', filterBudget);
    setSearchParams(params, { replace: true });
  }, [filterNeighborhood, filterType, filterBudget, setSearchParams]);

  const filteredProperties = properties.filter(prop => {
    if (filterNeighborhood !== 'All' && prop.neighborhood !== filterNeighborhood) return false;
    if (filterType !== 'All' && prop.propertyType !== filterType) return false;
    
    if (filterBudget !== 'All') {
      const priceUGX = prop.currency === 'USD' ? prop.priceMonthly * 3800 : prop.priceMonthly;
      if (filterBudget === '300kTo1m' && (priceUGX < 300000 || priceUGX > 1000000)) return false;
      if (filterBudget === '1mTo2m' && (priceUGX <= 1000000 || priceUGX > 2000000)) return false;
      if (filterBudget === '2mTo3m' && (priceUGX <= 2000000 || priceUGX > 3000000)) return false;
    }
    
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Filter Bar */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-8 uppercase tracking-tight">Available <span className="text-[var(--color-accent)] italic">Rentals</span></h1>
          
          <div className="bg-white rounded-lg shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] p-4 border border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Neighborhood</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <MapPin className="w-4 h-4 text-[var(--color-accent)]" />
                  </div>
                  <select 
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded text-sm text-slate-700 outline-none focus:border-[var(--color-accent)] transition-colors appearance-none"
                    value={filterNeighborhood}
                    onChange={(e) => setFilterNeighborhood(e.target.value)}
                  >
                    <option value="All">All Areas</option>
                    <option value="Kololo">Kololo</option>
                    <option value="Naguru">Naguru</option>
                    <option value="Nakasero">Nakasero</option>
                    <option value="Munyonyo">Munyonyo</option>
                    <option value="Bugolobi">Bugolobi</option>
                    <option value="Muyenga">Muyenga</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Property Type</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Building2 className="w-4 h-4 text-[var(--color-accent)]" />
                  </div>
                  <select 
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded text-sm text-slate-700 outline-none focus:border-[var(--color-accent)] transition-colors appearance-none"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <option value="All">All Types</option>
                    <option value="Apartment">Apartment</option>
                    <option value="House">House</option>
                    <option value="Townhouse">Townhouse</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Office">Office Space</option>
                    <option value="Retail">Retail</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Budget Range</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Wallet className="w-4 h-4 text-[var(--color-accent)]" />
                  </div>
                  <select 
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded text-sm text-slate-700 outline-none focus:border-[var(--color-accent)] transition-colors appearance-none"
                    value={filterBudget}
                    onChange={(e) => setFilterBudget(e.target.value)}
                  >
                    <option value="All">Any Budget</option>
                    <option value="300kTo1m">UGX 300K - 1M / mo</option>
                    <option value="1mTo2m">UGX 1M - 2M / mo</option>
                    <option value="2mTo3m">UGX 2M - 3M / mo</option>
                  </select>
                </div>
              </div>
              
              <div className="flex items-center justify-center">
                <div className="text-sm font-bold text-slate-500 bg-slate-100 w-full h-[42px] flex items-center justify-center rounded">
                  {filteredProperties.length} Results
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {filteredProperties.length === 0 ? (
          <div className="text-center py-32 bg-white rounded-lg border border-dashed border-slate-300">
            <h3 className="text-lg font-bold text-[var(--color-primary)] mb-2 uppercase">No matches found</h3>
            <p className="text-slate-500">Try adjusting your filters to discover more properties.</p>
            <button 
              onClick={() => { setFilterNeighborhood('All'); setFilterType('All'); setFilterBudget('All'); }}
              className="mt-6 text-[var(--color-accent)] font-bold uppercase text-sm hover:text-[var(--color-accent-hover)] transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
