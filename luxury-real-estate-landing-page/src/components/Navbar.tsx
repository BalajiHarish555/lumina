import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, Heart, User } from 'lucide-react';
import { cn } from '../utils/cn';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Properties', href: '#properties' },
    { name: 'Services', href: '#services' },
    { name: 'Lifestyle', href: '#lifestyle' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 md:px-12 py-6',
          isScrolled ? 'bg-luxury-black/80 backdrop-blur-md py-4' : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-luxury-white hover:text-luxury-gold transition-colors"
            >
              <Menu size={24} />
            </button>
            <div className="hidden md:flex items-center gap-6">
              {navLinks.slice(0, 2).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs tracking-[0.2em] uppercase text-luxury-white/70 hover:text-luxury-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <a href="/" className="text-2xl md:text-3xl font-serif tracking-[0.3em] text-luxury-white flex flex-col items-center">
            LUMINA
            <span className="text-[8px] tracking-[0.5em] -mt-1 text-luxury-gold">REAL ESTATE</span>
          </a>

          <div className="flex items-center gap-4 md:gap-8">
            <div className="hidden md:flex items-center gap-6">
              {navLinks.slice(2).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs tracking-[0.2em] uppercase text-luxury-white/70 hover:text-luxury-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <button className="text-luxury-white hover:text-luxury-gold transition-colors">
                <Search size={20} />
              </button>
              <button className="hidden sm:block text-luxury-white hover:text-luxury-gold transition-colors">
                <Heart size={20} />
              </button>
              <button className="text-luxury-white hover:text-luxury-gold transition-colors">
                <User size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-luxury-black flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="text-2xl font-serif tracking-widest">LUMINA</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-luxury-gold">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-serif text-luxury-white hover:text-luxury-gold transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            <div className="mt-auto pt-8 border-t border-white/10">
              <p className="text-luxury-gold mb-4 uppercase tracking-widest text-xs">Contact Us</p>
              <p className="text-luxury-white/60 mb-2">+1 (800) LUMINA-RE</p>
              <p className="text-luxury-white/60">concierge@lumina.com</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
