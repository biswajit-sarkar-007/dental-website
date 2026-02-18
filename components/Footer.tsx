
import React from 'react';
import { CLINIC_INFO } from '../constants.tsx';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAFAFA] pt-32 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Referral Program / Affiliate Card */}
        <div className="relative bg-white rounded-[60px] border border-gray-100 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)] overflow-hidden mb-32 reveal">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center min-h-[440px]">
            
            {/* Left Content */}
            <div className="p-12 lg:p-24 z-10">
              <p className="text-sm font-medium text-gray-400 mb-4">Become an Affiliate</p>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">Join our Affiliate Program</h3>
              <p className="text-gray-500 text-base mb-10 max-w-sm leading-relaxed">
                Earn up to <span className="text-gray-900 font-bold">₹5,000</span> with our generous referral commission for every friend you drive with your link.
              </p>
              
              <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-bold text-sm flex items-center gap-3 hover:bg-blue-600 transition-all active:scale-95 group">
                Become an affiliate
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </button>
            </div>

            {/* Right Graphic (Concentric Circles & Orbits) */}
            <div className="relative h-full min-h-[400px] flex items-center justify-center overflow-hidden bg-white">
              <div className="relative flex items-center justify-center w-full h-full">
                {/* Orbiting Circles */}
                <div className="absolute w-[180px] h-[180px] border border-gray-100 rounded-full"></div>
                <div className="absolute w-[320px] h-[320px] border border-gray-50 rounded-full"></div>
                <div className="absolute w-[460px] h-[460px] border border-gray-50/50 rounded-full"></div>
                
                {/* Floating Avatars on Orbits */}
                <div className="absolute w-full h-full">
                   <AvatarDot src="https://i.pravatar.cc/150?u=1" top="15%" left="55%" />
                   <AvatarDot src="https://i.pravatar.cc/150?u=2" top="40%" left="20%" />
                   <AvatarDot src="https://i.pravatar.cc/150?u=3" top="75%" left="65%" />
                   <AvatarDot src="https://i.pravatar.cc/150?u=4" top="30%" left="85%" />
                   <AvatarDot src="https://i.pravatar.cc/150?u=5" top="65%" left="25%" />
                   <AvatarDot src="https://i.pravatar.cc/150?u=6" top="85%" left="45%" />
                </div>

                {/* Central Identity Icon */}
                <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-gray-100 z-10 group">
                   <div className="w-8 h-8 border-2 border-gray-900 rounded-lg flex items-center justify-center transition-transform group-hover:rotate-45 duration-500">
                     <div className="w-3 h-3 border border-gray-900 rounded-sm"></div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Primary Footer Information */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 mb-24 reveal">
          
          {/* Brand Col */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-8 group cursor-pointer">
              <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
            <span className="text-white font-black text-sm">A</span>
          </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">AURUM <span className="text-gray-400 font-medium">dental</span></span>
            </div>
            <p className="text-gray-500 text-sm max-w-xs leading-relaxed font-medium">
              The most advanced Boutique Dental Studio & Smile Design System for patients.
            </p>
          </div>

          {/* Links Col 1 */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-gray-900 text-sm mb-8">Company</h4>
            <ul className="space-y-4 text-gray-500 text-sm font-medium">
              <li><a href="#" className="hover:text-gray-900 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors flex items-center gap-1">Become an Affiliate <span className="text-[10px]">↗</span></a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors flex items-center gap-1">Treatments <span className="text-[10px]">↗</span></a></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-gray-900 text-sm mb-8">Socials</h4>
            <ul className="space-y-4 text-gray-500 text-sm font-medium">
              <li><a href="#" className="hover:text-gray-900 transition-colors flex items-center gap-1">Behance <span className="text-[10px]">↗</span></a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors flex items-center gap-1">Dribbble <span className="text-[10px]">↗</span></a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors flex items-center gap-1">Twitter/X <span className="text-[10px]">↗</span></a></li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div className="md:col-span-3">
            <h4 className="font-bold text-gray-900 text-sm mb-8">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-8 leading-relaxed font-medium">
              Receive product updates news, exclusive discounts and early access.
            </p>
            <div className="relative group">
              <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">@</div>
              <input 
                type="email" 
                placeholder="Enter your email..." 
                className="w-full bg-white border border-gray-100 rounded-full px-12 py-4 text-sm font-medium focus:ring-1 focus:ring-gray-200 shadow-sm transition-all outline-none"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors shadow-lg">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </button>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-xs font-medium text-gray-400">
            © 2025 {CLINIC_INFO.name}. All rights reserved. <span className="mx-2">·</span> Made with AurumStudio
          </p>
          
          <div className="flex items-center gap-8 text-gray-400">
            <span className="text-xs font-medium cursor-pointer hover:text-gray-900 transition-colors">Built in Bengaluru</span>
            <div className="flex gap-4 opacity-50 hover:opacity-100 transition-opacity">
               <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/></svg>
               <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M13 2.05v2.02c3.39.49 6 3.39 6 6.93s-2.61 6.44-6 6.93v2.02c4.5-.5 8-4.33 8-8.95s-3.5-8.45-8-8.95z"/></svg>
               <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.48.75 2.79 1.9 3.55-.7-.02-1.35-.21-1.92-.53v.05c0 2.07 1.47 3.8 3.42 4.19-.36.1-.74.15-1.13.15-.27 0-.54-.03-.8-.08.54 1.69 2.11 2.92 3.97 2.96-1.45 1.14-3.29 1.82-5.29 1.82-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/></svg>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

const AvatarDot = ({ src, top, left }: { src: string, top: string, left: string }) => (
  <div 
    className="absolute w-8 h-8 rounded-full border-2 border-white shadow-lg grayscale hover:grayscale-0 transition-all cursor-pointer scale-100 hover:scale-125 z-20"
    style={{ top, left }}
  >
    <img src={src} className="w-full h-full rounded-full object-cover" alt="User" />
  </div>
);

export default Footer;
