import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Shield, Star, Users, Layout, TrendingUp } from 'lucide-react';

const reasons = [
  { title: 'Prime Locations', icon: MapPin, desc: 'Selected for prestige and potential.' },
  { title: 'Exclusive Properties', icon: Shield, desc: 'Off-market listings not found elsewhere.' },
  { title: 'Private Consultation', icon: Users, desc: 'Personalized advisors for every step.' },
  { title: 'Trusted Experts', icon: Star, desc: 'Decades of experience in luxury real estate.' },
  { title: 'Luxury Interiors', icon: Layout, desc: 'Partnerships with world-class designers.' },
  { title: 'Investment Opportunities', icon: TrendingUp, desc: 'Strategic advice for global growth.' },
];

export const WhyLumina: React.FC = () => {
  return (
    <section className="py-24 md:py-40 bg-luxury-black px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-luxury-gold text-sm tracking-[0.4em] uppercase mb-4">Why Lumina</h2>
          <h3 className="text-4xl md:text-6xl font-serif text-luxury-white">The Standard of Excellence</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex items-start gap-6 group"
            >
              <div className="w-16 h-16 shrink-0 rounded-full border border-luxury-gold/20 flex items-center justify-center text-luxury-gold group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all duration-500">
                <reason.icon size={28} />
              </div>
              <div>
                <h4 className="text-xl font-serif text-luxury-white mb-2">{reason.title}</h4>
                <p className="text-luxury-white/40 text-sm leading-relaxed">{reason.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
