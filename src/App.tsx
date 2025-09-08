import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProblemStatement from './components/ProblemStatement';
import SynTestSystem from './components/SynTestSystem';
import OralCancerStats from './components/OralCancerStats';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="text-black min-h-screen bg-white">
      <Header />
      <Hero />
      <ProblemStatement />
      <SynTestSystem />
      <OralCancerStats />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;