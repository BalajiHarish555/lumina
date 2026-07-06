import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 md:py-40 bg-luxury-black overflow-hidden px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 border-l border-t border-luxury-gold/30" />
            <img
              src="https://images.pexels.com/photos/8134821/pexels-photo-8134821.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt="Luxury Architecture"
              className="relative z-10 w-full aspect-[4/5] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 z-20 glass-card p-6 md:p-8 max-w-[280px]">
              <p className="text-luxury-gold text-sm tracking-[0.2em] uppercase mb-2">Our Vision</p>
              <p className="text-luxury-white/80 text-sm leading-relaxed">
                To redefine the standards of luxury living through architectural excellence and unparalleled service.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            viewport={{ once: true }}
          >
            <h2 className="text-luxury-gold text-sm tracking-[0.4em] uppercase mb-6">About Lumina</h2>
            <h3 className="text-4xl md:text-6xl font-serif text-luxury-white mb-8 leading-tight">
              We Don't Sell Homes.<br />
              <span className="italic">We Curate Lifestyles.</span>
            </h3>
            <div className="space-y-6 text-luxury-white/60 text-lg leading-relaxed font-light">
              <p>
                Founded on the principles of exclusivity, discretion, and architectural integrity, Lumina Real Estate has emerged as the global leader in luxury properties.
              </p>
              <p>
                Our portfolio consists only of the world's most exceptional residences—each a masterpiece of design, located in the most prestigious enclaves across the globe.
              </p>
              <p>
                We believe that a home is not just a place to live, but a legacy to be cherished. Our bespoke approach ensures that every client receives a personalized experience that transcends the traditional real estate transaction.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/10 pt-12">
              <div>
                <h4 className="text-luxury-gold font-serif text-2xl mb-2">Mission</h4>
                <p className="text-sm text-luxury-white/50 leading-relaxed">Elevating every aspect of the luxury property experience.</p>
              </div>
              <div>
                <h4 className="text-luxury-gold font-serif text-2xl mb-2">Values</h4>
                <p className="text-sm text-luxury-white/50 leading-relaxed">Integrity, Exclusivity, and Uncompromising Quality.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
