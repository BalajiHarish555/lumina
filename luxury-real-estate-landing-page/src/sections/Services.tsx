import React from 'react';
import { motion } from 'framer-motion';
import { Key, DollarSign, BarChart, PenTool, Home, Shield } from 'lucide-react';

const services = [
  {
    title: 'Luxury Buying',
    desc: 'Access to the world\'s most exclusive off-market properties.',
    icon: Home,
  },
  {
    title: 'Strategic Selling',
    desc: 'Bespoke marketing campaigns that reach high-net-worth individuals.',
    icon: Key,
  },
  {
    title: 'Investment Consulting',
    desc: 'Data-driven insights for global real estate portfolios.',
    icon: BarChart,
  },
  {
    title: 'Property Management',
    desc: 'Seamless management for your international residences.',
    icon: Shield,
  },
  {
    title: 'Interior Curation',
    desc: 'Partnering with world-renowned designers to personalize your home.',
    icon: PenTool,
  },
  {
    title: 'Concierge Services',
    desc: 'Private viewings, legal assistance, and relocation support.',
    icon: DollarSign,
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 md:py-40 bg-luxury-black/95 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-luxury-gold text-sm tracking-[0.4em] uppercase mb-4">Our Services</h2>
          <h3 className="text-4xl md:text-6xl font-serif text-luxury-white">Bespoke Solutions</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-10 group hover:border-luxury-gold/30 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-full bg-luxury-gold/10 flex items-center justify-center mb-8 group-hover:bg-luxury-gold transition-colors duration-500">
                <service.icon size={24} className="text-luxury-gold group-hover:text-luxury-black transition-colors duration-500" />
              </div>
              <h4 className="text-2xl font-serif text-luxury-white mb-4">{service.title}</h4>
              <p className="text-luxury-white/50 leading-relaxed font-light">
                {service.desc}
              </p>
              <div className="mt-8 overflow-hidden h-px bg-white/10 relative">
                <div className="absolute top-0 left-0 w-full h-full bg-luxury-gold -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
