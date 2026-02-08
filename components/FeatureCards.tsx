import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Card: React.FC<{ 
  title: string; 
  description: string; 
  imgComponent: React.ReactNode; 
}> = ({ title, description, imgComponent }) => (
  <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="h-48 overflow-hidden bg-gray-50">
      {imgComponent}
    </div>
    <div className="p-8">
      <h3 className="font-serif text-xl mb-4">{title}</h3>
      <p className="text-sm text-gray-500 mb-6 leading-relaxed">
        {description}
      </p>
      <a href="#" className="inline-flex items-center text-xs font-bold uppercase tracking-wider border-b border-dark pb-0.5 hover:opacity-70">
        Continue reading <ArrowUpRight className="w-3 h-3 ml-1" />
      </a>
    </div>
  </div>
);

const FeatureCards: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-gray-200">
      <div className="text-center mb-16">
        <p className="text-xs font-semibold tracking-widest uppercase mb-4 text-gray-500">AI Features</p>
        <h2 className="text-4xl md:text-5xl font-serif max-w-2xl mx-auto">
          Intelligence that aligns with <span className="italic">your</span> business goals.
        </h2>
        <p className="mt-6 text-gray-600 max-w-md mx-auto">
          Prospect evolves with you, learning your patterns and pushing what's next into now.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <Card 
          title="Adaptive Intelligence"
          description="Prospect learns how you work and adapts in real time. No retraining, no friction—just a system that evolves with your pace and priorities."
          imgComponent={
            <div className="w-full h-full relative bg-blue-50">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-200 to-yellow-100 opacity-70"></div>
              {/* Abstract shapes */}
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500 rounded-tr-full mix-blend-multiply opacity-80"></div>
              <div className="absolute top-4 right-4 w-16 h-16 bg-yellow-400 rounded-full mix-blend-multiply opacity-80"></div>
            </div>
          }
        />
        <Card 
          title="Intelligent Forecasting"
          description="Anticipate what's next with confidence. Prospect blends AI-driven models with your real-world context to offer projections you can trust."
          imgComponent={
            <div className="w-full h-full relative bg-green-50">
               <div className="absolute inset-0 bg-gradient-to-bl from-green-200 to-orange-100 opacity-70"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-orange-400 rounded-full"></div>
               <div className="absolute bottom-0 right-0 w-24 h-48 bg-teal-600 rounded-tl-full opacity-60"></div>
            </div>
          }
        />
        <Card 
          title="Adaptive Intelligence"
          description="No more waiting on reports or digging through dashboards. Prospect surfaces the right signals instantly, so you're never a step behind."
          imgComponent={
            <div className="w-full h-full relative bg-indigo-50">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-200 to-pink-100 opacity-70"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white/50 backdrop-blur-md rounded-lg rotate-12"></div>
               </div>
            </div>
          }
        />
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
        <div className="flex -space-x-3">
          {[1,2,3].map(i => (
             <img key={i} src={`https://picsum.photos/50/50?random=${i+50}`} className="w-10 h-10 rounded-full border-2 border-cream" alt="Support" />
          ))}
        </div>
        <div className="text-center sm:text-left">
          <p className="font-bold text-sm">Need some help?</p>
          <p className="text-xs text-gray-500">We're here to provide support and assistance.</p>
        </div>
        <button className="bg-dark text-white px-6 py-3 rounded text-sm font-medium hover:bg-gray-800 transition-colors">
          Contact our team
        </button>
      </div>
    </section>
  );
};

export default FeatureCards;