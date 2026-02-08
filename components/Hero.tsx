import React from 'react';
import { Star } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Text */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-xs font-semibold tracking-widest uppercase mb-6 text-gray-500">Welcome to Prospect</p>
        <h1 className="text-5xl md:text-7xl font-serif text-dark mb-6 leading-[1.1]">
          Built for <span className="italic">Fast-Moving</span><br />
          Businesses.
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto leading-relaxed">
          Prospect surfaces what matters, automates the rest, and keeps you moving with intention.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button className="bg-dark text-white px-8 py-3.5 rounded text-sm font-medium hover:bg-gray-800 transition-colors w-full sm:w-auto">
            Get started now
          </button>
          <button className="bg-transparent border border-gray-300 text-dark px-8 py-3.5 rounded text-sm font-medium hover:bg-gray-50 transition-colors w-full sm:w-auto">
            Explore more
          </button>
        </div>

        {/* Social Proof */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex -space-x-2">
             {[1, 2, 3, 4].map((i) => (
                <img key={i} src={`https://picsum.photos/100/100?random=${i + 10}`} alt="User" className="w-8 h-8 rounded-full border-2 border-cream object-cover" />
             ))}
          </div>
          <div className="flex items-center gap-1 text-sm font-medium">
            <Star className="w-4 h-4 fill-dark text-dark" />
            <span>Rated 4.97/5 from 500+ reviews</span>
          </div>
        </div>
      </div>

      {/* Visual Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[400px]">
        {/* Col 1: People meeting */}
        <div className="md:col-span-3 h-64 md:h-full relative overflow-hidden rounded-xl group">
           <img 
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
            alt="Meeting" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
           />
        </div>

        {/* Col 2: Revenue Card - Custom UI */}
        <div className="md:col-span-4 h-64 md:h-full bg-orange-400 rounded-xl relative overflow-hidden flex items-center justify-center">
             {/* Abstract background shapes */}
             <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-red-400 opacity-90"></div>
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl"></div>
             
             {/* UI Card */}
             <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 w-3/4 shadow-xl z-10">
                <p className="text-xs text-gray-500 mb-1">Revenue Summary</p>
                <h3 className="text-3xl font-serif mb-4">$80,000</h3>
                <div className="flex items-end gap-2 h-16">
                  <div className="flex-1 bg-gray-200 rounded-sm h-[40%]"></div>
                  <div className="flex-1 bg-dark rounded-sm h-[70%]"></div>
                  <div className="flex-1 bg-gray-200 rounded-sm h-[50%]"></div>
                  <div className="flex-1 bg-gray-200 rounded-sm h-[30%]"></div>
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-gray-400">
                  <span>April</span>
                  <span>May</span>
                  <span>June</span>
                  <span>July</span>
                </div>
             </div>
        </div>

        {/* Col 3: Portrait */}
        <div className="md:col-span-3 h-64 md:h-full relative overflow-hidden rounded-xl group">
            <img 
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
            alt="Portrait" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
           />
        </div>

        {/* Col 4: Abstract Art */}
        <div className="md:col-span-2 h-64 md:h-full bg-[#E8E6E1] rounded-xl flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-10"></div>
             <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-300 to-green-300 blur-xl mb-4 animate-pulse"></div>
             <div className="relative z-10 w-16 h-16 border-4 border-white rounded-full flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-full"></div>
             </div>
             <p className="mt-4 text-[10px] uppercase tracking-wider font-bold text-gray-400">Surfacing</p>
             <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 mt-8">Sending Invoices</p>
        </div>
      </div>
      
      <p className="text-center text-xs text-gray-500 mt-16 font-medium">Join over 500 businesses already growing with Prospect.</p>
    </section>
  );
};

export default Hero;