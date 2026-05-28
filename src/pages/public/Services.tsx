import React from 'react';
import { ShieldCheck, Banknote, Wrench } from 'lucide-react';

export default function Services() {
  return (
    <div className="min-h-[70vh] bg-slate-50 pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-[var(--color-primary)] mb-4 uppercase tracking-tight">Our <span className="text-[var(--color-accent)] italic">Services</span></h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
            We provide end-to-end management services for premium landlords, taking the stress out of owning rental property while maximizing your investment's potential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
          {/* Feature 1 */}
          <div className="flex flex-col items-center text-center space-y-4 group">
            <div className="w-16 h-16 rounded bg-white border border-[var(--color-accent)]/20 shadow-sm flex items-center justify-center text-[var(--color-accent)] group-hover:-translate-y-2 transition-transform duration-300">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-primary)]">Rigorous Tenant Screening</h3>
            <p className="text-slate-600 leading-relaxed max-w-xs">
              Comprehensive background, financial, and reference checks to ensure only high-quality, reliable tenants occupy your property.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center text-center space-y-4 group">
            <div className="w-16 h-16 rounded bg-white border border-[var(--color-accent)]/20 shadow-sm flex items-center justify-center text-[var(--color-accent)] group-hover:-translate-y-2 transition-transform duration-300">
              <Banknote className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-primary)]">Automated Rent Collection</h3>
            <p className="text-slate-600 leading-relaxed max-w-xs">
              Seamless digital rent collection, escrow management, and transparent monthly financial reporting delivered directly to you.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center text-center space-y-4 group">
            <div className="w-16 h-16 rounded bg-white border border-[var(--color-accent)]/20 shadow-sm flex items-center justify-center text-[var(--color-accent)] group-hover:-translate-y-2 transition-transform duration-300">
              <Wrench className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-primary)]">Premium Maintenance</h3>
            <p className="text-slate-600 leading-relaxed max-w-xs">
              In-house dedicated technicians for immediate response to repairs, preventative maintenance, and long-term property care.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
