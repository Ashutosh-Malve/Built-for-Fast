import React from 'react';

const LogoCloud: React.FC = () => {
  const logos = [
    { name: "BAINCROFT", weight: "font-serif" },
    { name: "Inertial", weight: "font-sans font-bold" },
    { name: "BAILEY+KLEIN", weight: "font-mono" },
    { name: "continuum.ai", weight: "font-sans" },
    { name: "MARCO PIERRE", weight: "font-serif font-bold" }
  ];

  return (
    <section className="py-12 border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-12 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo, index) => (
             <div key={index} className={`text-xl md:text-2xl text-dark ${logo.weight} flex items-center gap-2`}>
                {/* Simplified Icon placeholders for logos */}
                <div className="w-6 h-6 bg-current rounded-sm opacity-20"></div>
                {logo.name}
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;