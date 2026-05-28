import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProperties } from '../../context/PropertyContext';
import { MapPin, BedDouble, Bath, Square, ArrowLeft, CheckCircle, Phone, MessageCircle } from 'lucide-react';
import { cn } from '../../utils';

export default function PropertyDetails() {
  const { id } = useParams();
  const { properties } = useProperties();
  const property = properties.find(p => p.id === id);
  const [activeImage, setActiveImage] = useState<string>('');

  useEffect(() => {
    if (property && property.imageUrls.length > 0) {
      setActiveImage(property.imageUrls[0]);
    }
  }, [property]);

  if (!property) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex flex-col items-center justify-center bg-slate-50 px-4">
        <h1 className="text-2xl font-bold text-[var(--color-primary)] mb-4">Property Not Found</h1>
        <Link to="/rentals" className="text-[var(--color-accent)] font-bold uppercase text-sm flex items-center gap-2 hover:opacity-80 transition-opacity">
          <ArrowLeft className="w-4 h-4" /> Back to Rentals
        </Link>
      </div>
    );
  }

  const formatPrice = (price: number, currency: string) => {
    return currency === 'UGX' ? `UGX ${price.toLocaleString()}` : `$${price.toLocaleString()}`;
  };

  const whatsappMessage = encodeURIComponent(`Hello KHP Estates, I am interested in details for "${property.title}" located in ${property.neighborhood}.`);

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation */}
        <div className="mb-8">
          <Link to="/rentals" className="inline-flex items-center text-sm font-bold text-[var(--color-accent)] hover:text-[var(--color-primary)] transition-colors uppercase tracking-wider">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to listings
          </Link>
        </div>

        {/* Hero Identity */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className={cn(
                "text-[10px] font-bold px-2.5 py-1 rounded w-max uppercase tracking-wider",
                property.isAvailable ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-800"
              )}>
                {property.isAvailable ? "Available Now" : "Currently Rented"}
              </span>
              <span className="flex items-center text-sm font-semibold text-slate-500 uppercase tracking-wider">
                <MapPin className="w-4 h-4 mr-1 text-[var(--color-accent)]" /> {property.neighborhood}, Kampala
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-[var(--color-primary)] leading-tight tracking-tight">
              {property.title}
            </h1>
          </div>
          <div className="text-left md:text-right">
            <div className="text-3xl font-bold text-[var(--color-primary)]">
              {formatPrice(property.priceMonthly, property.currency)}
            </div>
            <div className="text-sm text-slate-500 font-medium">per month</div>
          </div>
        </div>

        {/* Main Gallery */}
        <div className="mb-8">
          <div className="w-full h-[400px] md:h-[500px] rounded-lg overflow-hidden relative shadow-lg mb-4 bg-slate-200">
            <img 
              src={activeImage || property.imageUrls[0]} 
              alt={property.title} 
              className="w-full h-full object-cover"
            />
          </div>
          {property.imageUrls.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 snap-x hide-scrollbar">
              {property.imageUrls.map((url, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(url)}
                  className={cn(
                    "flex-shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden border-2 transition-all snap-start shadow-sm",
                    (activeImage || property.imageUrls[0]) === url ? "border-[var(--color-primary)] opacity-100 ring-2 ring-[var(--color-primary)] ring-offset-2" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <img src={url} alt={`${property.title} view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 space-y-12">
            {/* Quick Specs */}
            <div className="flex flex-wrap items-center gap-8 py-6 border-y border-slate-200">
              {property.bedrooms > 0 && (
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center text-[var(--color-accent)]">
                    <BedDouble className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-[var(--color-primary)]">{property.bedrooms}</div>
                    <div className="text-xs uppercase tracking-wider font-bold text-slate-500">Bedrooms</div>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center text-[var(--color-accent)]">
                  <Bath className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-bold text-[var(--color-primary)]">{property.bathrooms}</div>
                  <div className="text-xs uppercase tracking-wider font-bold text-slate-500">Bathrooms</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center text-[var(--color-accent)]">
                  <Square className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-bold text-[var(--color-primary)]">{property.squareMeters}</div>
                  <div className="text-xs uppercase tracking-wider font-bold text-slate-500">Square Meters</div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-bold text-[var(--color-primary)] mb-4 uppercase tracking-tight">Property Overview</h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            {property.amenities.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[var(--color-primary)] mb-6 uppercase tracking-tight">Features & Amenities</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {property.amenities.map(amenity => (
                    <div key={amenity} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[var(--color-accent)]" />
                      <span className="text-slate-700 font-medium">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1)] border border-slate-100 sticky top-24">
              <h3 className="text-lg font-bold text-[var(--color-primary)] mb-2 uppercase">Interested in this property?</h3>
              <p className="text-sm text-slate-500 mb-8">Contact our leasing agents instantly to schedule a viewing or inquire further.</p>
              
              <div className="space-y-4">
                <a 
                  href={`tel:+256749445501`}
                  className="w-full bg-[var(--color-primary)] text-white h-12 rounded flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wide hover:bg-[var(--color-primary-light)] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call Agent
                </a>
                <a 
                  href={`https://wa.me/256749445501?text=${whatsappMessage}`}
                  target="_blank" rel="noopener noreferrer"
                  className="w-full bg-[#25D366] text-white h-12 rounded flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wide hover:bg-[#20bd5a] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
                
                <div className="relative flex py-4 items-center">
                  <div className="flex-grow border-t border-slate-200"></div>
                  <span className="flex-shrink-0 mx-4 text-slate-400 text-xs font-bold uppercase text-center">Or</span>
                  <div className="flex-grow border-t border-slate-200"></div>
                </div>

                <Link 
                  to="/contact"
                  className="w-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] h-12 rounded flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wide hover:bg-slate-50 transition-colors"
                >
                  Send an Email
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
