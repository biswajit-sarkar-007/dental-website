
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClinicMission from './components/ClinicMission';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Appointment from './components/Appointment';
import Footer from './components/Footer';
import AIConsultant from './components/AIConsultant';
import { CLINIC_INFO, FAQS } from './constants.tsx';

const App: React.FC = () => {
  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('.reveal');
      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 100;
        if (isVisible) {
          el.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-700 bg-white">
      <Navbar />
      <main>
        <Hero />
        
        <ClinicMission />

        <Services />
        
        {/* Sterilization Section */}
        <section className="py-24 bg-gray-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
             <div className="reveal">
               <h2 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-4">Safety First</h2>
               <h3 className="text-4xl font-bold text-gray-900 mb-8 tracking-tighter">7-Step Sterilization <br/>Gold Standard</h3>
               <div className="space-y-6">
                 {["Class B Autoclave Technology", "Single-use disposables only", "UV-C Air Purification", "Ozone Water Treatment"].map((step, i) => (
                   <div key={i} className="flex items-center gap-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                     <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold">{i+1}</div>
                     <span className="font-bold text-gray-700">{step}</span>
                   </div>
                 ))}
               </div>
             </div>
             <div className="reveal">
               <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800" className="rounded-[60px] shadow-2xl" alt="Sterilization" />
             </div>
          </div>
        </section>

        <About />

        {/* FAQ Section */}
        <section id="faq" className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16 reveal">
              <h3 className="text-4xl font-bold text-gray-900 tracking-tighter">Common Questions</h3>
              <p className="text-gray-500 mt-4">Everything you need to know about our premium care.</p>
            </div>
            <div className="space-y-4">
              {FAQS.map((faq, i) => (
                <details key={i} className="group bg-gray-50 rounded-3xl overflow-hidden reveal" style={{ transitionDelay: `${i*100}ms` }}>
                  <summary className="flex items-center justify-between p-8 cursor-pointer font-bold text-gray-800 list-none">
                    {faq.q}
                    <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center group-open:rotate-180 transition-transform shadow-sm">+</span>
                  </summary>
                  <div className="px-8 pb-8 text-gray-500 leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Testimonials />
        <Appointment />

        {/* Sticky Mobile Bar Content */}
        <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-md border-t border-gray-100 p-3 flex md:hidden justify-around items-center z-[90] shadow-2xl">
          <a href={`tel:${CLINIC_INFO.phone}`} className="flex flex-col items-center gap-1">
             <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center">📞</div>
             <span className="text-[10px] font-bold">Call</span>
          </a>
          <a href={`https://wa.me/${CLINIC_INFO.whatsapp}`} className="flex flex-col items-center gap-1">
             <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center">💬</div>
             <span className="text-[10px] font-bold">WhatsApp</span>
          </a>
          <a href="#appointment" className="bg-blue-600 text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">Book Now</a>
        </div>
      </main>

      <Footer />
      <AIConsultant />
    </div>
  );
};

export default App;
