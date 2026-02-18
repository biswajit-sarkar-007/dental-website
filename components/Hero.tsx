
import React, { useEffect } from 'react';
import { CLINIC_INFO } from '../constants.tsx';

const Hero: React.FC = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative min-h-screen pt-44 pb-20 overflow-hidden bg-white">
      {/* Enhanced Multi-Layered Technical Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden select-none pointer-events-none">
        
        {/* Layer 1: Animated Mesh Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(239,246,255,1)_0%,rgba(255,255,255,1)_100%)]">
          <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-blue-100/30 blur-[120px] rounded-full animate-mesh-1"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-50/40 blur-[100px] rounded-full animate-mesh-2"></div>
        </div>

        {/* Layer 2: Precise Medical Grid with Faded Edges */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px), linear-gradient(#000 0.5px, transparent 0.5px), linear-gradient(to right, #000 0.5px, transparent 0.5px)`,
          backgroundSize: '40px 40px, 80px 80px, 80px 80px',
          maskImage: 'radial-gradient(ellipse at center, black, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black, transparent 80%)'
        }}></div>

        {/* Layer 3: Animated Technical "Radar" Pulse */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
          <div className="absolute inset-0 border border-blue-200/20 rounded-full animate-radar-pulse"></div>
          <div className="absolute inset-0 border border-blue-200/10 rounded-full animate-radar-pulse delay-1000"></div>
          <div className="absolute inset-0 border border-blue-200/5 rounded-full animate-radar-pulse delay-2000"></div>
        </div>

        {/* Layer 4: Floating "Lens" Rings and Blueprints */}
        <div className="absolute inset-0">
          {/* Top Left Blueprint */}
          <div className="absolute top-[12%] left-[8%] w-[350px] h-[350px] text-blue-600/10 animate-float-slow rotate-12">
            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.15">
              <circle cx="50" cy="50" r="48" strokeDasharray="1 2" />
              <path d="M20,50 Q50,20 80,50 Q50,80 20,50" strokeDasharray="0.5 0.5" />
              <circle cx="50" cy="50" r="5" fill="currentColor" opacity="0.2" />
              <line x1="0" y1="50" x2="100" y2="50" strokeDasharray="2 2" />
              <line x1="50" y1="0" x2="50" y2="100" strokeDasharray="2 2" />
            </svg>
          </div>

          {/* Bottom Right Focus Ring */}
          <div className="absolute bottom-[10%] right-[5%] w-[450px] h-[450px] text-gray-900/5 animate-spin-extremely-slow">
            <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.1">
              {[...Array(12)].map((_, i) => (
                <g key={i} transform={`rotate(${i * 30} 100 100)`}>
                  <line x1="100" y1="10" x2="100" y2="30" />
                  <text x="100" y="8" fontSize="4" textAnchor="middle" fill="currentColor" opacity="0.3">{(i * 30).toString().padStart(3, '0')}</text>
                </g>
              ))}
              <circle cx="100" cy="100" r="85" strokeDasharray="4 4" />
              <circle cx="100" cy="100" r="60" />
            </svg>
          </div>
          
          {/* Floating Technical "Nodes" */}
          <div className="absolute top-[30%] right-[15%] flex flex-col gap-1 opacity-20 scale-75 animate-float">
             <div className="h-[1px] w-20 bg-gray-900"></div>
             <p className="text-[8px] font-mono font-bold tracking-widest uppercase">Scan_Ref_092</p>
             <p className="text-[8px] font-mono opacity-50">40.7128° N, 74.0060° W</p>
          </div>
        </div>

        {/* Layer 5: Large Background Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.015] w-full text-center">
          <h2 className="text-[35vw] font-black tracking-tighter text-gray-900 leading-none select-none">AURUM</h2>
        </div>

        {/* Technical Scan Line */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[150px] bg-gradient-to-b from-blue-500/5 to-transparent animate-scan-refined"></div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center relative z-10">
        <div className="text-center max-w-4xl reveal">
          <div className="inline-flex items-center gap-2 bg-blue-50/80 backdrop-blur-md text-blue-700 px-5 py-2.5 rounded-full mb-8 border border-blue-100 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
            </span>
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">Hyderabad's Premier Smile Studio</span>
          </div>

          <h1 className="text-6xl md:text-[92px] font-black leading-[0.9] mb-8 text-gray-900 tracking-tight">
            Elevating Your <br /> Dental <span className="text-blue-600 italic font-serif">Experience</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-500 mb-12 leading-relaxed max-w-2xl mx-auto font-medium">
            Discover a fusion of world-class clinical expertise and <br className="hidden md:block"/> 
            unparalleled luxury in the heart of Jubilee Hills.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-6 mb-24">
            <button className="bg-gray-900 text-white px-12 py-5 rounded-full font-bold text-base hover:bg-blue-600 hover:shadow-2xl hover:shadow-blue-200 transition-all active:scale-95 group">
              Book Your Analysis
              <span className="inline-block transition-transform group-hover:translate-x-1 ml-3">→</span>
            </button>
            <button className="bg-white/80 backdrop-blur-md border border-gray-200 text-gray-900 px-12 py-5 rounded-full font-bold text-base hover:border-gray-900 hover:bg-white transition-all shadow-sm">
              Explore Our Tech
            </button>
          </div>
        </div>

        {/* Hero Visual Card */}
        <div className="w-full relative reveal delay-300">
          <div className="relative rounded-[50px] md:rounded-[70px] overflow-hidden shadow-[0_50px_120px_-30px_rgba(0,0,0,0.15)] border border-white/50 group bg-white p-2">
            <div className="absolute inset-0 bg-blue-900/5 group-hover:bg-transparent transition-all duration-1000 z-10 pointer-events-none"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000" 
              alt="Aurum Dental Studio Jubilee Hills" 
              className="w-full h-auto aspect-video md:aspect-[21/9] object-cover rounded-[48px] md:rounded-[68px] transition-transform duration-1000 group-hover:scale-[1.02]"
            />
            
            {/* Status Indicator Over Image */}
            <div className="absolute bottom-12 left-12 z-20 hidden lg:block">
              <div className="bg-white/90 backdrop-blur-2xl px-8 py-5 rounded-[32px] border border-white shadow-2xl flex items-center gap-5 transition-transform hover:-translate-y-2">
                <div className="relative flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
                </div>
                <div>
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] leading-none mb-1.5">Clinic Status</p>
                   <p className="text-base font-bold text-gray-900">Online & Accepting Patients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan-refined {
          0% { transform: translateY(-100%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        @keyframes mesh-1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(10%, 15%) scale(1.1); }
        }
        @keyframes mesh-2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-15%, -10%) scale(0.9); }
        }
        @keyframes radar-pulse {
          0% { transform: scale(0.5); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes spin-extremely-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) rotate(12deg); }
          50% { transform: translate(-10px, -20px) rotate(15deg); }
        }
        .animate-scan-refined {
          animation: scan-refined 12s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .animate-mesh-1 {
          animation: mesh-1 15s ease-in-out infinite;
        }
        .animate-mesh-2 {
          animation: mesh-2 20s ease-in-out infinite;
        }
        .animate-radar-pulse {
          animation: radar-pulse 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .animate-spin-extremely-slow {
          animation: spin-extremely-slow 120s linear infinite;
        }
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
