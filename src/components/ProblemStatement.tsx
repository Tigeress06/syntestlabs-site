import React from 'react';
import { useInView } from '../hooks/useInView';
import { Heart, Brain, Building2 } from 'lucide-react';

const magicPoints = [
  {
    icon: Heart,
    title: 'Early Detection, Made Simple',
    text: 'A saliva test that catches oral cancer early: non-invasive, rapid, and as easy as a COVID test.'
  },
  {
    icon: Brain,
    title: 'Smart, Seamless Screening',
    text: 'Our multiplex strip + app powered by AI delivers instant biomarker results directly to doctors and dentists.'
  },
  {
    icon: Building2,
    title: 'Scalable Impact in Every Clinic',
    text: 'Built for routine checkups, saving lives and reducing the massive costs of late-stage treatment.'
  }
];

const ProblemStatement: React.FC = () => {
  const [ref, isInView] = useInView({ threshold: 0.3 });

  return (
    <section id="problem-statement" className="py-24 px-6 mt-20 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div 
          ref={ref}
          className={`transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-bold text-3xl md:text-4xl leading-tight text-center">
  Current cancer diagnostics prevent routine monitoring{' '}
  <span className="text-[#a2e8f4]">— we fix that.</span>
</h2>

<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-6"> {/* optional mt-6 for balance */}
  {magicPoints.map((point, index) => (
    <div
  key={index}
  className={`bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl p-8 text-center transition-all duration-1000 hover:bg-white hover:scale-105 shadow-lg ${
    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
  }`}
  style={{ transitionDelay: `${index * 200}ms` }}
>
  <div className="flex justify-center mb-6">
    <div
      className="w-16 h-16 bg-[#a2e8f4] rounded-full flex items-center justify-center animate-pulseScale"
      style={{ animationDelay: `${index * 0.5}s` }}
    >
      <point.icon className="w-8 h-8 text-white" />
    </div>
  </div>

  {/* Title now comes first */}
  <h3 className="font-bold text-xl mb-4 text-black">
    {point.title}
  </h3>

  <p className="text-lg text-gray-700 leading-relaxed">
    {point.text}
  </p>
</div>



  ))}
</div>

        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;