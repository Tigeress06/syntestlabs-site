import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-16 px-6 mb-0 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-black text-base">
          © 2025 SynTest Labs |{' '}
          <a 
            href="mailto:founders@syntestlabs.com" 
            className="text-blue-600 hover:text-blue-700 transition-colors duration-300"
          >
            founders@syntestlabs.com
          </a>
          {' '}| Pasadena, CA
        </p>
      </div>
    </footer>
  );
};

export default Footer;