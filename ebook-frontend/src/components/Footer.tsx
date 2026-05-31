import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-white/10 bg-slate-950/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gradient">EbookHub</span>
          </div>
          
          <div className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} EbookHub. All rights reserved.
          </div>
          
          <div className="flex gap-4 text-sm text-slate-400">
            <a href="#" className="hover:text-brand-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Contact</a>
          </div>
        </div>
        
        {/* Gradient Accent Line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent mt-8"></div>
      </div>
    </footer>
  );
};

export default Footer;
