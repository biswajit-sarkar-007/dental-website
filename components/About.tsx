
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative reveal">
          <div className="grid grid-cols-2 gap-6">
            <div className="pt-12">
              <div className="rounded-[40px] overflow-hidden shadow-xl mb-6">
                <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400" alt="Clinic Interior" className="w-full h-80 object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="bg-blue-600 rounded-[32px] p-8 text-white shadow-xl">
                <p className="text-4xl font-bold mb-1">15+</p>
                <p className="text-sm font-medium opacity-80 uppercase tracking-wider">Years Experience</p>
              </div>
            </div>
            <div>
              <div className="bg-gray-900 rounded-[32px] p-8 text-white shadow-xl mb-6">
                <p className="text-4xl font-bold mb-1">99%</p>
                <p className="text-sm font-medium opacity-80 uppercase tracking-wider">Happy Patients</p>
              </div>
              <div className="rounded-[40px] overflow-hidden shadow-xl">
                <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=400" alt="Dentist at work" className="w-full h-96 object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          </div>
          
          {/* Decorative element */}
          <div className="absolute -top-10 -left-10 w-24 h-24 bg-blue-100 rounded-full -z-10" />
        </div>

        <div className="reveal">
          <h2 className="text-xs font-extrabold text-blue-600 uppercase tracking-widest mb-4">About the Clinic</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 tracking-tight leading-tight">
            We are dedicated to providing exceptional <span className="italic font-serif">dental care</span> in a warm environment.
          </h3>
          <p className="text-lg text-gray-500 leading-relaxed mb-8">
            At Nova Dental, we believe a visit to the dentist should be something to look forward to. Our state-of-the-art facility is designed for your comfort, utilizing the latest in digital dentistry to deliver precise, beautiful results.
          </p>
          
          <ul className="space-y-6 mb-10">
            {[
              "Personalized treatment plans for every patient",
              "Cutting-edge 3D imaging and digital impressions",
              "Holistic approach to oral and systemic health",
              "Comfort-focused amenities and sedation options"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4 group">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <span className="font-semibold text-gray-700">{item}</span>
              </li>
            ))}
          </ul>

          <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-200 transition-all active:scale-95">
            Meet the Experts
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
