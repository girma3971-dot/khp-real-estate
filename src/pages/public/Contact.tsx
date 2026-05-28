import React, { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMessages } from '../../context/MessageContext';

export default function Contact() {
  const navigate = useNavigate();
  const { addMessage } = useMessages();
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMessage(formData);
    alert('Message sent successfully! We will get back to you shortly.');
    navigate('/');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-[80vh] bg-slate-50 pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-[var(--color-primary)] mb-16 uppercase tracking-tight">Contact <span className="text-[var(--color-accent)] italic">Us</span></h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-start">
          <div className="lg:pr-12">
            <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-6">Get In Touch</h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              Whether you're looking for your next home or seeking professional management for your property, our team is ready to assist you with bespoke solutions.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start group">
                <div className="flex-shrink-0 mt-1 w-12 h-12 rounded bg-white shadow-sm flex items-center justify-center text-[var(--color-accent)] group-hover:bg-[var(--color-primary)] transition-colors">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="ml-5 text-slate-700">
                  <p className="font-bold text-[var(--color-primary)] mb-1 uppercase tracking-wider text-sm">Kampala Office</p>
                  <p className="leading-relaxed">Entebbe Road<br/>Kampala, Uganda<br/><span className="text-xs text-slate-400">GPS: 0.30802, 32.57805</span></p>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="flex-shrink-0 mt-1 w-12 h-12 rounded bg-white shadow-sm flex items-center justify-center text-[var(--color-accent)] group-hover:bg-[var(--color-primary)] transition-colors">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="ml-5 text-slate-700">
                  <p className="font-bold text-[var(--color-primary)] mb-1 uppercase tracking-wider text-sm">Phone</p>
                  <a href="tel:+256749445501" className="hover:text-[var(--color-accent)] transition-colors">+256 749 445 501</a>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="flex-shrink-0 mt-1 w-12 h-12 rounded bg-white shadow-sm flex items-center justify-center text-[var(--color-accent)] group-hover:bg-[var(--color-primary)] transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="ml-5 text-slate-700">
                  <p className="font-bold text-[var(--color-primary)] mb-1 uppercase tracking-wider text-sm">Email</p>
                  <a href="mailto:info@khppropertymanagement.com" className="hover:text-[var(--color-accent)] transition-colors">info@khppropertymanagement.com</a>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="flex-shrink-0 mt-1 w-12 h-12 rounded bg-white shadow-sm flex items-center justify-center text-[var(--color-accent)] group-hover:bg-[var(--color-primary)] transition-colors">
                  <div className="w-6 h-6 flex flex-col items-center justify-center font-bold text-sm">
                    Hrs
                  </div>
                </div>
                <div className="ml-5 text-slate-700">
                  <p className="font-bold text-[var(--color-primary)] mb-1 uppercase tracking-wider text-sm">Business Hours</p>
                  <p className="leading-relaxed text-sm">
                    Monday - Saturday: 09:00 - 17:00<br/>
                    Sunday: 09:00 - 14:00
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-lg shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1)] p-8 border border-slate-100">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Full Name</label>
                    <input 
                      type="text" 
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded text-slate-900 focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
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
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded text-slate-900 focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                    placeholder="jane@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Message</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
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
      </div>
    </div>
  );
}
