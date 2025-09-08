import React from 'react';
import { useInView } from '../hooks/useInView';
import { useCountUp } from '../hooks/useCountUp';

const stats = [
  {
    value: 90,
    suffix: '%',
    label: 'survival rate with early detection',
    subtext: 'vs <40% at later stages'
  },
  {
    value: 67,
    suffix: '%',
    label: 'of cases are caught too late',
    subtext: 'Early screening changes outcomes.'
  },
  {
    value: 108,
    suffix: 'M',
    label: 'Americans miss dental checkups',
    subtext: 'Our test bridges medicine + dentistry.'
  },
  {
    value: 4.5,
    prefix: '$',
    suffix: 'B',
    label: 'in treatment costs saved annually',
    subtext: 'Prevention is more powerful than late care.'
  }
];

const OralCancerStats: React.FC = () => {
  const [ref, isInView] = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div 
          ref={ref}
          className={`text-center mb-20 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-bold text-3xl md:text-4xl">
            Oral Cancer: <span className="text-[#a2e8f4]">the silent killer</span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16">
          {stats.map((stat, index) => (
            <StatCard 
              key={index} 
              stat={stat} 
              isVisible={isInView} 
              delay={index * 200} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface StatCardProps {
  stat: {
    value: number;
    prefix?: string;
    suffix?: string;
    label: string;
    subtext: string;
  };
  isVisible: boolean;
  delay: number;
}

const StatCard: React.FC<StatCardProps> = ({ stat, isVisible, delay }) => {
  // Animate from 0 to stat.value whenever the card is visible
  const displayValue = useCountUp(isVisible ? 0 : 0, isVisible ? stat.value : 0, 2000);

  return (
    <div 
      className={`text-center transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="mb-6">
        <span className="font-bold text-4xl md:text-5xl text-[#a2e8f4]">
          {stat.prefix || ''}{stat.value < 10 ? displayValue.toFixed(1) : Math.round(displayValue)}{stat.suffix || ''}
        </span>
      </div>
      
      <h3 className="font-bold text-lg md:text-xl mb-3">
        {stat.label}
      </h3>
      
      <p className="text-base text-gray-600">
      </p>
      <p className="text-base text-gray-600">
        {stat.subtext}
      </p>
    </div>
  );
};


export default OralCancerStats;
