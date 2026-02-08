import React from 'react';
import { MessageSquareText, Lock, ArrowUpRight } from 'lucide-react';

const FeatureGrid: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Column: Text & Features */}
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-6">
            What you need, <span className="italic text-gray-500">before</span> you<br />
            know you need it.
          </h2>
          <p className="text-gray-600 mb-12 max-w-md leading-relaxed">
            Prospect evolves with you, learning your patterns and pushing what's next into now.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <MessageSquareText className="w-5 h-5 text-dark" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Smart Analytics</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Prospect learns how you work and adapts in real time. No retraining, no friction—just a system that evolves with your pace and priorities.
              </p>
            </div>
            <div>
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Lock className="w-5 h-5 text-dark" />
              </div>
              <h3 className="font-semibold text-lg mb-2">AI-Powered Insight</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                No more waiting on reports or digging through dashboards. Prospect surfaces the right signals instantly, so you're never a step behind.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Bento Grid of Images/Cards */}
        <div className="grid grid-cols-2 gap-4 h-full min-h-[500px]">
          
          {/* Quote Card */}
          <div className="bg-[#EAE8E4] p-8 rounded-xl flex flex-col justify-between col-span-2 sm:col-span-1">
             <div className="font-serif text-2xl leading-snug mb-8">
               "We now rely on Prospect for <span className="italic">all</span> our software needs."
             </div>
             <button className="bg-dark text-white px-5 py-2.5 rounded text-xs font-medium self-start hover:bg-gray-800 transition-colors">
               Request a demo
             </button>
          </div>

          {/* Image Card */}
          <div className="bg-gray-200 rounded-xl overflow-hidden col-span-2 sm:col-span-1 h-64 sm:h-auto">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="Team working" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom Abstract Card */}
          <div className="bg-blue-600 rounded-xl col-span-2 relative overflow-hidden h-48 sm:h-auto p-6 flex items-end">
             {/* Abstract Art */}
             <div className="absolute inset-0">
               <svg viewBox="0 0 100 100" className="w-full h-full opacity-50" preserveAspectRatio="none">
                 <path d="M0 100 C 20 0 50 0 100 100 Z" fill="#FACC15" />
                 <circle cx="80" cy="20" r="30" fill="#FFFFFF" fillOpacity="0.2" />
               </svg>
             </div>
             <div className="relative z-10 text-white font-serif text-xl opacity-0">Art Card</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FeatureGrid;