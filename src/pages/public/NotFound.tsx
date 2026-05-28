import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Search, Building2 } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20 bg-slate-50">
      <div className="max-w-md w-full text-center space-y-8 bg-white/70 backdrop-blur-md p-10 rounded-3xl border border-white shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
        
        {/* Animated Icon Wrapper */}
        <div className="relative flex justify-center">
          <div className="absolute inset-0 bg-[var(--color-accent)]/10 blur-xl rounded-full w-24 h-24 mx-auto animate-pulse"></div>
          <div className="relative w-24 h-24 bg-white border border-slate-100 shadow-md rounded-2xl flex items-center justify-center text-[var(--color-primary)]">
            <Building2 className="w-12 h-12 stroke-[1.5] animate-bounce" />
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-8xl font-black tracking-tight text-[var(--color-primary)]">
            404
          </h1>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
            Property Not Found
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed max-w-sm mx-auto">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Let's get you back on track.
          </p>
        </div>

        {/* Search Helper or Quick Actions */}
        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 bg-[var(--color-primary)] text-white px-6 py-3 rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-[var(--color-primary-light)] transition-colors shadow-sm"
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          
          <Link
            to="/rentals"
            className="flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors shadow-sm"
          >
            <Search className="w-4 h-4 text-[var(--color-accent)]" />
            Browse Rentals
          </Link>
        </div>

        <div className="pt-6 border-t border-slate-100">
          <Link
            to={-1 as any}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[var(--color-accent)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Go Back to Previous Page
          </Link>
        </div>

      </div>
    </div>
  );
}
