
import React from 'react';
import { SERVICES, CLINIC_INFO } from '../constants.tsx';

const Services: React.FC = () => {
  return (
    <section id="services" className="relative py-32 bg-white overflow-hidden">
      {/* Dramatic Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none">
        <h2 className="text-[12rem] md:text-[22rem] font-black text-gray-50 tracking-tighter opacity-70">
          EXPERTISE
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center">
          
          {/* Header Info */}
          <div className="text-center mb-12 reveal">
            <h3 className="text-xs font-black text-blue-600 uppercase tracking-[0.4em] mb-4">Our Services</h3>
            <p className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tighter">Advanced Care Tailored for You</p>
          </div>

          {/* Stacked Image Slider Container */}
          <div className="relative w-full max-w-lg aspect-square mb-20 reveal delay-200 group">
            
            {/* Background Layers (The "Stack") */}
            <div className="absolute inset-0 bg-blue-900 rounded-[40px] rotate-[-6deg] scale-[0.92] opacity-20 transition-transform duration-700 group-hover:rotate-[-12deg] group-hover:scale-[0.88]"></div>
            <div className="absolute inset-0 bg-blue-700 rounded-[40px] rotate-[4deg] scale-[0.95] opacity-40 transition-transform duration-700 group-hover:rotate-[8deg] group-hover:scale-[0.92]"></div>
            <div className="absolute inset-0 bg-blue-500 rounded-[40px] rotate-[-2deg] scale-[0.98] opacity-60 transition-transform duration-700 group-hover:rotate-[-5deg] group-hover:scale-[0.96]"></div>
            
            {/* Primary Image Card */}
            <div className="absolute inset-0 bg-white rounded-[40px] shadow-2xl overflow-hidden transition-all duration-700 group-hover:scale-[1.02] group-hover:-translate-y-4">
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800" 
                alt="Expert Dental Care" 
                className="w-full h-full object-cover"
              />
              
              {/* Offer Overlay */}
              <div className="absolute bottom-10 left-0 w-full text-center">
                <p className="text-white text-xs font-black tracking-[0.2em] uppercase drop-shadow-lg">
                  We have an offer for you!
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Info & CTA */}
          <div className="flex flex-col items-center text-center max-w-sm reveal delay-400">
            <button className="bg-gray-900 text-white px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest flex items-center gap-3 hover:bg-blue-600 hover:shadow-2xl transition-all active:scale-95 mb-10">
              Book Appointment
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </button>
            
            <p className="text-sm text-gray-400 leading-relaxed font-medium">
              Toothcare ensures experienced Dental Surgeon, modern and disinfected equipment, trained dentist for Children.
            </p>
          </div>

        </div>

        {/* Secondary Services Grid (Condensed) */}
        <div className="mt-32 grid grid-cols-2 lg:grid-cols-4 gap-6 reveal delay-500">
          {SERVICES.slice(0, 4).map((service) => (
            <div key={service.id} className="bg-gray-50 p-8 rounded-[32px] border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-xl transition-all group">
              <div className="text-2xl mb-4 group-hover:scale-110 transition-transform">{service.icon}</div>
              <h4 className="font-bold text-gray-900 mb-2">{service.title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
