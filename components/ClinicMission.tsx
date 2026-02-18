
import React from 'react';

const ClinicMission: React.FC = () => {
  return (
    <section className="relative py-32 bg-[#F9FBFC] overflow-hidden">
      {/* Background Radial Pattern */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="500" cy="500" r="100" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="500" cy="500" r="200" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="500" cy="500" r="300" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="500" cy="500" r="400" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="500" cy="500" r="500" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="500" cy="500" r="600" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Left/Center Text Content */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-y-24 gap-x-12">
            
            {/* About Section */}
            <div className="reveal border-l border-gray-900 pl-8">
              <h3 className="text-2xl font-bold tracking-tight mb-12 text-gray-900 uppercase">
                About the <br /> Project
              </h3>
              <p className="text-gray-600 leading-relaxed font-medium">
                This project is a landing page design for a modern dental clinic. The main task was to create a website that builds trust, communicates professionalism, and helps patients easily book an appointment online.
              </p>
            </div>

            {/* Goals Section */}
            <div className="reveal border-l border-gray-900 pl-8 lg:mt-0">
              <h3 className="text-2xl font-bold tracking-tight mb-12 text-gray-900 uppercase">
                Goals
              </h3>
              <p className="text-gray-600 leading-relaxed font-medium">
                Create a modern and trustworthy landing page that clearly presents services, builds patient trust, and simplifies appointment booking.
              </p>
            </div>

            {/* Solution Section (Shifted) */}
            <div className="reveal border-l border-gray-900 pl-8 md:col-start-1 lg:mt-12">
              <h3 className="text-2xl font-bold tracking-tight mb-12 text-gray-900 uppercase">
                Solution
              </h3>
              <p className="text-gray-600 leading-relaxed font-medium">
                A clean design with calm colors, structured content, and strong CTAs — making the clinic look professional while ensuring patients can book in just a few clicks.
              </p>
            </div>

            {/* Bottom Tagline for Layout Balance */}
            <div className="hidden md:flex flex-col justify-end items-end lg:pr-12 lg:pb-4">
              <div className="text-right">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] leading-tight">
                  Clean Design,
                </p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] leading-tight">
                  Clear User Journey
                </p>
              </div>
            </div>
          </div>

          {/* Large Right Image */}
          <div className="lg:col-span-4 reveal delay-300 h-full">
            <div className="sticky top-32">
              <div className="rounded-[40px] overflow-hidden shadow-2xl bg-gray-100 aspect-[3/4] lg:aspect-auto lg:h-[700px]">
                <img 
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" 
                  alt="Modern Dental Microscope" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Page Marker */}
        <div className="mt-20 flex justify-between items-center text-[10px] font-bold text-gray-300 uppercase tracking-widest">
          <span>// 01</span>
        </div>
      </div>
    </section>
  );
};

export default ClinicMission;
