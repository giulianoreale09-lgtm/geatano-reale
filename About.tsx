'use client';

import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Über Uns</h2>
            <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
              <p>
                Die Gaetano Reale GmbH ist ein traditionsbewusstes und zugleich innovatives Bauunternehmen mit Sitz in Tübingen. Seit vielen Jahren stehen wir für Qualität, Zuverlässigkeit und Termintreue im Bauwesen.
              </p>
              <p>
                Unser Fokus liegt auf der Realisierung von hochwertigen Wohn- und Gewerbeimmobilien. Dabei legen wir besonderen Wert auf eine partnerschaftliche Zusammenarbeit mit unseren Kunden und eine nachhaltige Bauweise.
              </p>
              <p>
                Als lokaler Partner in Tübingen kennen wir die regionalen Anforderungen und Gegebenheiten genau und setzen diese mit unserem erfahrenen Team kompetent um.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <span className="block text-4xl font-bold text-slate-900">20+</span>
                <span className="text-slate-500 uppercase tracking-wider text-sm">Jahre Erfahrung</span>
              </div>
              <div>
                <span className="block text-4xl font-bold text-slate-900">100+</span>
                <span className="text-slate-500 uppercase tracking-wider text-sm">Projekte</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="w-full aspect-square bg-slate-200 rounded-2xl overflow-hidden relative shadow-2xl">
              {/* Placeholder for an actual image or a 3D abstract decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-400 to-slate-600 flex items-center justify-center p-12">
                 <div className="border-4 border-white/20 w-full h-full rounded-xl flex items-center justify-center">
                    <span className="text-white/40 text-8xl font-bold select-none">GR</span>
                 </div>
              </div>
            </div>
            {/* Floating decoration */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-8 w-48 h-48 bg-slate-900 rounded-2xl flex items-center justify-center p-6 shadow-xl"
            >
              <p className="text-white text-center font-bold">Bauen mit Vertrauen</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
