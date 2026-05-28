import React from 'react';
import { Building2 } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-[70vh] bg-slate-50 pt-32 pb-16 flex flex-col items-center justify-center text-center px-4">
      <Building2 className="w-16 h-16 text-[var(--color-accent)] mb-6" />
      <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-primary)] mb-6 uppercase tracking-tight">
        About <span className="text-[var(--color-accent)] italic">Us</span>
      </h1>
      <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
        KHP Property Management is Kampala's premier real estate partner, dedicated to providing unparalleled living and business experiences. With a commitment to excellence and a curated portfolio of exclusive residential and commercial properties, we elevate the standard of living and working across Uganda's vibrant capital.
      </p>
    </div>
  );
}
