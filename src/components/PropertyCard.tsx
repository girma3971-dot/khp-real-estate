import React from 'react';
import { Link } from 'react-router-dom';
import { Property } from '../types';
import { BedDouble, Bath, Square, MapPin, Phone, MessageCircle } from 'lucide-react';
import { cn } from '../utils';

interface PropertyCardProps {
  property: Property;
  key?: React.Key;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = (price: number, currency: string) => {
    if (currency === 'UGX') {
      return `UGX ${price.toLocaleString()}`;
    }
    return `$${price.toLocaleString()}`;
  };

  const whatsappMessage = encodeURIComponent(`Hello KHP Estates, I am reaching out regarding the rental listing in ${property.neighborhood}: ${property.title}`);

  return (
    <div className="group flex flex-col bg-white rounded-lg overflow-hidden shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-transform duration-200 border border-slate-100 h-full">
      {/* Top: Image Container */}
      <div className="relative h-44 overflow-hidden bg-slate-200">
        <img 
          src={property.imageUrls[0] || 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22800%22%20height%3D%22400%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20400%22%20preserveAspectRatio%3D%22none%22%3E%3Crect%20width%3D%22800%22%20height%3D%22400%22%20fill%3D%22%23e2e8f0%22%2F%3E%3Ctext%20x%3D%22400%22%20y%3D%22200%22%20fill%3D%22%2394a3b8%22%20font-family%3D%22sans-serif%22%20font-size%3D%2224%22%20text-anchor%3D%22middle%22%3ENo%20Image%3C%2Ftext%3E%3C%2Fsvg%3E'} 
          alt={property.title} 
          className="w-full h-full object-cover"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {property.isFeatured && (
            <span className="bg-[var(--color-accent)] text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider shadow-sm">
              Featured
            </span>
          )}
          <span className={cn(
            "text-white text-[10px] font-bold px-2 py-1 rounded w-max uppercase tracking-wider shadow-sm",
            property.isAvailable ? "bg-emerald-500" : "bg-slate-600"
          )}>
            {property.isAvailable ? "Available" : "Will Open Soon"}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xl font-bold text-slate-800">
            {formatPrice(property.priceMonthly, property.currency)} <span className="text-xs text-slate-400 font-normal">/ mo</span>
          </span>
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{property.neighborhood}</span>
        </div>
        
        <h3 className="font-bold text-slate-900 mb-4 line-clamp-1 group-hover:text-[var(--color-accent)] transition-colors">
          {property.title}
        </h3>

        {/* Specs */}
        <div className="flex items-center gap-4 text-slate-500 text-xs mt-auto mb-6">
          {property.bedrooms > 0 && (
            <div className="flex items-center gap-1.5">
              <BedDouble className="w-4 h-4 text-[var(--color-accent)]" />
              <span>{property.bedrooms} Bed</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-[var(--color-accent)]" />
            <span>{property.bathrooms} Bath</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Square className="w-4 h-4 text-[var(--color-accent)]" />
            <span>{property.squareMeters} m&sup2;</span>
          </div>
        </div>

        {/* Bottom CTA Actions */}
        <div className="mt-auto pt-5">
          <Link 
            to={`/property/${property.id}`}
            className="w-full flex items-center justify-center border border-[var(--color-primary)] text-[var(--color-primary)] h-10 rounded text-sm font-bold uppercase tracking-wide hover:bg-[var(--color-primary)] hover:text-white transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
