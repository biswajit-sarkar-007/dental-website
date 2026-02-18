
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS, CLINIC_INFO } from '../constants.tsx';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm py-4 shadow-sm' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
            <span className="text-white font-black text-sm">A</span>
          </div>
          <span className="text-lg font-bold tracking-tight text-gray-900 uppercase">{CLINIC_INFO.name.split(' ')[0]}<span className="font-normal lowercase text-gray-400">dental</span></span>
        </div>

        <div className="hidden lg:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div>
          <button className="bg-blue-600 text-white px-7 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95">
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
