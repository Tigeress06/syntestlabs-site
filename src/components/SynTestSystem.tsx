import React from 'react';
import { useInView } from '../hooks/useInView';

const steps = [
  {
    number: '01',
    title: 'Collect saliva with our strip.',
    description: 'Simple, non-invasive collection process for routine check-ups'
  },
  {
    number: '02',
    title: 'Nanoparticle assay triggers color shift.',
    description: 'Advanced biomarker detection technology at work'
  },
  {
    number: '03',
    title: 'Scan the strip with our HIPAA secure app.',
    description: 'Instant digital analysis and processing'
  },
  {
    number: '04',
    title: 'Receive an instant, private risk score for your patient.',
    description: 'At point-of-care, with convenience and confidence'
  }
];

const SynTestSystem: React.FC = () => {
  const [ref, isInView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div 
          ref={ref}
          className={`text-center mb-20 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-bold text-3xl md:text-4xl">
            The <span className="text-[#a2e8f4]">SynTest</span> System.
          </h2>
        </div>
        
        <div className="space-y-16">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`flex flex-col md:flex-row items-start gap-8 transition-all duration-1000 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 400}ms` }}
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-[#a2e8f4] text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {step.number}
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="font-bold text-xl md:text-2xl mb-4 leading-tight">
                  {step.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SynTestSystem;