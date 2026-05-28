import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return null; // Admin has its own layout
  }

  const navLinks = [
    { name: 'Find Rentals', path: '/rentals' },
    { name: 'List Your Property', path: '/contact' },
    { name: 'Our Services', path: '/services' },
    { name: 'About Us', path: '/about' }
  ];

  return (
    <nav className="absolute top-0 inset-x-0 z-50 transition-all text-sm pt-4">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center bg-white/60 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.1)] rounded-2xl px-4 md:px-8">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 md:gap-3 group py-2" onClick={() => setIsOpen(false)}>
              <img src="./logo.png" alt="KHP Property Management" className="h-10 md:h-12 lg:h-16 w-auto object-contain" />
              <div className="flex flex-col">
                <span className="font-bold text-[var(--color-primary)] text-sm md:text-sm lg:text-base leading-tight uppercase tracking-wider">KHP Estates</span>
                <span className="text-[9px] sm:text-[10px] lg:text-xs text-slate-500 font-medium">And Property Management Ltd.</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8 font-medium text-slate-600 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "hover:text-[var(--color-accent)] transition-colors whitespace-nowrap",
                  location.pathname === link.path && "text-[var(--color-primary)] font-bold"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="bg-[var(--color-accent)] text-white px-6 py-2 rounded text-sm font-bold uppercase tracking-wider hover:bg-[var(--color-accent-hover)] transition-colors shadow-sm whitespace-nowrap">
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-[var(--color-primary)] focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "fixed inset-0 top-24 bg-white/90 backdrop-blur-xl z-40 transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col px-6 pt-4 pb-12 space-y-6 overflow-y-auto">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-[var(--color-primary)] border-b border-slate-100 pb-4 uppercase tracking-widest text-sm hover:text-[var(--color-accent)] transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="w-full text-center bg-[var(--color-accent)] text-white px-6 py-3 rounded text-sm font-bold uppercase tracking-wider mt-4 hover:bg-[var(--color-accent-hover)] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
}
