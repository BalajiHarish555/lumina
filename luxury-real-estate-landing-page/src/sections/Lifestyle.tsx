import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Lifestyle: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0.6, 0.9], [1, 1.2]);

  return (
    <section id="lifestyle" className="relative h-[200vh] bg-luxury-black overflow-hidden">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        <motion.div style={{ scale }} className="absolute inset-0 w-full h-full">
          <img
            src="https://images.pexels.com/photos/7031600/pexels-photo-7031600.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1800"
            alt="Luxury Lifestyle"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-luxury-gold text-sm tracking-[0.5em] uppercase mb-6">The Lumina Lifestyle</h2>
            <h3 className="text-5xl md:text-8xl font-serif text-luxury-white mb-10 leading-tight">
              A Legacy of <br />
              <span className="italic luxury-text-gradient">Extraordinary</span> Moments
            </h3>
            <p className="text-luxury-white/70 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              We provide more than just properties. We provide access to a world of curated experiences, from private aviation to bespoke interior curation.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="relative z-20 h-screen pointer-events-none" />
      
      {/* Editorial Content that slides over */}
      <div className="relative z-30 bg-luxury-black py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img src="https://images.pexels.com/photos/8134821/pexels-photo-8134821.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Int" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <h4 className="text-2xl font-serif text-luxury-white">Architectural Prowess</h4>
            <p className="text-luxury-white/50 text-sm leading-relaxed">
              Every property in our collection is selected for its architectural significance and design integrity.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6 md:mt-24"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img src="https://images.pexels.com/photos/7031408/pexels-photo-7031408.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Int" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <h4 className="text-2xl font-serif text-luxury-white">Curated Interiors</h4>
            <p className="text-luxury-white/50 text-sm leading-relaxed">
              Partnering with the world's most elite interior designers to transform spaces into personal sanctuaries.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img src="https://images.pexels.com/photos/7598377/pexels-photo-7598377.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Int" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <h4 className="text-2xl font-serif text-luxury-white">Prime Locations</h4>
            <p className="text-luxury-white/50 text-sm leading-relaxed">
              From the hills of Tuscany to the penthouses of Manhattan, we only represent the most sought-after addresses.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
