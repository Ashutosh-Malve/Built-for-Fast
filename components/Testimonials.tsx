import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="pt-20 pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-gray-200">
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest uppercase mb-2 text-gray-500">Why they chose Prospect</p>
        <h2 className="text-4xl md:text-5xl font-serif">Real-time data <span className="italic">and</span> insight.</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div className="flex gap-4 items-start">
           <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" alt="Cassandra" className="w-24 h-32 object-cover rounded-lg flex-shrink-0" />
           <div>
             <p className="text-sm leading-relaxed mb-4">
               "Prospect replaced three tools we were duct-taping together—and does the job better. It's fast, elegant, and genuinely understands how we work. We spend less time managing systems and more time making real progress."
             </p>
             <p className="font-bold text-xs">Cassandra H.</p>
             <p className="text-xs text-gray-500">HR Director, Continuum</p>
           </div>
        </div>
        
        <div className="flex gap-4 items-start">
           <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" alt="Caleb" className="w-24 h-32 object-cover rounded-lg flex-shrink-0" />
           <div>
             <p className="text-sm leading-relaxed mb-4">
               "Setup took minutes, and within hours we were running smoother. The interface is clean, the automations are thoughtful, and nothing feels bloated. It's easily one of the smartest decisions we've made this year."
             </p>
             <p className="font-bold text-xs">Caleb P.</p>
             <p className="text-xs text-gray-500">Head of Product, Baincroft</p>
           </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-6">
           <div>
             <p className="font-bold text-sm">Need some help?</p>
             <p className="text-xs text-gray-500">We're here to provide support and assistance.</p>
           </div>
           <button className="bg-dark text-white px-6 py-2.5 rounded text-xs font-medium hover:bg-gray-800 transition-colors">
              Contact our team
           </button>
        </div>

        <div className="flex gap-2">
           <button className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
             <ChevronLeft className="w-4 h-4 text-dark" />
           </button>
           <button className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
             <ChevronRight className="w-4 h-4 text-dark" />
           </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;