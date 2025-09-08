import React, { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById('problem-statement');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen relative flex flex-col items-center justify-center px-6 py-12 bg-white">
      
{/* Spline Background */} <div className="absolute inset-0 z-0"> <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-full h-full ml-[100px]"> <iframe src="https://my.spline.design/coloreddna-c7J9lQASRjy2cS2ULIMqHjdY/" frameBorder="0" width="100%" height="100%" className="pointer-events-none" /> </div> </div>



      {/* Hero Content */}
      <div className="relative z-10 text-center pt-12">
        <h1 
          className={`font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-8 transition-all duration-1000 text-black ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          The Future Of Cancer Health,{' '}
          <span className="text-[#a2e8f4]">Powered By Your Saliva</span>
        </h1>

        <p 
          className={`text-xl md:text-2xl text-[#a2e8f4] mb-12 max-w-2xl mx-auto leading-relaxed font-bold transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Early, affordable, and at point-of-care.
        </p>

        <button 
          className={`bg-[#a2e8f4] hover:bg-gray-800 text-white font-medium px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 active:scale-95 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
          style={{ transitionDelay: '600ms' }}
          onClick={scrollToNext}
        >
          Learn More
        </button>
      </div>

      {/* Scroll Down Button */}
      <button 
        onClick={scrollToNext}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-gray-400 hover:text-black transition-colors duration-300 animate-bounce z-10"
        aria-label="Scroll to next section"
      >
        <ArrowDown size={24} />
      </button>
    </section>
  );
};

export default Hero;
