
import React from 'react';
import { CLINIC_INFO } from '../constants.tsx';

const Appointment: React.FC = () => {
  return (
    <section id="appointment" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-32">
          
          {/* Left Side: Contact Information */}
          <div className="reveal">
            <div className="mb-12">
              <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-4">Get in touch</h2>
              <h3 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tighter leading-[0.9] mb-6">
                Consult with <br />
                <span className="text-gray-300 italic font-serif">our specialists.</span>
              </h3>
              <p className="text-gray-500 font-medium max-w-sm leading-relaxed">
                Experience world-class dental care in Hyderabad. Our team is ready to help you achieve your perfect smile.
              </p>
            </div>
            
            <div className="space-y-12">
              <div className="flex gap-8 group">
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl border border-gray-100 flex items-center justify-center text-gray-400 transition-all duration-500 group-hover:border-gray-900 group-hover:text-gray-900">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.3em] mb-2">Our Studio</p>
                  <p className="text-2xl font-bold text-gray-900 leading-tight max-w-xs tracking-tight">
                    {CLINIC_INFO.address}
                  </p>
                  <p className="text-sm text-gray-400 mt-2 font-medium">{CLINIC_INFO.landmark}</p>
                </div>
              </div>

              <div className="flex gap-8 group">
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl border border-gray-100 flex items-center justify-center text-gray-400 transition-all duration-500 group-hover:border-gray-900 group-hover:text-gray-900">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.3em] mb-2">Call/WhatsApp</p>
                  <p className="text-2xl font-bold text-gray-900 tracking-tight">{CLINIC_INFO.phone}</p>
                  <p className="text-sm text-gray-400 mt-1 font-medium italic">Timing: {CLINIC_INFO.timing.weekdays}</p>
                </div>
              </div>

              <div className="flex gap-8 group">
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl border border-gray-100 flex items-center justify-center text-gray-400 transition-all duration-500 group-hover:border-gray-900 group-hover:text-gray-900">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.3em] mb-2">Email</p>
                  <p className="text-2xl font-bold text-gray-900 tracking-tight">{CLINIC_INFO.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Appointment Form */}
          <div className="reveal delay-200">
            <div className="bg-white p-12 md:p-16 rounded-[60px] border border-gray-100 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.06)] relative overflow-hidden">
              <form className="relative z-10 space-y-10" onSubmit={e => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-gray-50/50 border-b-2 border-transparent border-gray-100 rounded-2xl px-8 py-5 text-gray-900 font-semibold focus:border-gray-900 focus:bg-white outline-none transition-all" 
                      placeholder="Enter your name" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Phone</label>
                    <input 
                      type="tel" 
                      className="w-full bg-gray-50/50 border-b-2 border-transparent border-gray-100 rounded-2xl px-8 py-5 text-gray-900 font-semibold focus:border-gray-900 focus:bg-white outline-none transition-all" 
                      placeholder="+91" 
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Service</label>
                  <div className="relative">
                    <select className="w-full bg-gray-50/50 border-b-2 border-transparent border-gray-100 rounded-2xl px-8 py-5 text-gray-900 font-semibold focus:border-gray-900 focus:bg-white outline-none transition-all appearance-none cursor-pointer">
                      <option>Porcelain Veneers</option>
                      <option>Dental Implants</option>
                      <option>Invisalign® Clear Aligners</option>
                      <option>Microscopic Root Canal</option>
                    </select>
                    <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Message</label>
                  <textarea 
                    className="w-full bg-gray-50/50 border-b-2 border-transparent border-gray-100 rounded-2xl px-8 py-5 text-gray-900 font-semibold focus:border-gray-900 focus:bg-white outline-none transition-all min-h-[150px]" 
                    placeholder="Tell us about your dental goals..."
                  ></textarea>
                </div>

                <button className="w-full bg-gray-900 text-white font-black text-[10px] uppercase tracking-[0.3em] py-6 rounded-3xl hover:bg-blue-600 hover:shadow-2xl transition-all active:scale-[0.98] flex items-center justify-center gap-4">
                  Request Callback
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map Part - Updated for Hyderabad Jubilee Hills */}
        <div className="reveal">
          <div className="w-full h-[600px] rounded-[60px] overflow-hidden border border-gray-100 shadow-sm relative group cursor-crosshair">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.666687084534!2d78.40112817596045!3d17.427777814588965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9149021e8605%3A0x6b4474f17743d56a!2sRoad%20No.%2036%2C%20Jubilee%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1716381234567!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(0.6) contrast(1.1) brightness(1.05)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Aurum Studio Map"
              className="transition-all duration-1000 group-hover:grayscale-0"
            ></iframe>
            
            <div className="absolute top-10 left-10 hidden md:block max-w-[280px]">
              <div className="bg-white/95 backdrop-blur-md p-8 rounded-[40px] shadow-2xl border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center text-white">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>
                   </div>
                   <p className="font-black text-[10px] uppercase tracking-widest text-gray-400">Our Studio</p>
                </div>
                <p className="text-sm font-bold text-gray-900 leading-snug">
                  Plot 1205, Rd 36, Jubilee Hills, Hyderabad
                </p>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-600 hover:text-gray-900 transition-colors"
                >
                  Navigate Now ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;
