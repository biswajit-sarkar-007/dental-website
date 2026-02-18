
import React from 'react';
import { TESTIMONIALS } from '../constants.tsx';

const Testimonials: React.FC = () => {
  // Split testimonials into two groups for two rows of marquee
  const firstRow = TESTIMONIALS.slice(0, Math.ceil(TESTIMONIALS.length / 2));
  const secondRow = TESTIMONIALS.slice(Math.ceil(TESTIMONIALS.length / 2));

  // Double the arrays to create seamless infinite scroll effect
  const firstRowItems = [...firstRow, ...firstRow];
  const secondRowItems = [...secondRow, ...secondRow];

  return (
    <section id="testimonials" className="py-32 bg-[#F8F9FA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col items-center text-center reveal">
        {/* Rating Badge */}
        <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-full mb-8 shadow-lg">
          <div className="flex text-yellow-400">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3-.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
          </div>
          <span className="text-[10px] font-black uppercase tracking-wider">Rated 4.8/5 by over 1,540 users</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tighter max-w-2xl leading-tight">
          Words of praise from others <br /> about our presence.
        </h2>
      </div>

      {/* Marquee Container */}
      <div className="relative space-y-8 pointer-events-none">
        {/* Row 1 - Moves Left */}
        <div className="flex overflow-hidden">
          <div className="flex gap-8 animate-marquee whitespace-nowrap py-4 pointer-events-auto">
            {firstRowItems.map((t, i) => (
              <TestimonialCard key={`${t.id}-${i}`} testimonial={t} colorClass={i % 3 === 0 ? 'text-blue-500' : i % 3 === 1 ? 'text-purple-500' : 'text-orange-500'} />
            ))}
          </div>
        </div>

        {/* Row 2 - Moves Right */}
        <div className="flex overflow-hidden">
          <div className="flex gap-8 animate-marquee-reverse whitespace-nowrap py-4 pointer-events-auto">
            {secondRowItems.map((t, i) => (
              <TestimonialCard key={`${t.id}-${i}`} testimonial={t} colorClass={i % 3 === 0 ? 'text-orange-500' : i % 3 === 1 ? 'text-blue-500' : 'text-purple-500'} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 40s linear infinite;
        }
        .animate-marquee:hover, .animate-marquee-reverse:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

const TestimonialCard = ({ testimonial, colorClass }: { testimonial: any, colorClass: string }) => (
  <div className="inline-block w-[400px] bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
    <div className={`mb-6 ${colorClass}`}>
      <svg className="w-8 h-8 opacity-40 fill-current" viewBox="0 0 24 24">
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.154c-2.433.914-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
      </svg>
    </div>
    <p className="text-gray-700 font-medium leading-relaxed whitespace-normal mb-8">
      {testimonial.content}
    </p>
    <div className="flex items-center gap-4">
      <img src={testimonial.avatar} className="w-10 h-10 rounded-full object-cover grayscale" alt={testimonial.author} />
      <div>
        <h4 className="font-bold text-gray-900 text-sm">{testimonial.author}</h4>
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">CEO and Co-founder of ABC Company</p>
      </div>
    </div>
  </div>
);

export default Testimonials;
