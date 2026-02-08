import React from 'react';
import { Command } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2A2A28] text-white pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20 border-b border-gray-700 pb-16">
          {/* Newsletter */}
          <div className="md:col-span-5">
            <h2 className="text-3xl font-serif mb-8">
              Surface what matters,<br />
              <span className="italic">automate the rest.</span>
            </h2>
            <p className="text-[10px] font-bold tracking-widest uppercase mb-4 text-gray-400">Monthly Newsletter</p>
            <div className="flex gap-2 max-w-sm">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-[#3A3A38] border-none rounded px-4 py-3 text-sm w-full focus:ring-1 focus:ring-white outline-none" 
              />
              <button className="bg-[#4A4A48] text-white px-6 py-3 rounded text-sm font-medium hover:bg-gray-500 transition-colors">
                Subscribe
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-4">We won't share your data with third parties. Ever.</p>
          </div>

          {/* Spacer */}
          <div className="md:col-span-1"></div>

          {/* Links */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] font-bold tracking-widest uppercase mb-6 text-gray-400">Pages</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Home 1</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Home 2</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Home 3</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Features 1</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Features 2</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Features 3</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Customers</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[10px] font-bold tracking-widest uppercase mb-6 text-gray-400">More Pages</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">About 1</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About 2</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About 3</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Request Demo</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Legal</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[10px] font-bold tracking-widest uppercase mb-6 text-gray-400">Social</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bluesky</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">X (Twitter)</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-2">
            <Command className="w-6 h-6" />
            <span className="font-medium text-xl tracking-tight">Prospect</span>
          </div>

          <div className="text-[10px] text-gray-500 max-w-2xl md:text-right">
             <div className="flex flex-col md:flex-row gap-4 mb-2 md:justify-end">
               <span>© Copyright Medium Rare powered by Webflow</span>
               <div className="space-x-4">
                 <a href="#" className="hover:text-white transition-colors">Style Guide</a>
                 <a href="#" className="hover:text-white transition-colors">Changelog</a>
                 <a href="#" className="hover:text-white transition-colors">Licenses</a>
               </div>
             </div>
             <p className="mt-4 md:mt-0 opacity-50">
               This text is a legal disclaimer designed for the footer of a website. Begin with a statement acknowledging the company's registration status. This should include a placeholder for a generic location and a fictitious registration number, for example, "Registered in [Location], USA [No. XX-123456]". The text should mention the company's authorization under a specific state department, citing a relevant act. Include a placeholder for a license number.
             </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;