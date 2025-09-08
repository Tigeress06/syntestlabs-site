import React, { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { Mail } from 'lucide-react';

const FinalCTA: React.FC = () => {
  const [ref, isInView] = useInView({ threshold: 0.3 });

  return (
    <section className="py-24 px-6 relative overflow-hidden bg-white">
      
      <div className="max-w-5xl mx-auto text-center">
        <div 
          ref={ref}
          className={`transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-bold text-3xl md:text-4xl mb-16 text-black">
            Early detection <span className="text-[#a2e8f4]">starts with you.</span>
          </h2>
          
          <div className="max-w-lg mx-auto mb-8">
            <button 
              onClick={() => window.open('mailto:founders@syntestlabs.com?subject=Meet with Us', '_blank')}
              className="bg-[#a2e8f4] hover:bg-gray-800 text-white font-medium px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 text-lg"
            >
              Meet with Us
            </button>
          </div>
          
          <p className="text-black mt-8 max-w-2xl mx-auto text-base leading-relaxed">
            Are you a clinician, dentist, or health system looking to revolutionize cancer detection? Meet with us to learn more and be the first to know when SynTest becomes available.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;