import React from 'react';
import { Play } from 'lucide-react';

const VideoSection: React.FC = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative h-[400px] md:h-[500px] rounded-xl overflow-hidden group">
        <img 
          src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80" 
          alt="Office Environment" 
          className="w-full h-full object-cover filter brightness-[0.7] group-hover:scale-105 transition-transform duration-1000"
        />
        
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>

        <div className="absolute bottom-12 left-8 md:bottom-16 md:left-16 max-w-2xl text-white">
           <p className="text-xs font-bold tracking-widest uppercase mb-4 opacity-80">Customer Success</p>
           <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-8">
             "Prospect has transformed our <span className="italic">entire</span> oversight pipline."
           </h2>
           
           <button className="bg-white text-dark px-6 py-3 rounded flex items-center gap-2 text-sm font-medium hover:bg-gray-100 transition-colors">
             <Play className="w-4 h-4 fill-dark" />
             Watch video (4:20)
           </button>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;