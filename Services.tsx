'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Home, Construction, Ruler } from 'lucide-react';

const services = [
  {
    title: 'Bauunternehmen',
    description: 'Hochwertige Rohbauarbeiten und schlüsselfertiges Bauen für private und gewerbliche Kunden.',
    icon: <Construction className="w-10 h-10 text-slate-700" />,
  },
  {
    title: 'Immobilienverkauf',
    description: 'Exklusive Neubauobjekte in Tübingen und Umgebung direkt vom Bauträger.',
    icon: <Home className="w-10 h-10 text-slate-700" />,
  },
  {
    title: 'Projektentwicklung',
    description: 'Ganzheitliche Planung und Umsetzung innovativer Wohn- und Gewerbeprojekte.',
    icon: <Building2 className="w-10 h-10 text-slate-700" />,
  },
  {
    title: 'Sanierung',
    description: 'Fachgerechte Modernisierung und Instandsetzung von Bestandsimmobilien.',
    icon: <Ruler className="w-10 h-10 text-slate-700" />,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-slate-900 mb-4"
          >
            Unsere Leistungen
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 max-w-2xl mx-auto"
          >
            Wir bieten umfassende Lösungen im Baubereich – von der ersten Planung bis zur Schlüsselübergabe.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform">{service.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
