import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const FeatureSplit: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Wooden Texture Card */}
        <div className="relative rounded-xl overflow-hidden h-[400px] lg:h-[500px] shadow-2xl">
          {/* Wood Background Texture Simulation */}
          <div className="absolute inset-0 bg-[#C19A6B]">
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>
             {/* Overlay Gradient */}
             <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-black/30"></div>
          </div>

          {/* Floating UI Card */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#EAE8E4] rounded-lg p-6 w-[85%] shadow-xl">
             <div className="flex justify-between items-start mb-6">
               <div>
                 <p className="text-xs text-gray-500 uppercase font-medium">Balance Summary</p>
                 <h3 className="text-4xl font-serif mt-1">$84,000</h3>
               </div>
               <div className="text-[10px] text-gray-400">Available of $100,000</div>
             </div>
             
             {/* Progress Bar */}
             <div className="w-full bg-gray-300 rounded-full h-2 mb-6 overflow-hidden flex">
                <div className="w-[74%] bg-dark h-full"></div>
                <div className="w-[8%] bg-gray-400 h-full"></div>
                <div className="w-[18%] bg-gray-200 h-full"></div>
             </div>

             {/* Legend */}
             <div className="flex gap-6 text-xs text-gray-600">
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-dark"></div>
                 <span>Spent 74%</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                 <span>Available 8%</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-gray-200"></div>
                 <span>Unallocated 18%</span>
               </div>
             </div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="pl-0 lg:pl-10">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Intuitive Performance.</h2>
          <p className="text-gray-600 mb-10 leading-relaxed">
            Whether you're growing fast or optimizing what's already built, Prospect keeps everything in sync. No clutter, no confusion—just intelligent clarity, always in reach.
          </p>

          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex gap-4 items-start">
            <img 
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" 
              alt="User" 
              className="w-12 h-12 rounded-full object-cover" 
            />
            <div>
              <div className="flex gap-0.5 text-dark mb-2">
                {[1,2,3,4,5].map(i => <span key={i} className="text-xs">★</span>)}
              </div>
              <p className="font-serif font-medium text-lg mb-2">"Switching to Prospect was easy."</p>
              <p className="text-sm text-gray-500 mb-3">
                Granular permissions without the complexity. Prospect gives you total visibility into who sees what.
              </p>
              <a href="#" className="inline-flex items-center text-xs font-bold uppercase tracking-wider border-b border-dark pb-0.5 hover:opacity-70">
                Continue reading <ArrowUpRight className="w-3 h-3 ml-1" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FeatureSplit;