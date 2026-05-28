import React from 'react';
import { Building, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="footer" className="bg-slate-50 text-slate-600 py-16 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Col 1 */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group bg-white p-3 rounded-xl shadow-sm border border-slate-100 hover:border-slate-200 transition-colors">
              <img src="./logo.png" alt="KHP Property Management" className="h-16 w-auto object-contain" />
              <div className="flex flex-col text-left">
                <span className="font-bold text-[var(--color-primary)] text-lg leading-tight uppercase tracking-widest">KHP Estates</span>
                <span className="text-[10px] text-slate-500 font-medium">And Property Management Ltd.</span>
              </div>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed max-w-sm mt-4">
              Khp Estates And Property Management Ltd. We collect rent and arrears for landlords at a fair fee to ensure client satisfaction.
            </p>
            <div className="text-xs text-slate-500 pt-4">
              &copy; {new Date().getFullYear()} KHP Property Management. All rights reserved.
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h3 className="text-[var(--color-primary)] font-bold mb-6 uppercase tracking-wider text-sm">Explore Rentals</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/rentals?neighborhood=Kololo" className="hover:text-[var(--color-accent)] transition-colors inline-block text-slate-600">Kololo Apartments</Link></li>
              <li><Link to="/rentals?neighborhood=Naguru" className="hover:text-[var(--color-accent)] transition-colors inline-block text-slate-600">Naguru Villas</Link></li>
              <li><Link to="/rentals?neighborhood=Nakasero" className="hover:text-[var(--color-accent)] transition-colors inline-block text-slate-600">Nakasero Penthouses</Link></li>
              <li><Link to="/rentals?neighborhood=Munyonyo" className="hover:text-[var(--color-accent)] transition-colors inline-block text-slate-600">Munyonyo Lake Homes</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h3 className="text-[var(--color-primary)] font-bold mb-6 uppercase tracking-wider text-sm">For Property Owners</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/contact" className="hover:text-[var(--color-accent)] transition-colors inline-block text-slate-600">List Your Property</Link></li>
              <li><Link to="/services" className="hover:text-[var(--color-accent)] transition-colors inline-block text-slate-600">Management Services</Link></li>
              <li><Link to="/about" className="hover:text-[var(--color-accent)] transition-colors inline-block text-slate-600">About KHP</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h3 className="text-[var(--color-primary)] font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[var(--color-accent)]" /> Entebbe Road, Kampala</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-[var(--color-accent)]" /> <a href="tel:+256701317009" className="hover:text-[var(--color-primary)] transition-colors">0701 317 009</a></li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-[var(--color-accent)]" /> <a href="mailto:info@khppropertymanagement.com" className="hover:text-[var(--color-primary)] transition-colors">info@khppropertymanagement.com</a></li>
            </ul>
            <div className="mt-6">
              <a href="https://facebook.com/270721046645615" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--color-accent)] transition-colors text-sm font-medium">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
                Follow us on Facebook
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
