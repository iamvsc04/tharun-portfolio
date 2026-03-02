import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5 bg-slate-950/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <span className="text-white font-bold tracking-tight text-xl">Veerlapati Tharun</span>
          </div>

          <div className="flex gap-8">
            <a href="#about" className="text-slate-500 hover:text-white transition-colors text-sm font-medium">About</a>
            <a href="#projects" className="text-slate-500 hover:text-white transition-colors text-sm font-medium">Projects</a>
            <a href="#contact" className="text-slate-500 hover:text-white transition-colors text-sm font-medium">Contact</a>
          </div>

          <p className="text-slate-600 text-sm">
            © {currentYear} • Designed & Built for Antigravity
          </p>
        </div>
        
        <div className="mt-12 text-center border-t border-white/5 pt-8">
            <p className="text-slate-700 text-[10px] uppercase tracking-[0.3em] font-bold">
               Business Capability • Strategic Excellence • Professional Integrity
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
