import React from 'react';
import { Droplet } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/60 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6 py-4">
        <div className="flex items-center">
          <div className="flex items-center gap-3">
            <Droplet className="w-8 h-8 text-[#a2e8f4]" />
            <span className="font-bold text-xl text-black">SynTest Labs</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;