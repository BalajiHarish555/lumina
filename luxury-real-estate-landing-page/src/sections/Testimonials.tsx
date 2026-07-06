import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Alexandra Sterling',
    role: 'CEO, Sterling Global',
    content: 'Lumina didn\'t just find us a house; they found us a legacy. Their attention to detail and commitment to discretion is unmatched in the luxury market.',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Julian Vane',
    role: 'Renowned Architect',
    content: 'As someone who lives and breathes architecture, I have high standards. Lumina\'s portfolio is the only one that consistently meets them.',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Marcus Chen',
    role: 'International Investor',
    content: 'The level of market insight and investment consulting Lumina provides is invaluable for high-net-worth individuals looking to diversify.',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
];

export const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 md:py-40 bg-luxury-black px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <Quote size={48} className="text-luxury-gold mx-auto mb-8 opacity-50" />
          <h2 className="text-luxury-gold text-sm tracking-[0.4em] uppercase mb-4">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-luxury-white">Voices of Excellence</h3>
        </div>

        <div className="relative glass-card p-8 md:p-20 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <p className="text-xl md:text-3xl font-serif text-luxury-white leading-relaxed mb-12 italic">
                "{testimonials[active].content}"
              </p>
              <div className="flex flex-col items-center">
                <img
                  src={testimonials[active].image}
                  alt={testimonials[active].name}
                  className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-luxury-gold"
                />
                <h4 className="text-luxury-white font-serif text-xl">{testimonials[active].name}</h4>
                <p className="text-luxury-gold text-xs uppercase tracking-widest mt-1">{testimonials[active].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-6 mt-12">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-luxury-white hover:bg-luxury-gold hover:text-luxury-black transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-luxury-white hover:bg-luxury-gold hover:text-luxury-black transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
