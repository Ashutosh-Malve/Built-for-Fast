import React from 'react';
import { Check, Star } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
       <div className="text-center mb-16">
         <div className="flex justify-center items-center gap-1 mb-4 text-[10px] font-bold tracking-widest uppercase">
            <Star className="w-3 h-3 fill-dark" />
            <span>Rated 4.97/5 from 500+ reviews</span>
         </div>
         <h2 className="text-4xl md:text-5xl font-serif mb-6">
           Designed to scale, <span className="italic">without</span><br />
           locking you in.
         </h2>
         <p className="text-gray-600">
           Whether you're exploring or scaling, Prospect fits<br />
           how you work—not the other way around.
         </p>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
         
         {/* Free Plan */}
         <div className="bg-white p-8 md:p-10 rounded-xl border border-gray-200">
            <h3 className="font-serif text-3xl mb-4">Free</h3>
            <p className="text-gray-600 text-sm mb-8 h-10">
              Test the core experience, streamline your workflow, and see what's possible.
            </p>
            
            <div className="flex items-baseline mb-2">
              <span className="text-4xl font-serif">$0</span>
              <span className="text-gray-500 text-xs ml-2">/ month</span>
            </div>
            <p className="text-xs text-gray-500 mb-8">Try Prospect hassle-free</p>
            
            <button className="w-full bg-[#2A2A28] text-white py-3 rounded text-sm font-medium mb-10 hover:bg-black transition-colors">
              Start with Free
            </button>

            <div>
              <p className="text-xs font-bold uppercase mb-4">Includes:</p>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-dark rounded-full"></div> Real-time dashboards</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-dark rounded-full"></div> Up to 3 active projects</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-dark rounded-full"></div> 7-day activity history</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-dark rounded-full"></div> Unlimited collaborators</li>
              </ul>
            </div>
         </div>

         {/* Pro Plan */}
         <div className="bg-[#2A2A28] text-white p-8 md:p-10 rounded-xl">
            <h3 className="font-serif text-3xl mb-4">Pro</h3>
            <p className="text-gray-400 text-sm mb-8 h-10">
              Built for teams ready to move faster and see further—with zero lock-in.
            </p>
            
            <div className="flex items-baseline mb-2">
              <span className="text-4xl font-serif">$49</span>
              <span className="text-gray-400 text-xs ml-2">/ month</span>
            </div>
            <p className="text-xs text-gray-400 mb-8">Cancel anytime, no minimums</p>
            
            <button className="w-full bg-cream text-dark py-3 rounded text-sm font-medium mb-10 hover:bg-white transition-colors">
              Start with Pro
            </button>

            <div>
              <p className="text-xs font-bold uppercase mb-4 text-gray-400">Includes:</p>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-white rounded-full"></div> Unlimited projects and workflows</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-white rounded-full"></div> Priority automation and AI features</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-white rounded-full"></div> Extended history (up to 90 days)</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-white rounded-full"></div> Advanced permissions and roles</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-white rounded-full"></div> Custom integrations</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-white rounded-full"></div> Early access to new features</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-white rounded-full"></div> Priority support</li>
              </ul>
            </div>
         </div>

       </div>
    </section>
  );
};

export default Pricing;