'use client';

import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <span className="text-2xl font-bold">GAETANO REALE</span>
            <p className="text-slate-400 mt-2">Ihr Bauunternehmen in Tübingen.</p>
          </div>
          
          <div className="flex gap-8">
            <a href="#home" className="text-slate-400 hover:text-white transition-colors">Home</a>
            <a href="#services" className="text-slate-400 hover:text-white transition-colors">Leistungen</a>
            <a href="#about" className="text-slate-400 hover:text-white transition-colors">Über Uns</a>
            <a href="#contact" className="text-slate-400 hover:text-white transition-colors">Kontakt</a>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© {currentYear} Gaetano Reale GmbH. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Impressum</a>
            <a href="#" className="hover:text-white">Datenschutz</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
