import React from 'react';
import { Globe, MessageCircle, Send, Users, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-black border-t border-white/5 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <a href="/" className="text-3xl font-serif tracking-[0.3em] text-luxury-white block mb-8">
              LUMINA
            </a>
            <p className="text-luxury-white/40 text-sm leading-relaxed mb-8 max-w-xs">
              Curating the world's most extraordinary residences for those who demand nothing less than perfection.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-luxury-white/40 hover:text-luxury-gold transition-colors"><Globe size={20} /></a>
              <a href="#" className="text-luxury-white/40 hover:text-luxury-gold transition-colors"><MessageCircle size={20} /></a>
              <a href="#" className="text-luxury-white/40 hover:text-luxury-gold transition-colors"><Send size={20} /></a>
              <a href="#" className="text-luxury-white/40 hover:text-luxury-gold transition-colors"><Users size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-luxury-white font-serif text-xl mb-8">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#properties" className="text-luxury-white/40 hover:text-luxury-gold transition-colors text-sm uppercase tracking-widest">Properties</a></li>
              <li><a href="#services" className="text-luxury-white/40 hover:text-luxury-gold transition-colors text-sm uppercase tracking-widest">Services</a></li>
              <li><a href="#about" className="text-luxury-white/40 hover:text-luxury-gold transition-colors text-sm uppercase tracking-widest">About Us</a></li>
              <li><a href="#lifestyle" className="text-luxury-white/40 hover:text-luxury-gold transition-colors text-sm uppercase tracking-widest">Lifestyle</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-luxury-white font-serif text-xl mb-8">Offices</h4>
            <ul className="space-y-6">
              <li className="text-sm text-luxury-white/40">
                <span className="text-luxury-gold block mb-1 uppercase tracking-widest text-[10px]">New York</span>
                5th Avenue, Manhattan, NY 10001
              </li>
              <li className="text-sm text-luxury-white/40">
                <span className="text-luxury-gold block mb-1 uppercase tracking-widest text-[10px]">London</span>
                Mayfair, London W1J 7JZ, UK
              </li>
              <li className="text-sm text-luxury-white/40">
                <span className="text-luxury-gold block mb-1 uppercase tracking-widest text-[10px]">Dubai</span>
                Downtown Dubai, Burj Khalifa District
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-luxury-white font-serif text-xl mb-8">Newsletter</h4>
            <p className="text-sm text-luxury-white/40 mb-6 leading-relaxed">
              Subscribe to receive exclusive off-market listings and market insights.
            </p>
            <form className="relative">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-transparent border-b border-white/20 py-3 text-sm text-luxury-white outline-none focus:border-luxury-gold transition-colors"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-bold">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-white/30">
            © 2024 LUMINA REAL ESTATE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-luxury-white/30 hover:text-luxury-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-luxury-white/30 hover:text-luxury-white transition-colors">Terms of Service</a>
          </div>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-luxury-white/30 hover:text-luxury-gold transition-colors"
          >
            Back to top
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-luxury-gold transition-colors">
              <ArrowUp size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};
