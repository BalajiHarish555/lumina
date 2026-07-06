import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Property Value Sold', value: '$2B+' },
  { label: 'Happy Clients', value: '10,000+' },
  { label: 'Luxury Homes', value: '500+' },
  { label: 'Client Satisfaction', value: '98%' },
];

export const Stats: React.FC = () => {
  return (
    <section className="py-24 bg-luxury-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h4 className="text-4xl md:text-5xl lg:text-6xl font-serif text-luxury-gold mb-2">{stat.value}</h4>
              <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-luxury-white/40">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
