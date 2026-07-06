import React from 'react';
import { motion } from 'framer-motion';

export const Booking: React.FC = () => {
  return (
    <section id="contact" className="py-24 md:py-40 bg-luxury-black px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-luxury-gold/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-luxury-emerald/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-luxury-gold text-sm tracking-[0.4em] uppercase mb-4">Private Viewing</h2>
            <h3 className="text-4xl md:text-6xl font-serif text-luxury-white mb-8">Begin Your Journey</h3>
            <p className="text-luxury-white/60 text-lg font-light leading-relaxed mb-12">
              Experience the world's most exclusive properties in person. Our advisors are ready to curate a private viewing experience tailored to your schedule and preferences.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold">
                  01
                </div>
                <div>
                  <h4 className="text-luxury-white font-serif text-xl">Select Your Interest</h4>
                  <p className="text-luxury-white/40 text-sm">Browse our collection and identify properties of interest.</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold">
                  02
                </div>
                <div>
                  <h4 className="text-luxury-white font-serif text-xl">Consult with Experts</h4>
                  <p className="text-luxury-white/40 text-sm">A dedicated advisor will contact you to discuss your requirements.</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold">
                  03
                </div>
                <div>
                  <h4 className="text-luxury-white font-serif text-xl">Private Access</h4>
                  <p className="text-luxury-white/40 text-sm">Receive exclusive access to off-market listings and private viewings.</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12 relative"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-white/50">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 p-4 text-luxury-white focus:border-luxury-gold outline-none transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-white/50">Email Address</label>
                  <input
                    type="email"
                    className="w-full bg-white/5 border border-white/10 p-4 text-luxury-white focus:border-luxury-gold outline-none transition-colors"
                    placeholder="email@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-white/50">Phone Number</label>
                <input
                  type="tel"
                  className="w-full bg-white/5 border border-white/10 p-4 text-luxury-white focus:border-luxury-gold outline-none transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-white/50">Preferred Property / Location</label>
                <select className="w-full bg-white/5 border border-white/10 p-4 text-luxury-white focus:border-luxury-gold outline-none transition-colors appearance-none">
                  <option className="bg-luxury-black">General Inquiry</option>
                  <option className="bg-luxury-black">The Obsidian Penthouse</option>
                  <option className="bg-luxury-black">Azure Bay Estate</option>
                  <option className="bg-luxury-black">Luminary Heights</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-white/50">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 p-4 text-luxury-white focus:border-luxury-gold outline-none transition-colors resize-none"
                  placeholder="How can we assist you?"
                />
              </div>

              <button className="w-full py-5 bg-luxury-gold text-luxury-black font-bold uppercase tracking-[0.3em] text-xs hover:bg-luxury-white transition-all duration-300">
                Book Private Viewing
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
