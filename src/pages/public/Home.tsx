import React, { useState } from 'react';
import { useProperties } from '../../context/PropertyContext';
import PropertyCard from '../../components/PropertyCard';
import { Search, MapPin, Building2, Wallet, ShieldCheck, Banknote, Wrench, Mail, Phone, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const { properties } = useProperties();
  const [filterNeighborhood, setFilterNeighborhood] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [filterBudget, setFilterBudget] = useState('All');

  const filteredProperties = properties.filter(prop => {
    if (filterNeighborhood !== 'All' && prop.neighborhood !== filterNeighborhood) return false;
    if (filterType !== 'All' && prop.propertyType !== filterType) return false;
    return prop.isFeatured; // Only show featured on home page
  }).slice(0, 3);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (filterNeighborhood !== 'All') params.set('neighborhood', filterNeighborhood);
    if (filterType !== 'All') params.set('type', filterType);
    if (filterBudget !== 'All') params.set('budget', filterBudget);
    navigate(`/rentals?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* Cinematic Hero Section */}
      <section 
        className="relative h-[65vh] min-h-[500px] w-full flex flex-col items-center justify-center pt-16"
        style={{ background: `linear-gradient(to bottom, rgba(10,25,47,0.2), rgba(15,23,42,0.6)), url('./hero.jpg') center/cover` }}
      >
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto w-full">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-md">
            Premium Residential & <br className="hidden sm:block" /> Commercial Rentals in Kampala
          </h1>
          <p className="text-lg sm:text-xl text-slate-100 mb-12 max-w-2xl mx-auto font-medium drop-shadow-md">
            Discover curated luxury homes, modern apartments, and prime commercial spaces across Kampala’s finest neighborhoods.
          </p>
        </div>

        {/* Integrated Floating Search Bar */}
        <div className="absolute bottom-0 translate-y-1/2 w-[90%] max-w-5xl bg-white shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_10px_10px_-5px_rgba(0,0,0,0.04)] rounded-lg p-4 md:p-6 z-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Neighborhood</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <MapPin className="w-4 h-4 text-[var(--color-accent)]" />
                </div>
                <select 
                  title="Select Neighborhood"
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
                  title="Property Type"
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
                  title="Budget Range"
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

            <button 
              onClick={handleSearch}
              className="bg-[var(--color-primary)] text-white h-10 md:h-[42px] rounded flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wide hover:bg-[var(--color-primary-light)] transition-colors"
            >
              <Search className="w-4 h-4" />
              Search Availability
            </button>

          </div>
        </div>
      </section>

      {/* spacer for overlapping search bar */}
      <div className="h-64 sm:h-32 lg:h-24"></div>

      {/* Featured Rentals Grid */}
      <section id="rentals" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4 tracking-tight uppercase">Featured <span className="text-[var(--color-accent)] italic">Rentals</span></h2>
            <p className="text-slate-500 max-w-2xl text-lg">
              Explore our curated selection of properties available for immediate move-in across Kampala.
            </p>
          </div>
          <Link to="/rentals" className="text-sm font-bold text-[var(--color-accent)] mt-4 md:mt-0 pb-1 border-b-2 border-[var(--color-accent)] hover:text-[var(--color-accent-hover)] hover:border-[var(--color-accent-hover)] transition-colors uppercase tracking-widest inline-flex items-center gap-1">
            Explore All Properties <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        {filteredProperties.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-slate-300">
            <h3 className="text-lg font-medium text-slate-900 mb-2">No properties found</h3>
            <p className="text-slate-500">Try adjusting your search criteria to find available listings.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>

      {/* Landlord & Property Management Services Section */}
      <section id="services" className="bg-slate-50 py-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-4 tracking-tight uppercase">Maximize <span className="text-[var(--color-accent)] italic">Your Investment</span></h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
              We provide end-to-end management services for premium landlords, taking the stress out of owning rental property.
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
      </section>

      {/* Minimalist Inquiry & Contact Form Module */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-start">
          
          <div className="lg:pr-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 uppercase tracking-tight">Get <span className="text-[var(--color-accent)] italic">In Touch</span></h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              Whether you're looking for your next home or seeking professional management for your property, our team is ready to assist you.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start group">
                <div className="flex-shrink-0 mt-1 w-12 h-12 rounded bg-white shadow-sm flex items-center justify-center text-[var(--color-accent)] group-hover:bg-[var(--color-primary)] transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="ml-5 text-slate-700">
                  <p className="font-bold text-[var(--color-primary)] mb-1 uppercase tracking-wider text-sm">Kampala Office</p>
                  <p className="leading-relaxed">Entebbe Road<br/>Kampala, Uganda<br/><span className="text-xs text-slate-400">GPS: 0.30802, 32.57805</span></p>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="flex-shrink-0 mt-1 w-12 h-12 rounded bg-white shadow-sm flex items-center justify-center text-[var(--color-accent)] group-hover:bg-[var(--color-primary)] transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="ml-5 text-slate-700">
                  <p className="font-bold text-[var(--color-primary)] mb-1 uppercase tracking-wider text-sm">Phone</p>
                  <a href="tel:+256749445501" className="hover:text-[var(--color-accent)] transition-colors">+256 749 445 501</a>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="flex-shrink-0 mt-1 w-12 h-12 rounded bg-white shadow-sm flex items-center justify-center text-[var(--color-accent)] group-hover:bg-[var(--color-primary)] transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="ml-5 text-slate-700">
                  <p className="font-bold text-[var(--color-primary)] mb-1 uppercase tracking-wider text-sm">Email</p>
                  <a href="mailto:info@khppropertymanagement.com" className="hover:text-[var(--color-accent)] transition-colors">info@khppropertymanagement.com</a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-2xl shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1)] p-8 border border-slate-100">
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); navigate('/'); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Full Name</label>
                    <input 
                      type="text" 
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded text-slate-900 focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded text-slate-900 focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                      placeholder="+256..."
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded text-slate-900 focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                    placeholder="jane@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Message</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded text-slate-900 focus:outline-none focus:border-[var(--color-accent)] transition-colors resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[var(--color-primary)] text-white h-12 rounded flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wide hover:bg-[var(--color-primary-light)] transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
